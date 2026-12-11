# Original application — Windows 11 Media Player

Status: investigation only. No code has been written for a replacement.
Last updated: 2026-12-11.

## 1. Which application this is

The target is the **new Media Player** (internally "Zune Music", package
`Microsoft.ZuneMusic`), the app that replaced Groove Music on Windows 11 and
later on Windows 10. It is **not** Windows Media Player Legacy (version 12,
`wmplayer.exe`, shipped with Windows 7 in 2009).

| Item | New Media Player | Windows Media Player Legacy |
|---|---|---|
| Package | `Microsoft.ZuneMusic_8wekyb3d8bbwe` | Windows optional feature |
| Executable | `Microsoft.Media.Player.exe` (in `C:\Program Files\WindowsApps\Microsoft.ZuneMusic_*`) | `wmplayer.exe` |
| Install / update path | Microsoft Store, app ID `9WZDNCRFJ3PT` | Windows servicing |
| First release | 2021-11-16 (Insiders), broad rollout early 2022 | 2009 |
| Version seen in research | 11.2112.x, 11.2202.45.0, 11.2305.4.0, 11.2605.14.0, 11.2610.5.0 | 12.0.22621.x |

Sources:
- Microsoft launch post, 2021-11-16: https://blogs.windows.com/windows-insider/2021/11/16/new-media-player-for-windows-11-begins-rolling-out-to-windows-insiders/
- Microsoft Insider release notes for Media Player (latest seen 11.2610.5.0, 2026-11-20): https://learn.microsoft.com/en-us/windows-insider/release-notes/apps/media-player
- Executable/package name in a user crash report: https://learn.microsoft.com/en-us/answers/questions/4009793/media-player-for-windows-11-crashing-on-startup
- New app vs Legacy identification: https://www.ghacks.net/windows-media-player-windows-11

The version to baseline first should be the current shipping build. This must be
read from the test machine (`Get-AppxPackage Microsoft.ZuneMusic`), not assumed.

## 2. Version history that matters for benchmarking

Feature and performance changes that shift the baseline:

- **2021-11** — launch. Microsoft itself acknowledged playback failures from
  network locations, album-metadata editing problems, accent sorting errors and
  theme problems.
- **2022-06** — "sort by date added", performance work for large libraries,
  theme adaptation, drag-and-drop changes.
- **2022-07** — audio CD playback and CD ripping (AAC, WMA, FLAC, ALAC).
- **2025-12** — Microsoft retired the online CD metadata service that both
  players relied on; CD artist/title lookup broke in both apps.
- **2026-06** — version 11.2605.14.0: caption styling follows Windows settings, an
  indexing-status banner in the play queue, fewer file-type misidentifications,
  required playlist names, play-queue crash fix, clearer "missing codec" message.
- **2026-11** — version 11.2610.5.0: HEVC prompt fix, fewer playback errors when
  another app holds the same file.

Consequence: any benchmark must record the app version. Results from 2022 and
2026 builds are not interchangeable.

## 3. Current position of the app in Windows

- It is the default handler for most audio and video file types on a current
  Windows 11 install.
- Legacy is an optional feature, still available, still faster to open a video
  in published tests.
- Microsoft states the app is still actively developed (bug fixes), while
  acknowledging in release notes that development of features has been sparse.

## 4. What is public and what is not

Public: binaries inside the installed package, the app manifest, ETW traces,
Process Monitor output, UI Automation trees, Store release notes, Microsoft API
documentation, review measurements.

Not public: the source code. This investigation therefore uses package
inspection, observable behaviour and documentation. **No claim in these
documents is based on reading Microsoft source code.**

## 5. Open questions

- Exact app build on each real test machine (must be recorded, not assumed).
- Whether the process stays resident after the window closes, and with what cost.
- How much of the idle memory is WinUI/XAML infrastructure and how much is
  library state.
- Whether startup cost is dominated by package/process startup, XAML
  initialisation, database open, or the media pipeline.
