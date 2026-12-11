# Findings ledger — what is known, what is assumed

Last updated: 2026-12-11. One line per claim so nothing silently becomes a fact.

| Claim | Status | Basis |
|---|---|---|
| Target app is `Microsoft.ZuneMusic`, executable `Microsoft.Media.Player.exe` | Confirmed | Package identity + user crash report |
| Target app is not Windows Media Player Legacy (v12) | Confirmed | Microsoft, gHacks |
| App is XAML-based, UWP-era | Reported, not confirmed | 2021 technical coverage |
| App source code is not public | Confirmed | No public source exists |
| Playback runs on Media Foundation and Windows codecs | Highly likely, unproven | Microsoft playback API docs |
| HEVC needs a paid Store extension | Confirmed | Microsoft codec page |
| Microsoft dropped AC-3 in 24H2 | Confirmed | Microsoft, gHacks |
| Idle RAM 377 MB vs 103.4 MB Legacy | Third-party measurement | Windows Latest, 2026-06 |
| Startup ~3 s vs ~2 s Legacy | Third-party measurement | Windows Latest / ExtremeTech |
| Large library causes >40% CPU and ~15 min of repeated reads | Single user report | Microsoft Q&A, 2022-03 |
| Library database is SQLite | Single user report | Microsoft Q&A, 2022-03 |
| Online CD metadata service retired Dec 2025 | Confirmed | Super User answer, 2025-12 |
| Indexing progress was invisible before 2026-06 | Confirmed | Microsoft release notes |
| App keeps a process after window close | Unverified | Not measured |
| Library scan repeats traversal / does redundant work | Hypothesis | Symptom match only |
| XAML/framework init dominates startup | Hypothesis | Framework behaviour, not traced |
| Idle memory is mostly library objects | Hypothesis | Needs measurement |
| Cloud sandbox can run Windows 11 | Disproved by measurement | gVisor, no KVM, no GPU |
| Any Windows Media Player benchmark exists in this repo | No | None could be run |

Rule: a hypothesis moves to Confirmed only with a measurement or an official
document. If a number has no source, it is UNAVAILABLE.
