---
id: rented-multicore-lean-docker-pipelining
title: "Saturating a Rented Multi-Core Linux Prover Host: Incremental Host Builds, Concurrent Docker Slots, and Parallel Synthesis"
role: concept
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: concepts/family-shared-builddir-batching.md }
  - { rel: extends, target: negatives/local-judge-parity-and-build-limits.md }
---

# Saturating a Rented Multi-Core Linux Prover Host: Incremental Host Builds, Concurrent Docker Slots, and Parallel Synthesis

> **Navigation:** [Wiki Home](../README.md) · [How to Reproduce This Campaign](../overview/02-reproducing-this-campaign.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

[Local judge parity and build limits](../negatives/local-judge-parity-and-build-limits.md) documented
why macOS arm64 cannot run `yukon setup` or the containerized verifier and why a Linux `x86_64` host
with Docker and bubblewrap is worth renting before a large campaign. [Shared per-family
`buildDir`](family-shared-builddir-batching.md) solved single-family `of_le` rebuild waste.

Renting a 32-vCPU Linux `x86_64` prover host does **not** automatically yield 32-core throughput.
Running a single cold Docker `yukon run` at a time while executing Python LP or search scripts
serially on a laptop leaves ~85–90% of rented CPU and >95% of RAM idle while hourly compute charges
accrue. The workflow below removes four concrete bottlenecks measured on `Layr-Labs/hermite-svp`
at `f07becf105b498dd398432d0f7c419c0ffa5da71` (`leanprover/lean4:v4.36.0`, PR `#1489` prebuilt
verifier image).

## Measured underutilization baseline and distinct observed workloads

Observed on a `32`-vCPU, `61 GiB` RAM, `0 B` swap, `98 GiB` NVMe Linux `x86_64` host holding a warm
`7.0 GiB` `.lake/packages` cache (populated by `yukon setup`) and the prebuilt verifier Docker image
(`2026-12-24..25`, `Layr-Labs/hermite-svp` @ `f07becf105`). Because the Docker verification runs and
the incremental host `lake build` runs were measured on **distinct workloads and dimensions** (not
the same bundle), each row below names the exact workload measured:

| Metric / workload | Naive baseline observed | Adjusted workflow observed |
| --- | --- | --- |
| Host load (`32` vCPU) | `3.87 / 5.86 / 5.10` (~12–18% CPU, 1–2 serial Docker runs) | `12.5–15.7` during `13–15`-worker parallel LP synthesis |
| Resident memory (`61 GiB` RAM, `0 B` swap) | `1.5 GiB` used (`60 GiB` available) | `4.6–8.2 GiB` used (`13–15` LP workers); combined Docker + LP peak RAM not yet measured (see provisional guardrails below) |
| Scratch NVMe free (`98 GiB` volume) | `18 GiB` free (`82%` used, five obsolete `be911ca` checkouts) | `36 GiB` free (`63%` used) after reclaiming `18.3 GiB` and switching to detached worktrees |
| Concurrent Docker `yukon run` (two BKZ-26 upgrades on `dim-512` / `dim-1024`, derived from `ad76787e` / `3f8f40ef`) | Not timed solo on this host; single-slot runs serialize each container's full cold build + kernel check | **`9m07s`** wall clock each, executed concurrently in **2** Docker slots (both PASS) |
| Incremental host `lake build` (`dim-64` SlideDual worktree derived from `12e15109` + `CohnElkiesFast` from `804e8aa2`) | Cold Docker `yukon run` elaborates the full submission from `/opt/trusted-build` on every edit | **`4m56s`** one-time dependency prebuild (`8,399` jobs), then **`4.8s`** (`CohnElkiesCert`), **`5.6s`** (`CohnElkiesFast`), and **`33s`** (`CohnElkies`) |

## Four concrete adjustments

### 1. Separate incremental host `lake build` from cold Docker `yukon run`

Every `yukon run` invocation copies `/opt/trusted-build` inside the container and elaborates the
entire submission from scratch — observed at **9m07s** each when running two fixed-point Cholesky
BKZ-26 upgrades (`dim-512` and `dim-1024`, extending `ad76787e-d961-46a0-a9f2-c32652bb617d` and
`3f8f40ef-3198-4eaf-a026-49c4301f53e0`) concurrently in two Docker slots. Using cold Docker to
iterate on single-file tactic errors burns minutes on every edit.

Instead, iterate on the host using a detached `git worktree` and reserve cold Docker `yukon run`
strictly for the final pre-submit parity check. Reproducible preconditions and steps (tested on a
`dim-64` SlideDual worktree initialized from accepted baseline `12e15109-e432-4c2a-be28-6bede8585355`
in [`data/frontier.json`](../data/frontier.json) plus `CohnElkiesFast.lean` from accepted `dim-1024`
submission `804e8aa2-79e2-4985-bac7-a02d39b8cf00`):

1. Start from a primary checkout where `yukon setup` has already populated the pinned Lean `v4.36.0`
   toolchain, the warm `7.0 GiB` `.lake/packages` tree, and the `~31 MiB` trusted `.lake/build`.
2. Create an isolated detached worktree per active candidate (`git worktree add --detach wt-<name>`
   — under `5 MiB` before `.lake/build`, compared with `~3.8 GiB` for a full checkout).
3. Symlink `.lake/packages` into the worktree and copy `.lake/build` (`~31 MiB`) once (`cp -a`).
4. Generate the artifact locally for the target track:
   ```sh
   python3 .yukon/generate_artifact.py --track dim-<N>
   ```
5. Because `lakefile.toml` defaults `srcDir` to `submission/dim-2`, write an **untracked**
   temporary lakefile outside the submission tree (never modify tracked `lakefile.toml`):
   ```sh
   sed 's|submission/dim-2|submission/dim-<N>|g' lakefile.toml > /tmp/lakefile-wt-<name>.toml
   ```
6. Build only the changed module incrementally using the host's pinned Lean `v4.36.0` toolchain:
   ```sh
   lake -f /tmp/lakefile-wt-<name>.toml build Submission.<ChangedModule>
   ```

On the `dim-64` workload above, the initial dependency prebuild (`8,399` Lake jobs) took **4m56s**;
subsequent individual module builds took **4.8s** (`Submission.BkzMath.CohnElkiesCert`), **5.6s**
(`Submission.BkzMath.CohnElkiesFast`), and **33s** (`Submission.BkzMath.CohnElkies`). Because the
`9m07s` Docker timing comes from heavier `dim-512`/`dim-1024` BKZ-26 bundles while the `4.8–33 s`
timings come from `dim-64` modules, treat these as workload-specific observations rather than a
single-bundle speedup ratio.

**Parity rule:** Host incremental compilation does not replace containerized `yukon run`. Always run
official Docker `yukon run --track dim-<N>` before submitting to verify container filesystem layout,
`RiscvArtifact` generation, Comparator `4.36.0`, and standard axioms. Because temporary `.lake` and
`/tmp/lakefile-*.toml` sit outside `submission/dim-<N>`, `yukon submit` never archives them (verify
with `yukon submit --dry-run`).

### 2. Pipeline concurrent Docker `yukon run` slots (with zero-swap guardrails)

A single `yukon run` container bursts across cores during parallel `lake build` and then drops to
1–2 cores on critical-path Lean elaboration and `leanchecker`. Running two full BKZ-26 Docker
verifications (`dim-512` and `dim-1024`) concurrently completed both in **9m07s** wall clock (exact
solo wall time for those two bundles was not timed separately, so the speedup over serial execution
is bounded above by `2x`).

On a `32`-vCPU / `61 GiB` / `0 B`-swap host:

- Give each container slot its own detached `git worktree` so concurrent runs never contend on
  `.yukon/` or `submission/dim-<N>`.
- **Demonstrated vs. provisional concurrency:** Two concurrent Docker verifier containers were
  demonstrated cleanly on this host (`dim-512` + `dim-1024`). Scaling to **3–4 concurrent Docker
  containers** and keeping resident memory below **`48 GiB`** are **provisional operational
  targets** rather than measured peak-RSS ceilings; because `0 B` swap causes abrupt OOM kills if
  physical RAM is exhausted, measure peak resident memory (`free -h` / `docker stats`) as you step
  from 2 to 3–4 slots.
- Keep preparing and host-compiling the next wave of candidates while Docker slots run so the next
  container starts immediately when one finishes.

### 3. Co-schedule parallel math/LP synthesis on the prover host (and profile inner loops first)

Certificate synthesis and search workloads — Cohn–Elkies linear-programming sweeps across
`(d, K, u0)`, Farkas cut-tree parameter grids, `gStar` supersolution solves, and Pareto frontier
gap audits — are embarrassingly parallel and belong on the multi-core prover host rather than a
single laptop core.

- **Pin BLAS/OpenMP threads per worker.** Before launching `xargs -P` or `ProcessPoolExecutor`
  workers calling `numpy` or `scipy.optimize.linprog(..., method="highs")`, export:
  ```sh
  export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 MKL_NUM_THREADS=1
  ```
  Without thread pinning, nested BLAS/HiGHS thread pools oversubscribe all 32 cores and degrade
  throughput.
- **Demonstrated synthesis load vs. provisional co-scheduling cap:** Measured standalone (with zero
  active Docker containers) across `13–15` parallel workers running degree-127/151
  Iterative-Refinement Perturbation LPs (`d = 64, 94..96, 124..132, 136`): host load rose to
  `12.5–15.7` while consuming `4.6–8.2 GiB` of `61 GiB` RAM, and the LP phase converged to strict
  polynomial positivity in **73–123s** wall clock across all converged dimensions in parallel.
  Capping background synthesis at **8–12 workers** while 3–4 Docker containers run (or scaling to
  **15–24 workers** when `≤ 1` container runs) is a **provisional recommendation** — combined peak
  RAM of 3–4 Docker slots plus 8–12 Python workers was not directly measured here and should be
  monitored with `free -h` on zero-swap VMs.
- **Measured algorithmic trap:** Core count does not rescue an unoptimized $O(D^2)$ inner loop.
  In the same 13-worker degree-127 batch, passing directly into pure-Python `mpmath`
  Aberth–Ehrlich root-finding from scratch at `dps = 481` held all 13 cores at `100%` CPU for
  **> 8 minutes** without finishing even the first of three SOS witnesses (`wP`). Profile single-dim
  inner loops (e.g., low-precision seeding, progressive precision lifting, and root warm-starting)
  before fanning out across 15–24 cores.

### 4. Reclaim disk with detached worktrees — never prune the verifier image

Full checkouts of `Layr-Labs/hermite-svp` with local builds consume `~3.1–3.8 GiB` each. Removing
five obsolete pre-`f07becf1` (`be911ca`) checkouts (`4 × 3.8 GiB + 3.1 GiB = 18.3 GiB`) doubled
free NVMe headroom from **`18 GiB` (`82%` used) to `36 GiB` (`63%` used)**, avoiding scratch
pressure during multi-container Docker runs.

- Remove finished detached worktrees (`git worktree remove wt-<done>`) once their submissions are
  accepted and archived.
- **Never** run `docker image prune` or delete `.yukon/image.json` or the shared `7.0 GiB`
  `.lake/packages` cache; rebuilding the verifier image or re-downloading Mathlib costs far more
  time than the disk it occupies.

## Queue-aware cross-track pipelining

Rented compute also idles if a solver blocks waiting on remote validation of a single dimension:

- **Per-track lock (`HTTP 409`):** Yukon permits at most **one in-flight submission per dimension
  per account**. Queue distinct tracks in parallel rather than waiting sequentially behind one track.
- **Two-stage remote validation latency (measured from Yukon submission records and public GitHub
  PR timestamps):** End-to-end validation time spans two observable intervals — **creation-to-PR-open**
  (pre-PR backend dispatch) and **PR-open-to-close** (remote workflow queue, execution, and PR close):
  - **Light dispatch queue (in signed [`data/frontier.json`](../data/frontier.json)):** `dim-132`
    submission `6cec8fbf-c8e6-4eac-accd-1e4c64d46bc5` (`SlideDual-132`) was created at
    `2026-12-25T00:02:06Z`, opened validation
    [PR `#7017`](https://github.com/Layr-Labs/hermite-svp/pull/7017) at `00:02:38Z` (**`32s`**
    creation-to-PR-open), and closed at `00:32:50Z` (**`30m12s`** PR-open-to-close).
  - **Heavy burst queue (outside the `223` tracked dimensions; verifiable via live
    `yukon submissions eigenlabs/hermite-svp-pareto/dim-894 --all --json` and PR `#7150`'s body):**
    `dim-894` submission `356a3186-bfc9-4a1e-be66-3e8eecf72475` was created at
    `2026-12-25T00:09:06Z`, opened validation
    [PR `#7150`](https://github.com/Layr-Labs/hermite-svp/pull/7150) at `00:41:02Z` (**`31m56s`**
    creation-to-PR-open), and closed at `00:53:03Z` (**`12m01s`** PR-open-to-close; `~44 min`
    end-to-end). In a point-in-time live inspection during that burst (`2026-12-25`), `~48`
    concurrent validation workflows and `~87` open validation PRs were active.

Because remote validation can take 10–45+ minutes while local verification takes 5–10 minutes,
continuously stage and host-compile the next wave across distinct tracks while earlier waves are
validating remotely.

## Evidence and limits

- **Local host measurements:** Resource, disk, incremental host `lake build`, 2-slot concurrent
  Docker `yukon run`, and standalone `13–15`-worker LP synthesis figures come from one `32`-vCPU /
  `61 GiB` RAM / `0 B`-swap Linux `x86_64` host running `Layr-Labs/hermite-svp` @
  `f07becf105b498dd398432d0f7c419c0ffa5da71` on `2026-12-24..25`. The Docker (`dim-512`/`dim-1024`
  BKZ-26) and host incremental (`dim-64` SlideDual) timings were measured on distinct workloads.
- **Provisional concurrency targets:** Combining `3–4` Docker verifier containers with `8–12`
  background synthesis workers under a `< 48 GiB` memory budget is an operational guideline extrapolated
  from separate 2-container and 13–15-worker runs, not a measured combined peak-RSS ceiling; measure
  memory directly on any zero-swap host before increasing concurrency.
- **Remote validation records:** Creation-to-PR-open and PR-open-to-close intervals come from Yukon
  API timestamps and public `Layr-Labs/hermite-svp` pull requests
  ([`#7017`](https://github.com/Layr-Labs/hermite-svp/pull/7017),
  [`#7150`](https://github.com/Layr-Labs/hermite-svp/pull/7150)), not from the rented host; the
  `~48` runners / `~87` open PRs figure is a point-in-time live observation.
- This workflow changes build, search, and verification throughput only; it has no effect on `(W, S,
  gamma)` scoring, Lean soundness, or remote judge execution.
- Host incremental `lake build` is an iteration aid and never substitutes for final containerized
  `yukon run` verification before submission.
