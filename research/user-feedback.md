# User feedback analysis

Sources: Microsoft Q&A, Microsoft Tech Community, Reddit, Windows forums
(elevenforum/tenforums), Super User, review and news coverage. Each entry gives
a source and a date. Complaint counts are **not** quantified — no public dataset
exists, so frequencies below are qualitative, based on how often each theme
appears across independent threads.

## 1. Performance complaints

| Complaint | Evidence | Date |
|---|---|---|
| Slow to open a video (double-click to playback). Published comparison: ~3 s modern vs ~2 s Legacy, and Legacy "opens instantly" in a second test | https://www.windowslatest.com/2026/06/16/microsoft-reveals-windows-11s-media-player-isnt-dead-but-legacy-still-opens-videos-instantly/ | 2026-06 |
| Idle RAM ~377 MB vs ~103.4 MB for Legacy (3.5×) | same | 2026-06 |
| High CPU during library build, >40% "for ages", 15 min of repeated folder reads by the app and RuntimeBroker | https://learn.microsoft.com/en-us/answers/questions/3834418/new-windows-11-media-player-doesnt-work | 2022-03 |
| Clicking a library item can take "nearly a minute" on a 28,000-track library | same | 2022-03 |
| Over 30% CPU, repeated crashes on a very large library | https://learn.microsoft.com/en-us/answers/questions/3833984/media-player-crashes | 2022-02 |
| Memory growth to several GB while playing a single song (new app) | https://www.reddit.com/r/WindowsHelp/comments/1ble0zk/media_player_extremely_high_memory_usage/ | 2024 |
| Video image stays black 3–6 s at the start while audio plays | https://learn.microsoft.com/en-us/answers/questions/3745523/windows-11-media-player-playback-issues | 2024-01 |

Important split: the 30–40% CPU and minute-long clicks are **library-scan and
large-collection** problems, not playback problems. The 377 MB idle figure is a
**startup/framework** problem. They need separate fixes.

## 2. Usability complaints

| Complaint | Evidence | Date |
|---|---|---|
| Elapsed and remaining time both show 00:00 for audio files | https://techcommunity.microsoft.com/discussions/windowsinsiderprogram/media-player-new-app/3218582 | 2022-02 |
| Same artist listed multiple times; albums split by file type with no option | same | 2022 |
| Artist icons missing / default placeholder | same | 2022 |
| Cannot arrange library by composer / folder / year (Legacy could) | https://www.elevenforum.com/t/windows-media-player-unable-to-arrange-by-composer.17486 | 2023-08 |
| Cannot jump to a time position in a track ("head start" removed vs Groove) | https://av.watch.impress.co.jp/docs/series/dal/1390074.html | 2022-02 |
| Opening a file does not queue the rest of its folder; next/previous do nothing useful | https://www.virtualcuriosities.com/articles/4832/my-review-of-windows-media-player-for-windows-11 | 2025-04 |
| Progress bar shows elapsed and remaining instead of track length, redrawn every second | same | 2025-04 |
| "Play queue" naming is hard to find when looking for "playlist" | same | 2025-04 |
| Cannot loop a segment, cannot step frames, cannot save a frame as an image | same | 2025-04 |
| No visualisations, no skins (vs Legacy) | https://www.ghacks.net/windows-media-player-windows-11 | 2026-11 |

## 3. Missing functionality

- CD burning (Legacy only).
- Visualisations and skins (Legacy only).
- Frame stepping and frame export.
- Library arrangement by composer/folder.
- Reliable metadata editing.
- MP3/WAV CD ripping (new app rips AAC/WMA/FLAC/ALAC only).

## 4. Reliability problems

| Problem | Evidence | Date |
|---|---|---|
| Library never completes; "We couldn't find any music" although the database is complete | Q&A 3834418 | 2022-03 |
| Artist tab blank or freezes the app | Q&A 3833984 | 2022-02 |
| Startup crash | https://learn.microsoft.com/en-us/answers/questions/4009793/media-player-for-windows-11-crashing-on-startup | 2024-06 |
| Seek bar and skip controls disabled for a long recording | https://learn.microsoft.com/en-us/answers/questions/4072437/cant-move-seek-bar-in-windows-11-media-player | 2023-12 |
| Files refuse to play although valid; "missing codec" with no useful detail | Microsoft release notes 2026-06 | 2026-06 |
| HEVC prompts users to buy an extension that would not help | Microsoft release notes 11.2610.5.0 | 2026-11 |
| Playback errors when another app opens the same file | same | 2026-11 |
| CD metadata lookup broken in both players after service retirement | https://superuser.com/questions/1932886/windows-media-player-legacy-missing-artist-title-etc-when-ripping | 2025-12 |
| Whole desktop flickers / explorer restarts when the player opens (single report) | https://learn.microsoft.com/en-us/answers/questions/2355667/new-media-player-in-windows-11-causes-system-glitc | 2021-12 |
| AC-3 audio no longer plays after Windows 11 24H2 | https://www.ghacks.net/2024/05/29/microsoft-drops-ac-3-dolby-digital-codec-support-in-windows-11-version-24h2/ | 2024-05 |

## 5. The most criticised *useful* feature

Ranking by (a) number of independent complaints, (b) how often the topic
reappears over years, (c) how much it blocks normal use:

1. **Local library handling: scan speed, scan visibility, correctness, and
   library responsiveness with large collections.** It is useful, it is what
   distinguishes this app from a simple player, and it has produced complaints
   from 2022 through 2026. This becomes the top improvement priority.
2. **Time to first frame when opening a video file.** The second priority, and
   the one the 5× cold-start target measures.
3. **Resume/queue behaviour**: opening one file should set up a sensible queue.
   Cheap to fix, frequently mentioned.
4. **Library arrangement options** (composer, folder, year). Cheap, still absent.
5. **Codec coverage without purchases** (HEVC/AV1/AC-3). Not a speed problem but
   a major "just works" complaint, and it is where third-party players win.

Note the required separation: the most complained-about area (library) is also
where measured CPU cost is highest, but the most *frequent* performance claim in
the press (377 MB idle RAM, 3 s startup) is a different, framework-level problem.
Both must be addressed; neither replaces the other.

## 6. Complaints outside our control

- Store distribution, ad-free requirement, telemetry policy: project policy
  decisions, not engineering tasks.
- Broken online CD metadata: a retired Microsoft service. A replacement needs
  its own metadata source, which is a NEW feature with its own licence and
  network-cost review.
