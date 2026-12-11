# Technical architecture — what the evidence supports

Last updated: 2026-12-11. Every statement is marked with a confidence class.

Classes used:
**[O]** observed / documented fact with a source.
**[I]** inference from evidence, not confirmed.
**[H]** hypothesis that still needs a test.

## 1. Application model

**[O]** The app is a packaged Windows app with package identity
`Microsoft.ZuneMusic_8wekyb3d8bbwe`, installed under
`C:\Program Files\WindowsApps`. Its executable is `Microsoft.Media.Player.exe`.

**[O]** Package identity alone does not prove UWP. A packaged desktop (Win32)
app has the same identity. Do not use the package name as proof of framework.

**[I]** Contemporaneous technical coverage describes the app as XAML/UWP with
WinUI-era controls. That is the best-supported description, but no Microsoft
statement confirms it. Source:
https://www.windowslatest.com/2021/11/17/hands-on-with-windows-11s-new-media-player

**[H]** The app is a UWP/XAML app compiled ahead of time (.NET Native or
equivalent). Not verified.

Practical consequence for the project: **the launch cost is a framework cost.**
A XAML-based packaged app necessarily starts a host process, initialises the
XAML runtime, loads resource dictionaries, resolves the package, and only then
shows a window. A Win32 player can draw a window and start decoding before a
XAML app has finished its first frame. This is the most likely explanation for
the published "two seconds vs three seconds to video" gap, and it is the gap the
5× cold-start target attacks.

## 2. Media playback stack

**[O]** Windows exposes `Windows.Media.Playback.MediaPlayer` plus the lightweight
`MediaPlayerElement` XAML control as the supported playback model since Windows
10 1607; `MediaElement` is legacy. Microsoft documents a one-process model for
background audio and automatic System Media Transport Controls (SMTC)
integration.
Sources:
https://learn.microsoft.com/en-us/windows/uwp/audio-video-camera/play-audio-and-video-with-mediaplayer
https://learn.microsoft.com/en-us/uwp/api/windows.ui.xaml.controls.mediaplayerelement

**[I]** The app most plausibly uses this API family. That is not proof of the
app's internals; it is the path of least resistance for a UWP XAML app and the
only documented path that gives SMTC, casting and hardware decode for free.

**[O]** Below `MediaPlayer` sits Media Foundation and the Windows codec set.
Out-of-box codecs include MP3/MP2, AAC/M4A, FLAC, ALAC, WAV, WMA and, for video,
MPEG-4/H.264, H.263, VC-1, WMV, DV, VP8, MJPEG. HEVC, AV1, VP9, MPEG-2 and Ogg
need Store extensions. AC-3 was removed from Windows 11 24H2.
Source: https://support.microsoft.com/en-us/windows/codecs-in-media-player-d5c2cdcd-83a2-4805-abb0-c6888138e456

This is the single most important architectural fact for the project:

- **Decoding is not Microsoft's app code.** It is Media Foundation plus a codec
  driver, often with GPU acceleration. A replacement that keeps Media Foundation
  inherits the same decode cost and the same codec coverage.
- **The codec gap is not a performance problem.** It is a licensing/packaging
  problem. We can solve it with freely redistributable decoders (for example
  FFmpeg, subject to licence review) instead of Store purchases.
- Therefore the realistic performance win is **UI, startup and library
  management**, not the decode path.

## 3. Library and metadata subsystem

**[O]** The app builds a music/video library by scanning configured folders. A
user inspected the app's local database with a SQLite browser and found the
catalogue complete while the UI showed nothing, and also observed
`RuntimeBroker.exe` and the app re-reading the same folders for ~15 minutes with
high CPU. Source: https://learn.microsoft.com/en-us/answers/questions/3834418/new-windows-11-media-player-doesnt-work

**[I]** The library is a local database (reported as SQLite) plus a filesystem
scanner that also performs network metadata/album-art lookups.

**[O]** Microsoft shipped performance work for large libraries in 2022 and added
an indexing-status banner only in 2026. Both imply the scanner's progress and
cost were invisible and slow to users for years.

**[H]** Scan cost is dominated by (a) per-file shell/metadata property reads,
(b) repeated directory traversal, (c) synchronous online artwork lookups, and
(d) UI updates per discovered item. These are the usual causes and match the
observed symptoms, but none is confirmed for this app.

## 4. Background and system integration

**[O]** `RuntimeBroker.exe` mediates permissions for packaged apps and its
activity rises when a packaged app makes brokered calls. It is not the app's own
process, yet users report it as the heavy process when the player misbehaves.
Source: https://support.microsoft.com/en-us/windows/runtime-broker-is-using-too-much-memory-ca6ed4e3-2a36-964c-4d2e-8c93980d8a98

**[O]** SMTC supplies the taskbar/lock-screen transport controls.
**[H]** The app keeps a resident process for background audio after the window
closes. Not verified for this app in this investigation; it must be measured
(close window, then inspect the process list and memory delta).

## 5. Findings by classification

Unnecessary implementation:
- None confirmed. Suspected: repeated directory traversal during scan
  **[H]**, redundant online metadata work on every scan **[H]**.

Inefficient implementation:
- Library scan with no visible progress and long high-CPU periods **[O]**,
  cause unconfirmed.
- Full UI rebuild/large-library slowdowns reported as taking up to a minute per
  click **[O, single user report]**.

Architectural limitation:
- XAML/UWP startup path before first frame **[I]**.
- Playback is delegated to Media Foundation, so decode cost and codec coverage
  are outside the app's control **[O]**.
- Codec coverage depends on Store extensions, which conflicts with "just works"
  expectations **[O]**.

Useful but expensive functionality:
- Library scanning and artwork/metadata enrichment. Users want it; it must
  become incremental and bounded instead of being removed.
- Video playback, casting, subtitles, equalizer, CD ripping.

Unknown / unverified:
- Language and compiler, exact XAML version, whether WinUI 2 or 3.
- Whether a background task or app service exists in the manifest.
- Which specific API calls dominate startup.
