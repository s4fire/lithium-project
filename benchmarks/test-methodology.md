# Test methodology

Last updated: 2026-12-11. This defines how the baseline is measured on real
Windows 11 hardware. It follows PERFORMANCE_STANDARDS.md.

## 1. Definitions (must be used literally)

**Cold start.** The app is not running and its pages are not in the OS file
cache. Definition used here: flush the Windows standby/working-set lists (RAMMap
"Empty Standby List", or `EmptyStandbyList.exe` from Sysinternals) immediately
before launch. The app must be terminated first.

**Warm start.** The app is not running, but its files are in the file cache
because it was launched during the same session and the cache was not flushed.

**Time to ready.** Launch timestamp to "the app is usable". Two separate marks,
both recorded:

- `T_window` — the main window is visible (`MainWindowHandle != 0`, window
  title non-empty, process responsive).
- `T_ready` — a known UI element of the library view exists in the UI
  Automation tree. This is the honest "usable" mark.

**Time to first frame (video).** Launch of a file (shell "open with" path) to
the first presented video frame. Marked by the app's own "MediaOpened" plus
first-frame event in an ETW trace, or by a high-speed camera if ETW proves
unreliable. Record which method was used.

**Idle.** App open, nothing playing, 60 s after `T_ready`, window focused.

**Idle after close.** 60 s after the window is closed, with the process still
listed or gone. Record both states.

**Playing.** 30 s of playback of the reference audio file, then 30 s of the
reference video file, sampled every second.

## 2. Reference test data

Create once, reuse everywhere, and hash it.

- **Audio small set**: 20 albums, 240 tracks, mixed FLAC/MP3/M4A, with and
  without embedded art, some with a `folder.jpg`, a few with deliberately wrong
  tags.
- **Library large set**: 20,000 tracks across 2,000 albums and 800 artists, as
  used by complainants. Include 200 files with "The " prefixes, accented names
  and non-Latin names, to test sorting.
- **Video set**: 1080p H.264 MP4 (10 min), 4K HEVC MP4 (2 min), 1080p VP9 WebM,
  one MKV with dual audio tracks and external SRT, one AC-3 audio file, one
  invalid/corrupt file.
- Store all of it on the profile's normal storage, plus one copy on a network
  share for the reliability tests.

Record file count, total size and a SHA-256 manifest of the file list.

## 3. Tools

| Purpose | Tool | Notes |
|---|---|---|
| Wall-clock launch time | PowerShell `Stopwatch` + `Get-Process` | harness in `scripts/Measure-MediaPlayer.ps1` |
| Cache flush | RAMMap (`-Esl`) or `EmptyStandbyList.exe` | required for cold start |
| CPU / disk counters | `Get-Counter` (`\Processor(_Total)\% Processor Time`, `\PhysicalDisk(_Total)\*`) | 1 s interval |
| GPU utilisation | `Get-Counter '\GPU Engine(*)\Utilization Percentage'`, summed per process | or Windows Performance Recorder |
| Memory | `Get-Process` `WorkingSet64` and `PrivateMemorySize64`; also Task Manager "Memory (active private working set)" for the headline figure | report which one |
| Deep profiling | Windows Performance Recorder/Windows Performance Analyzer, ETW providers for Microsoft-Windows-MediaFoundation-* run in `xperf -on` and analysed later | needed for cause, not for the headline number |
| File/registry activity | Process Monitor, filtered to the app and RuntimeBroker | for scanner diagnosis |
| UI readiness | UI Automation via `System.Windows.Automation` | avoids "window shown but empty" results |

Prerequisites: run tests as a standard user (not administrator) unless a test
needs otherwise; disable Windows Update during the run; keep Defender real-time
protection on (it is part of real-world conditions) but record that it is on;
no other user apps running; one test at a time.

## 4. Procedure per profile

1. Record the machine facts (see `environment-profiles.md` §4) and app version
   (`Get-AppxPackage Microsoft.ZuneMusic | Select Version`).
2. Reboot. Let the machine settle for 5 minutes. Do not touch it.
3. Run the cold-start series: 10 launches. Before each, terminate the app, wait
   for the process to disappear, flush standby lists, wait 5 s, launch with a
   file argument (the realistic path) and separately with no argument.
4. Run the warm-start series: 10 launches, same as above but without the flush.
5. Run the idle and playing measurements: 5 repetitions of 60 s idle, then the
   audio and video playback samples.
6. Run the library tests: first-open scan of the small set, then of the large
   set, from a clean app data folder. Record scan wall time, CPU, disk bytes and
   time until the library is fully visible.
7. Run responsiveness tests: 20 seeks on the 1080p file (drag to fixed
   positions), time to new frame after each; time from click on an album to the
   track list showing; time to switch tabs on the large library.
8. Run the file-opening series from Explorer for each format in the video set.
9. Repeat the whole procedure at least twice on different days.

## 5. Reporting rules

- Report **median, min, max and standard deviation** for every timed series, not
  a single number.
- Report speed-up ratios only between comparable conditions (same profile, same
  cache state, same app version, same data).
- Any metric that could not be measured is marked **UNAVAILABLE** with the
  reason. Never estimate a missing number.
- Separate our measurements, third-party published measurements, and Microsoft
  statements into different tables.
- State which process the memory figure covers. The app can have more than one
  process; RuntimeBroker's cost must be reported separately.
- Discard a run only for a documented reason (for example another app updating),
  and say so.

## 6. Correctness gate

A performance run only counts if the app did the job: the file played, the
library matched the reference file list, seeking reached the requested position,
subtitles and audio tracks selectable, no crash. A fast run with wrong output is
a failure, not a result.
