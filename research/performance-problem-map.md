# Performance problem map

Last updated: 2026-12-11. Step 3 of the workflow, evidence-limited version.

Legend — **C** confirmed (measured or documented, source given), **H**
hypothesis that needs a measurement. No item is confirmed by us, because no
Windows 11 measurement was possible here. Impact figures are third-party or
user-reported unless marked.

| # | Problem | Evidence | Impact | Likely cause | Affects | Improvement | Priority |
|---|---|---|---|---|---|---|---|
| 1 | Slow cold start to usable window | **C** third-party: ~3 s vs ~2 s Legacy; Legacy "instant" | Every launch; the 5× target is defined here | XAML/UWP host startup: process + framework init + resource dictionaries before first frame **[H]** | Startup | Native process with a pre-built, minimal UI tree; show a player body immediately, load library asynchronously | P0 |
| 2 | High idle memory next to the window being open | **C** third-party: 377 MB vs 103.4 MB | 3.5× baseline footprint; matters on 8 GB machines | Framework runtime + retained library object graph + composition surfaces **[H]** | Idle, background | Virtualise library lists, paginate, release view objects when hidden | P0 |
| 3 | Library scan is slow, high-CPU and invisible | **C** user: >40% CPU, ~15 min repeated folder reads; **C** Microsoft added an indexing banner only in 2026 | Users think the app is broken; first use is bad | Repeated directory traversal, per-file shell property reads, synchronous online artwork, UI updated per item **[H]** | Library | Incremental, resumable scan; read only changed files (timestamp+size); bounded concurrency; offline-first artwork; report progress | P0 |
| 4 | Large library makes the UI sluggish (clicks take up to a minute) | **C** user report, 28k tracks | Makes the app unusable at scale | Unbounded lists, per-item artwork decode, repeated DB queries, work on the UI thread **[H]** | Library, responsiveness | Indexed queries, keyset pagination, virtualised lists, background queries, thumbnail cache | P0 |
| 5 | Slow to first video frame from Explorer | **C** third-party and user reports; some report 3–6 s of audio-only | Core task of a video player | Pipeline creation + codec init + first-frame wait, serialised with app startup **[H]** | Playback, file open | Start the media pipeline in parallel with UI init; pre-warm decoder on file association; use hardware decode path directly | P0 |
| 6 | Seek is not instant / seek bar disabled for some files | **C** user reports (disabled controls; slow re-render) | Perceived unresponsiveness | Seek waits on decode restart and full rebuild of the frame pipeline; seeking not supported for some containers **[H]** | Playback | Keyframe-aware seek, async seek with immediate visual feedback, keep decoder warm | P1 |
| 7 | Opening one file does not build a queue from its folder | **C** review | Annoyance on every double-click; next/previous feel broken | Product decision, not a performance bug | Usability | On file open, queue siblings from the folder; make it the default, allow disabling | P1 |
| 8 | Sorting and artist grouping are wrong ("The ", accents, duplicate artists, albums split by file type) | **C** multiple users 2022–2023 | Library feels unreliable | Naive string comparison; grouping key includes file type; no sort-key normalisation **[H]** | Library | Unicode-aware collation with article prefixes; one album key per release, format as an attribute | P1 |
| 9 | Times show 00:00 for audio; progress bar redraws every second | **C** users, review | Visible sloppiness; constant redraws | Duration taken from a source that is empty for some formats; text updated per tick instead of on change **[H]** | UI | Read duration from the media source; update text only on change | P2 |
| 10 | Common codecs need paid Store extensions (HEVC, AV1, AC-3) | **C** Microsoft documentation, press | "Just works" failure vs VLC; the top reason users leave | Licensing-driven packaging, not a bug | Playback | Bundle freely redistributable decoders after licence review; do not remove the Media Foundation path | P1 |
| 11 | Playback errors when another app opens the same file | **C** Microsoft release notes 2026-11 | Files fail to play | Exclusive sharing mode on the file handle **[H]** | Playback, reliability | Open with shared read; retry with a new stream | P2 |
| 12 | Library/metadata work continues after the window closes | **H** user reports of RuntimeBroker and CPU after closing | Background battery and disk cost | Scan or enrichment task not cancelled on exit **[H]** | Background | Cancel and persist scan state; no work when no user action needs it | P1 |
| 13 | A resident process may stay after close | **H** unverified for this app | Unknown memory cost per user | Background audio model | Background | Measure first; keep only if measurable benefit, and make it optional | P1 |

## Priority reasoning

P0 items are the four the 5× cold-start target and the strongest user complaints
sit on: startup (1), idle footprint (2), first scan (3), large-library
responsiveness (4), and time to first frame (5).

P1 items are cheap in engineering cost and high in user visibility (6–9, 12–13)
or are policy blockers (10).

P2 items are polish but are quick wins that also reduce redraws and error paths.

## Confirmed versus hypothesised — summary

Confirmed by external evidence: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11.
Hypothesised: 12, 13, and the *causes* of 1, 2, 3, 4, 5, 6, 8, 9, 11.

No cause is claimed as proven. Each cause above needs one ETW trace or one
Process Monitor capture on real hardware before it is treated as fact.

## What would change this map

- If startup ETW shows most of the time inside package activation and XAML
  init, item 1's cause is confirmed and the fix is architectural.
- If idle memory is dominated by library objects rather than framework, item 2's
  fix is different and cheaper.
- If first-scan cost is dominated by online artwork, item 3's fix is mostly
  network policy.
