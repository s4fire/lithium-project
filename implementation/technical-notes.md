# Technical notes for the future implementation

Last updated: 2026-12-11. **No implementation has started.** These notes record
reasoning so it is not lost, per the workflow restriction on undocumented
architectural decisions.

## 1. What a faster player must not own

We cannot beat Media Foundation at decoding without replacing it, and replacing
it means shipping decoders (licence review). So the plan splits the app:

- **Keep** the Windows decode and video-render path for hardware-accelerated
  formats. It is fast, it uses fixed-function hardware, and it is battery
  friendly.
- **Optional second path** for formats Windows cannot decode, once licensing is
  settled. The first candidate is FFmpeg's libavcodec, LGPL build, dynamically
  linked, with the notice obligations recorded in PROJECT_RULES.md §5.
- **Own** the startup, UI, library, and scheduling. These are where the measured
  problems are.

## 2. Startup shape

Target: first frame of a usable player window in a small fraction of the current
cost, without a resident helper.

Design sketch (not a decision yet, needs measurement):

1. Single native process. No XAML runtime. Win32 window with a pre-created class
   and resources already in the executable.
2. Show the shell (transport controls, now-playing area) before any library work.
   The library view is populated asynchronously.
3. If launched with a file, create the media session and the window in parallel:
   the window does not wait for the decoder.
4. No network on the startup path, ever.
5. Optional warm start: a small resident process, only if measurement shows a
   real gain and its idle cost stays near zero. It must be removable without
   losing cold-start quality.

## 3. Library shape

The library is the most complained-about feature and the largest source of CPU.

- One database, indexed, with keyset pagination. Album/track lists are queries
  against indexes, never full materialisations.
- Scan is incremental and resumable: a change journal keyed by `(path, size,
  mtime)`; only changed files are re-read.
- Bounded concurrency: one I/O queue, low priority, throttled when the machine is
  on battery, paused when a fullscreen playback session is active.
- Artwork: local first (embedded, then `folder.jpg`), cached as scaled
  thumbnails. Online lookup is opt-in, batched, rate-limited and never blocks the
  UI.
- Sorting: a stored normalised sort key, so "The Beatles" files under B and
  "Édith" files under E. One album key per release, format as an attribute.
- Progress is always visible during a scan, with a cancel control.

## 4. Responsiveness

- Nothing that touches the disk or the network runs on the UI thread.
- Seek: request → immediate visual marker → asynchronous decode → frame. The
  marker must appear in the same frame as the input, even if the picture takes
  longer.
- Text that changes once a second (time labels) updates on value change only.

## 5. Measurements that will prove or disprove this

Before writing code, and afterwards, the same harness must show:

- Cold start to ready, median of 10, cache flushed.
- Idle RAM, and whether a process survives window close.
- First scan of 20,000 tracks: wall time, CPU seconds, bytes read.
- Seek latency, 20 seeks, median and p95.
- Time to first video frame per format.

If the redesign does not move these numbers, it is not justified.

## 6. Risks

- **Licensing of decoders** is the largest unknown. No code may be copied from
  Microsoft binaries, and any third-party decoder brings obligations.
- **Accessibility parity** with a XAML app is real work: UI Automation patterns,
  high contrast, keyboard focus, screen-reader names. It must be designed in,
  not added later.
- **Codec/container coverage** is a moving target; the app must degrade with a
  clear message, not a silent failure.
- **Shell integration** (default handler, thumbnail and preview handlers,
  jump lists, SMTC) is part of "feels native" and must be in the scope.
