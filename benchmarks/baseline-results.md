# Baseline results

Last updated: 2026-12-11.

Three separate sections. Do not mix them.

## 1. Our own measurements on Windows 11

**None.** No Windows 11 hardware was available to this agent. The cloud sandbox
is Linux/gVisor with no GPU and no virtualisation support (see
`environment-profiles.md` §1–2), so the target app cannot be executed there.

Every cell below is **UNAVAILABLE** until a real machine runs the harness.

| Metric | Cold start (P1/P2/P3) | Warm start | Evidence |
|---|---|---|---|
| Time to window | UNAVAILABLE | UNAVAILABLE | — |
| Time to ready (UI Automation) | UNAVAILABLE | UNAVAILABLE | — |
| Time to first video frame | UNAVAILABLE | UNAVAILABLE | — |
| Idle RAM (app) | UNAVAILABLE | — | — |
| Idle CPU | UNAVAILABLE | — | — |
| RAM during audio playback | UNAVAILABLE | — | — |
| RAM during video playback | UNAVAILABLE | — | — |
| CPU during playback | UNAVAILABLE | — | — |
| GPU idle / playback | UNAVAILABLE | — | — |
| Disk bytes read at launch | UNAVAILABLE | — | — |
| Disk activity while idle | UNAVAILABLE | — | — |
| First library scan, 20k tracks | UNAVAILABLE | — | — |
| Seek latency | UNAVAILABLE | — | — |
| Album click to track list | UNAVAILABLE | — | — |
| Memory after window close | UNAVAILABLE | — | — |
| Background CPU/disk after close | UNAVAILABLE | — | — |

Reason for each: the measuring environment does not exist yet. Nothing has been
estimated or filled in from other sources, per PERFORMANCE_STANDARDS.md.

## 2. Third-party published measurements

These are **not ours**. Method detail is limited; treat as indicative.

| Source | Figure | Conditions stated |
|---|---|---|
| Windows Latest, 2026-06-16 | Modern Media Player **377 MB** RAM idle; WMP Legacy **103.4 MB**. Legacy "opens instantly"; modern app "takes a few seconds" | Windows 11 Insider build 26220.8680 era, app 11.2605.14.0; hardware not fully specified; single-run comparison |
| ExtremeTech, 2026-06-18 (citing Windows Latest) | Startup **~3 s** modern vs **~2 s** Legacy, "roughly 50% increase" | same data |
| Microsoft Q&A, 2022-03 (user) | **>40% CPU** for a long period on first scan of 28,000 tracks / 3,000 artists / 128 GB; ~15 min of repeated folder reads by app and RuntimeBroker; album click "nearly a minute" | 21H2 build 22000.588; hardware unspecified |
| Microsoft Q&A, 2022-02 (user) | **>30% CPU**, repeated crashes | large library, hardware unspecified |

Caveats: the 377 MB figure was measured on an Insider build; idle memory grows
with library size on any player, so the comparison is only valid when both apps
have indexed the same library. Neither source reports repetition counts or
standard deviation.

## 3. Sandbox micro-measurements (Linux/gVisor — NOT Windows)

Recorded only to document the environment and to prove it is unsuitable.

| Measurement | Value | Meaning |
|---|---|---|
| Sequential write, 256 MiB | 3.0 GB/s | page cache on 9p, not a disk |
| Sequential read, same file | 12.5 GB/s | page cache |
| Random 4 KiB read, median / p95 | 0.008 ms / 0.013 ms | page cache; cold cache impossible to force |
| Single-thread integer loop, 3M iterations | 432 ms | comparative only, meaningless versus Windows |
| Total RAM / vCPU | 4 GiB / 2 | low-end-of-nothing; no GPU |

Conclusion: these numbers must never be quoted as Media Player figures. They are
environment metadata.

## 4. What must be measured on real hardware first

Priority order, because these decide the problem map:

1. Time to ready (cold and warm), with cache state controlled, 10 runs each.
2. Idle RAM and the memory delta after closing the window.
3. First-scan cost on the 20,000-track set: wall time, CPU seconds, disk bytes,
   and time until every reference file is visible.
4. Seek-to-frame latency on 1080p and 4K.
5. Time to first frame from Explorer double-click, per format.
6. An ETW trace of one cold start and one first scan, for cause analysis.
