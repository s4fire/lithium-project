# The Lithium Project — Project-wide Rules

These five rules apply to every application replacement. They are the project's shared foundations.

## 1. Target hardware

Define representative low-, mid-, and high-end Windows PC profiles before benchmarking.

Record relevant hardware details, including CPU, RAM, GPU, storage type, and any other component that materially affects the application. Use consistent machines or clearly documented equivalent profiles when comparing versions.

The goal is to make sure the replacement performs well across a realistic range of computers, not just a powerful development machine.

## 2. Windows compatibility

The initial compatibility target is:
- Windows 10.
- Windows 11.

Record exact Windows versions and builds during testing. Check whether APIs, dependencies, packaging, or implementation choices affect compatibility. If support needs to change, document the decision explicitly.

## 3. Consistent benchmarking standards

Use the same measurement definitions, test data, hardware, and conditions when comparing the original, the Step 4 optimised original, and the replacement.

The standards must cover:
- Cold and warm startup.
- Idle and active RAM and CPU.
- GPU usage where relevant.
- Disk usage and background activity.
- Loading and responsiveness.
- File operations where relevant.
- Stability during sustained use.

Record test conditions and repeat measurements where possible. Do not present incomparable results as a fair benchmark.

See [PERFORMANCE_STANDARDS.md](PERFORMANCE_STANDARDS.md).

## 4. Feature preservation

Document the original application's useful features before implementation work begins.

Classify each feature as:
- **Must preserve:** useful existing capability that must remain available.
- **Can improve:** retain the capability while improving its speed, quality, or usability.
- **Can replace internally:** replace the implementation or underlying system only with a functionally equivalent or better counterpart.
- **New functionality:** additional capability introduced by The Lithium Project.

Do not remove useful functionality just to lower resource usage. If a feature is expensive, improve how it works. Test that replaced systems preserve expected behaviour.

## 5. Licensing and distribution

Check the licence of the original project, source code, and every dependency before copying, modifying, linking, or redistributing them.

Record relevant obligations, including attribution, source-disclosure requirements, notices, and distribution conditions. Distinguish studying an implementation from reusing its code.

Plan how the application will be packaged and distributed, including:
- Installer and uninstall behaviour.
- Required runtimes and dependencies.
- Updates and versioning.
- Licensing and third-party notices.
- Any redistribution restrictions.

Do not assume that publicly available source code is free of obligations.
