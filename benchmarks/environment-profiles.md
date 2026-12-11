# Testing environments and cloud capability assessment

Last updated: 2026-12-11.

## 1. Cloud environment: measured facts

Everything in this section was measured in this chat's sandbox on 2026-12-11.

| Property | Measured value |
|---|---|
| Provider / sandbox type | Freebuff cloud VM |
| Operating system | Ubuntu 24.04.5 LTS |
| Kernel | 4.19.0-gvisor (gVisor user-space kernel, not a normal Linux kernel) |
| CPU | AMD, family 25 model 1, 2 vCPU, 1 thread per core |
| CPU features | SSE4.2, AVX2, AES, `svm` flag present |
| RAM | 4,194,304 kB total (4 GiB), no swap |
| Graphics | No GPU. No `/dev/dri`. No PCI device access (`lspci` unavailable). Software rendering only |
| Storage | 9p virtio mount over gVisor, 8.1 GiB total |
| Storage measured | write 268 MB in 0.090 s (3.0 GB/s); cached read 12.5 GB/s; random 4 KiB median 0.008 ms, p95 0.013 ms |
| Storage caveat | These are page-cache figures. `/proc/sys/vm/drop_caches` does not exist in gVisor, so cold-cache reads cannot be forced. The numbers are **not** a storage benchmark |
| Virtualisation | No `/dev/kvm`, no nested virtualisation. `wine`, `qemu`, `docker`, `podman` are not installed |
| Resource limits | No cgroup cpu.max or memory.max exposed to the workload |
| Single-thread speed check | 3,000,000 integer loop iterations in 432 ms (Python, comparative only) |

## 2. Can this cloud environment run Windows 11?

**No. This is a hard limitation, not a configuration problem.**

Reasons, each independently sufficient:

1. No hardware virtualisation (`/dev/kvm` absent), so a Windows VM cannot be
   started at usable speed, and no Windows image is provided.
2. gVisor is a user-space kernel that emulates a Linux ABI. It cannot boot a
   Windows kernel or run Win32/Windows App SDK binaries.
3. No GPU. Media Foundation hardware decode, `dwm.exe` composition, GPU
   counters and video rendering cannot be exercised at all.
4. Applications under test are inbox Windows apps obtained from the Microsoft
   Store with package identity. They cannot be legally redistributed into a
   Linux container, and they cannot run without Windows APIs.

Therefore: **no Windows Media Player benchmark can be produced here.** No figure
in `baseline-results.md` is presented as our own Windows measurement.

## 3. Can the cloud host three isolated testing profiles?

Also no, in the sense the project asks for.

- There is exactly one sandbox shape: 2 vCPU / 4 GiB / no GPU / shared 9p
  storage. CPU and memory limits are not exposed for adjustment.
- Even if they were, limiting CPU shares on a gVisor container with no GPU and a
  9p filesystem does not reproduce a low-, mid- or high-end Windows PC. It would
  reproduce "a slower Linux container".
- The project rules forbid treating that as a Windows 11 result.

What the sandbox *can* do, and why it is still useful:

- Reproducible micro-experiments on algorithm choice: for example, compare
  directory-walk strategies, metadata parse cost, SQLite query shapes, or
  incremental-scan designs in a language-neutral way. Results transfer as
  *relative* evidence only.
- Build and unit-test portable code (C++/Rust) for the future replacement.
- Host this documentation and the benchmark harness.

Any such experiment must be labelled: **Linux/gVisor, not Windows, not
comparable to the baseline.**

## 4. The three hardware profiles (for real Windows 11 machines)

These are representative profiles, as the assignment specifies. Fill the
"actual machine" column when a real machine is assigned.

### P1 — Low-end

| Property | Requirement | Actual machine |
|---|---|---|
| CPU | 4 cores, no SMT, 4 threads total, circa 2015–2019 mobile or entry desktop (e.g. i3-8100, Ryzen 3 2200G) | TBD |
| RAM | 8 GB DDR4, single channel, no XMP | TBD |
| Graphics | Integrated (Intel UHD 620/630, Vega 8) | TBD |
| Storage | SATA SSD, 480–512 GB, DRAM-less acceptable | TBD |
| Display | 1920×1080, 60 Hz | TBD |
| Power | Balanced, plugged in, no battery saver | TBD |
| Windows | 11 24H2 or 25H2, fully patched, no Insider build | TBD |

### P2 — Mid-range

| Property | Requirement | Actual machine |
|---|---|---|
| CPU | 6 cores / 12 threads, e.g. i5-12400, Ryzen 5 5600 | TBD |
| RAM | 16 GB DDR4-3200 dual channel | TBD |
| Graphics | Integrated (UHD 730, Vega 7) or entry dedicated (GTX 1650) | TBD |
| Storage | NVMe SSD, PCIe 3.0, TLC | TBD |
| Display | 1920×1080 or 2560×1440, 60–144 Hz | TBD |
| Power | Balanced | TBD |
| Windows | 11 24H2 or 25H2, fully patched | TBD |

### P3 — High-end

| Property | Requirement | Actual machine |
|---|---|---|
| CPU | 8+ cores / 16+ threads, e.g. i7-13700K, Ryzen 7 7800X3D | TBD |
| RAM | 32 GB DDR5 dual channel | TBD |
| Graphics | Dedicated (RTX 3060 or better) | TBD |
| Storage | NVMe PCIe 4.0, TLC or better | TBD |
| Display | 2560×1440 or 4K, high refresh | TBD |
| Power | Balanced and High performance (both recorded) | TBD |
| Windows | 11 24H2 or 25H2, fully patched | TBD |

Minimum data to record on every machine before any test:
`winver` build, CPU model, core/thread count, RAM size and speed, GPU model and
driver version, storage model and media type (`Get-PhysicalDisk`), Secure Boot
state, Windows power plan, display resolution and refresh rate, and free disk
space.

## 5. Two additional profiles worth having

The project defines three. These two cost nothing and answer real questions:

- **P0 — constrained**: a 2-core / 4 GB Windows 11 VM on Hyper-V with a virtual
  disk. This is the only way to reproduce "slow PC" behaviour without owning
  old hardware, and it is far closer to Windows than this sandbox. Record it as
  a VM, never as bare metal.
- **P1-legacy-disk**: the low-end machine booted with the music library on a
  mechanical 5400 rpm drive, to measure scanner cost against seek latency. Many
  complaints about slow libraries come from exactly this setup.
