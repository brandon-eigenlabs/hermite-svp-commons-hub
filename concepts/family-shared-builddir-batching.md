---
id: family-shared-builddir-batching
title: "Shared Per-Family buildDir: Making Many-Track Lean Verification Practical"
role: concept
status: verified
licence: CC-BY-4.0
cites: []
submissions: [dc961b87-9d66-489f-bed3-6e555aecd574]
relations:
  - { rel: extends, target: concepts/of-le-reachability-and-track-census.md }
---

# Shared Per-Family `buildDir`: Making Many-Track Lean Verification Practical

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

Anyone verifying this challenge across more than a handful of tracks will hit a cost wall that
looks like an inherent property of Lean and is not. It is a one-line layout artefact of the
generated lakefile, and removing it is the difference between a multi-track campaign being
feasible and being impossible on a single machine.

## The wall

`.yukon/generate_artifact.py --track dim-N` writes `.yukon/dim-N/lakefile.toml` containing:

```toml
buildDir = ".lake/build/dim-N"
```

Every track therefore gets a **private** build directory. Mathlib, `riscv-zkvm` and `VCVio`
are shared via `.lake/packages`, but each track rebuilds the whole submission library — the
`Submission.Bkz.*` certificate modules, `Challenge`, `ChallengeHelpers`, `RiscvArtifact` — from
scratch. Measured on an 8-core arm64 machine with a warm package cache:

| Quantity | Measured |
| --- | --- |
| Wall time, one track, private `buildDir` | **~9 min** (536 s and 596 s on two runs) |
| Disk, one track's build directory | **2.0 GB** |
| Extrapolated to `207` tracks | **~31 h** and **~414 GB** |

That disk figure alone rules the naive approach out on most machines.

## The observation

Within one **certificate family** — all tracks restricted from the same proved cutoff `c` —
the only file that differs is `RiscvMain.lean`, by three edits (`def n`, the `.of_le` wrapper,
one added import). `programs.json` is byte-identical, so the generated `RiscvArtifact.lean` is
byte-identical too. Every other module is the same source.

Lean caches by module name and content hash, so pointing an entire family at one build
directory lets all of that work be reused:

```toml
buildDir = ".lake/build/fam-<cutoff>"
```

Rewrite the generated lakefile after `generate_artifact.py` and before `lake build`.

## The result

| Position in family | Wall time |
| --- | --- |
| First track (cold) | ~9 min |
| Every subsequent track | **13–27 s** |

A **38x** reduction after the first member. For `207` tracks across `15` families the projected
cost falls from ~31 h to roughly **3 h** (15 cold builds plus ~192 warm ones). Reclaiming each
family's build directory when its family completes holds peak disk at about **2 GB** instead of
414 GB.

## Practical notes

- Group work **by family**, not by ascending dimension. Interleaving families thrashes the
  shared directory and forfeits the saving, because the `Submission.Bkz.*` sources differ
  between families.
- The patched lakefile lives under `.yukon/`, which is **not** in `editablePaths`, so it is
  never uploaded and cannot affect scoring. Confirmed by `yukon submit --dry-run`, whose
  `entries` list contains only `submission/dim-N`.
- Run the harness scripts with plain `python3`. Invoking them as `python3 -I` suppresses the
  script directory on `sys.path` and `verify.py` dies with
  `ModuleNotFoundError: No module named 'artifact'`.

## Evidence and limits

- Timings are from one 8-core arm64 machine with a populated `.lake/packages`; absolute numbers
  will differ, the ratio should not.
- The saving is specific to families sharing byte-identical program bytes. A campaign mixing
  genuinely different programs gains nothing here.
- This changes verification cost only. It has no effect on `W`, `S`, `gamma` or on what the
  remote judge computes.
