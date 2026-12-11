# The Lithium Project — Performance Standards

This document defines the current performance goals and the rules for measuring them. The aim is to improve performance without sacrificing useful functionality.

## Core target

**Cold startup should aim to be at least approximately 5× faster than the original application.**

Measure startup from launch to the point where the application is genuinely ready to use. A window appearing is not enough if the application is still unresponsive or cannot perform its primary task.

The 5× figure is a target, not permission to remove features or weaken reliability.

## Startup definitions

### Cold start
The application is not already running. Measure from launch until it is ready for normal use.

The cold-start test must account for filesystem and operating-system caching. Do not compare a cold application launch with a warm filesystem cache against another launch with a cold cache and call the result fair.

### Warm start
The application has retained a process or other permitted background state, allowing it to reopen quickly.

Aim for a near-instant warm start where practical. An optional background process is acceptable if its resource cost remains low.

### Background-process rule
- A background process may support faster warm starts.
- It must be optional.
- The application must still have an excellent cold start when the background process is disabled or absent.
- Measure its idle RAM, CPU, disk activity, startup overhead, and battery impact.
- Do not keep a process alive without a measurable user benefit.

## Resource-efficiency goals

Minimise unnecessary:
- Idle and active RAM use.
- CPU use and wake-ups.
- GPU use when it provides no meaningful benefit.
- Disk reads, writes, and background scanning.
- Background activity.
- Battery consumption on portable devices.

Low resource use is not a goal in isolation. Do not achieve it by removing useful features, reducing reliability, or making the application less capable.

## Required measurements

Use consistent definitions and record the conditions for each test.

| Area | What to measure |
|---|---|
| Startup | Cold and warm time to ready |
| Memory | Idle and active RAM; peak usage where relevant |
| CPU | Idle and active utilisation; background wake-ups where possible |
| GPU | Idle and active utilisation when relevant |
| Disk | Reads, writes, throughput, and background activity |
| Loading | Time to load representative data and views |
| Responsiveness | Time to respond to user input and complete visible actions |
| File operations | Relevant operations such as listing, searching, copying, moving, and deleting |
| Stability | Crashes, freezes, leaks, and behaviour during sustained use |

Not every metric applies to every application. Mark non-applicable measurements rather than inventing results.

## Fair comparison procedure

When comparing the original, the Step 4 optimised original, and the replacement:

1. Use the same hardware profile, Windows build, power mode, test data, and relevant settings.
2. Use the same application state and equivalent workloads.
3. Define cold and warm conditions before testing.
4. Repeat measurements and report the method used to summarise them.
5. Separate measured results from estimates and developer-reported figures.
6. Record background services and processes that contribute to the result.
7. Test both typical use and workloads that stress important features.
8. Keep feature availability equivalent when comparing performance.

For file operations, use the same source and destination storage, file counts, file sizes, directory structure, and cache conditions. Check correctness as well as elapsed time.

## Benchmark record template

For every benchmark, record:
- Application and version/build.
- Test date.
- Windows version and build.
- Hardware profile.
- Power mode.
- Test data and workload.
- Application state.
- Cache conditions.
- Background processes/services.
- Measurement tool and method.
- Number of repetitions.
- Results.
- Notes, anomalies, and limitations.

## Interpreting results

Report both absolute measurements and relative improvement. For example, state the measured startup times and then calculate the speed-up ratio.

A faster result is only meaningful if the application completed the same task correctly and retained equivalent functionality. Investigate regressions in other metrics instead of hiding them behind one headline number.

**Project standard: measure first, optimise the cause, then measure again.**
