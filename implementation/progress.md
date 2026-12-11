# Progress

Last updated: 2026-12-11.

## Current stage

Workflow Step 1 (baseline definition) and Step 2 (investigation) material is
prepared. Step 3 is drafted as an evidence-limited map. **No implementation has
begun**, as required.

## Done

- Identified the exact target app and separated it from Windows Media Player
  Legacy, with package identity and executable name.
- Built a version timeline of behaviour changes that affect benchmarking
  (2021 launch through 11.2610.5.0 in 2026-11).
- Documented the architecture that public evidence supports, with explicit
  confidence markers and the limits of that evidence.
- Produced a feature inventory with preservation classes (MUST / IMPROVE /
  REPLACE / NEW).
- Analysed user complaints from Microsoft Q&A, Tech Community, Reddit, forums,
  Super User and review coverage; separated performance, usability, missing
  features and reliability.
- Drafted the performance problem map with confirmed items, hypotheses and
  priorities.
- Assessed the cloud environment by measurement and recorded that it cannot run
  Windows 11 or the app.
- Defined three hardware profiles, a test methodology, the reference test data
  set, and a measurement harness for real hardware.

## Not done, and why

- Any Windows 11 measurement. No Windows 11 hardware or VM is available to this
  agent.
- Profiling of the app with ETW or Process Monitor. Requires the app.
- Step 4 (optimise the original). The original's code is not available, and the
  workflow requires permission before implementation work.

## Blocking needs

1. At least one real Windows 11 machine (P1 is the most valuable first target).
2. A VM-based P0 profile for constrained-hardware tests.
3. A decision on decoder licensing before any codec coverage work.
4. A decision on whether a resident helper process is acceptable in principle.

## Next steps, in order

1. Run `benchmarks/scripts/Measure-MediaPlayer.ps1` on P1: machine facts, app
   version, 10 cold + 10 warm launches, idle and playback samples, first scan of
   the 20,000-track set. Fill `baseline-results.md` §1.
2. Capture one ETW trace of a cold start and one of a first scan; attribute the
   time to package activation, framework init, database open, scan I/O and UI.
3. Repeat on P2 and P3; check whether the problems scale with hardware or stay
   constant (a constant cost suggests a fixed overhead, not a hardware limit).
4. Write the Step 3 problem map with measured impacts, replacing the current
   external-evidence figures.
5. Present the baseline to the project owner before Step 4.
