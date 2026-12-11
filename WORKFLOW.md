# The Lithium Project — Development Workflow

This is the current nine-step workflow for replacing a Windows application. It is intentionally editable: steps can be refined, inserted, replaced, or reorganised as the project develops.

The guiding principle throughout is **maximum functionality, minimum waste**. Optimise implementations rather than deleting useful capabilities.

## Step 1 — Select the application and research its benchmarks

Choose the Windows application to replace and establish its baseline performance.

Research and, where possible, independently measure:
- Cold and warm startup time.
- RAM usage while idle and active.
- CPU and GPU usage.
- Disk usage and activity.
- Loading times and responsiveness.
- File-operation performance, where relevant.
- Background processes and resource consumption.

Record the Windows version, hardware, application version, test data, and test conditions. Clearly distinguish independently measured results from figures reported by the developer.

**Outcome:** a documented baseline describing how the original application performs.

## Step 2 — Investigate the codebase, features, and user experience

Run two investigations in parallel.

### Technical investigation
When source code is available:
- Understand the codebase and its architecture.
- Trace how components communicate and how each feature works internally.
- Inspect dependencies and their costs.
- Identify duplicated work, unnecessary operations, inefficient implementations, and potential rewrite opportunities.
- Understand why apparently redundant code exists before considering removal; it may support compatibility, accessibility, or another important behaviour.

Classify findings:
- Unnecessary code: remove only when its lack of purpose is established.
- Inefficient implementation: rewrite while preserving behaviour.
- Inefficient architecture: document the issue for later architectural work.
- Useful but expensive feature: retain the capability and improve its implementation.

If source code is unavailable, investigate observable behaviour and reliable technical documentation. Do not claim to have inspected code that cannot be accessed.

### User-driven investigation
Research complaints and feedback from places such as Reddit, forums, reviews, and user communities.
- Identify the features users find most frustrating.
- Separate usability complaints from performance complaints.
- Identify which problems have the greatest impact on users.
- Make the most significant complaints major improvement priorities.

The most complained-about feature is not automatically the slowest feature. Establish user impact and technical performance separately.

**Outcome:** a technical understanding of the application, a feature inventory, and a prioritised list of user problems.

## Step 3 — Profile performance and map the problems

Use profilers, traces, repeatable tests, and measurements to establish exactly where and why performance is lost.

Investigate:
- Startup bottlenecks.
- RAM, CPU, GPU, and disk usage.
- Feature execution times.
- Background activity and unnecessary work.
- Delays in loading, rendering, searching, and file operations.
- Bottlenecks that prevent other components from performing efficiently.

For each important problem, record what is slow or wasteful, how it was measured, its likely cause, its impact, and its priority. Do not confuse correlation with a proven cause.

**Outcome:** a performance problem map that can guide optimisation and later verify improvements.

## Step 4 — Optimise the original application without changing its architecture

Work directly from the original application. This step is an optimisation experiment, not the creation of a new application.

Strict constraints:
- Keep the original programming language.
- Keep the original architecture completely untouched.
- Keep the UI exactly the same.
- Preserve the original functionality.
- Change only the implementation where needed to improve performance and resource efficiency.

Rewrite inefficient code and fix bottlenecks without changing the architecture or removing useful features. Measure the result against the Step 1 baseline.

If the existing architecture prevents meaningful improvement, document the limitation. Do not force architectural changes into this step.

The resulting optimised original becomes a second performance benchmark. The replacement developed later should aim to outperform both the original application and this optimised version while retaining all useful features and adding its own improvements.

**Outcome:** an optimised version of the original application and a measured benchmark for the replacement.

## Step 5 — Recreate the optimised application in the target language

Recreate the optimised Step 4 application in the chosen target programming language, such as C++ or Rust.

Use the optimised Step 4 implementation as the reference. Recreate its behaviour and functionality faithfully. Do not introduce architectural redesign yet; keep this stage focused on translating the implementation into the target language.

This creates the foundation on which the replacement's later architecture will be built.

**Outcome:** a faithful target-language foundation with the optimised original's behaviour.

## Step 6 — Redesign and optimise the architecture

Now perform the major architectural redesign.

- Replace inefficient systems with more efficient, functionally equivalent counterparts.
- Improve how components communicate and how work is scheduled.
- Preserve every useful original feature.
- Improve startup, loading, responsiveness, and relevant file operations.
- Ensure that replacing an internal system does not silently remove a capability or break expected behaviour.

The architecture may change substantially in this step, but functionality must not regress. Verify equivalence through testing rather than assumption.

**Outcome:** a redesigned application that retains the original's useful capabilities with a more efficient internal structure.

## Step 7 — Expand and refine features

Improve existing features and add genuinely useful new ones.

- Make existing features faster, more capable, and easier to use.
- Address the user complaints prioritised in Step 2.
- Add features that have a clear user benefit.
- Avoid unrelated additions and feature bloat.

A feature should do what users reasonably expect, reliably and well. More features do not automatically mean a better application.

**Outcome:** a more capable and refined replacement.

## Step 8 — Test functionality, performance, stability, and compatibility

Test the application repeatedly and fix issues before release.

**Functionality**
- Check every preserved original feature.
- Check every improved or replaced system.
- Check new features.
- Verify that equivalent replacements preserve expected behaviour.

**Performance**
- Measure startup, loading, responsiveness, memory, CPU, GPU, disk activity, and relevant file operations.
- Compare results with both the original and the Step 4 optimised original.
- Use the same test conditions and hardware for fair comparisons.

**Stability**
- Check for crashes, freezes, memory leaks, data loss, and errors during extended use.
- Test normal use and demanding workloads.

**Compatibility**
- Test across the defined Windows versions and low-, mid-, and high-end hardware profiles.
- Record limitations and reproduce reported failures.

Repeat the test-and-fix cycle until the project targets are met.

**Outcome:** evidence that the application works, performs well, remains stable, and supports its intended environments.

## Step 9 — Rebrand

Apply the replacement's final identity:
- Name and logo.
- Icons and visual identity.
- Application metadata and branding.
- Installer, shortcuts, and other user-facing packaging.

This step is cosmetic. It must not intentionally change functionality, architecture, or performance. Run a final smoke test and relevant benchmarks to catch accidental regressions.

**Outcome:** a tested replacement with its own identity.
