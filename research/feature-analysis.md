# Feature inventory

Rule 4 of PROJECT_RULES.md applies: document useful features before any
implementation. Classes: **MUST** preserve, **IMPROVE** (keep capability, make
it faster/better), **REPLACE** (internal swap, same behaviour), **NEW** (ours).

Confidence: [O] documented/reviewed, [I] inferred from behaviour, [H] to verify.

## 1. Playback

| Feature | Class | Evidence | Notes |
|---|---|---|---|
| Audio playback: MP3, M4A/AAC, FLAC, ALAC, WAV, WMA | MUST | [O] codec list | Core use case |
| Video playback: MP4/H.264, MKV (supported inner codecs), AVI, WMV, MOV, WebM | MUST | [O] codec list + reviews | MKV works only when inner codecs are supported |
| HEVC, AV1, VP9, MPEG-2 via Store extension | IMPROVE | [O] | Project intent: make common formats work without purchases, licence review required |
| Hardware-accelerated decode | MUST | [I] via Media Foundation | Must not regress battery life |
| Play/pause, previous/next, 10 s back, 30 s forward | MUST | [O] | |
| Seek by dragging the progress bar | MUST | [O] | Seek responsiveness is a baseline metric |
| Volume control, mute | MUST | [O] | |
| Playback speed control | MUST | [O] review | |
| Equalizer | MUST | [O] review | |
| Loop single / loop playlist / shuffle | MUST | [O] review | |
| Picture adjustments: brightness, contrast, saturation, crop/zoom | MUST | [O] review | |
| Subtitle: load external file, choose track, styling from Windows caption settings | MUST | [O] | Styling joined in 11.2605.14.0 |
| Audio track selection | MUST | [O] review | |
| Casting to devices | MUST | [O] review | Protocol/device support depends on setup |
| Full screen | MUST | [O] | |
| Mini player | MUST | [O] | |
| Taskbar / lock screen transport controls | MUST | [O] SMTC | Provided by Windows |
| Background audio after window close | MUST (measure cost) | [H] | Performance standards allow it only if cheap |
| Resume last played item | IMPROVE | [I] | Cheap and expected; verify current behaviour |

## 2. Library

| Feature | Class | Evidence | Notes |
|---|---|---|---|
| Automatic scan of Music and Videos folders | IMPROVE | [O] | Must become incremental and bounded |
| Add extra folders to the library | MUST | [O] | |
| Artist / album / song / genre views | MUST | [O] | |
| Sort by date added | MUST | [O] 2022-06 update | |
| Correct sorting of names starting with "The", accents, punctuation | IMPROVE | [O] complaint | Still complained about in 2023 |
| Album art: embedded, folder image, online fallback | IMPROVE | [O] 2026-07 note | Local folder art now checked before online lookup |
| Playlists: create, name, edit, save | MUST | [O] | Naming became mandatory in 2026-06 |
| Play queue editing (add, reorder, remove) | MUST | [O] | Crash on edit during session switch fixed 2026-06 |
| Playing a file does not auto-queue sibling files from its folder | IMPROVE | [O] review | Common complaint; cheap to fix |
| Search within library | MUST (verify) | [H] | |
| Indexing progress visibility | IMPROVE | [O] 2026-06 banner | Baseline had none |
| Metadata display (format, bit rate, length) | MUST | [O] | |
| Metadata editing and saving | IMPROVE | [O] complaints | Reported unreliable in 2022 |

## 3. Disc and file operations

| Feature | Class | Evidence | Notes |
|---|---|---|---|
| Audio CD playback | MUST | [O] 2022-07 | Metadata lookup service retired 2025-12 |
| CD ripping: AAC, WMA, FLAC, ALAC | MUST | [O] | Legacy also does MP3/WAV — consider adding |
| CD burning | NEW (candidate) | [O] absent in new app, present in Legacy | Only if users ask; adds device dependency |
| DVD video playback | OUT OF SCOPE | [O] not in either player | Licensing; third-party territory |

## 4. Application

| Feature | Class | Evidence | Notes |
|---|---|---|---|
| Light / dark theme following Windows | MUST | [O] | |
| High contrast, keyboard navigation, screen reader access | MUST | [O] Windows baseline | Accessibility is not optional |
| Multi-window / second instance | IMPROVE | [I] | Verify current behaviour |
| Per-file-type default handler registration | MUST | [O] | |
| Reliability on network shares | IMPROVE | [O] 2021 known issue | |
| Instant open when a video file is double-clicked | IMPROVE (primary target) | [O] measured regression | This is the headline user pain |

## 5. Features users lost and want back (from Legacy / Groove)

- Visualisations (Legacy: Alchemy, Bars and Waves, Battery) — **NEW candidate**,
  low cost if decode output is reused.
- Skins — **do not restore.** Cosmetic, high cost, conflicts with modern UI.
- Arrange library by composer, folder, contributing artist, year — **IMPROVE**
  (cheap, high complaint count).
- Menu bar / denser information layout — **consider**, low cost.
- Frame-by-frame stepping and "save current frame as image" — **NEW candidate**,
  cheap, video-focused users ask for it.

## 6. Not to be built

- Streaming music service integration.
- Skins and heavy theming systems.
- Anything that needs a permanent background service without measured benefit.
