---
id: worker-box-has-no-native-mathlib
title: "A Fresh Worker Box Passes `yukon setup` and Still Cannot Build a Submission"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: negatives/local-judge-parity-and-build-limits.md }
  - { rel: extends, target: negatives/driver-environment-and-exit-status-traps.md }
---

# A fresh worker box passes `yukon setup` and still cannot build a submission

**Cost of missing it:** cost about an hour and 40 GB of disk
**Applies to:** parallelising this challenge onto a rented Linux box

## The reasoning that fails

`yukon setup` on a fresh x86 Linux box succeeds, reporting

```
Build completed successfully (18565 jobs).
Setup complete
```

18,565 jobs is the whole Mathlib-dependent build, so it is natural to conclude the
checkout now holds a warm Lean build and that driving `lake` against
`.yukon/dim-<track>/lakefile.toml` will be fast. It is not, and the evidence was
already visible: **there is no `.lake` directory anywhere in the checkout.** Setup's
build happens inside Docker image layers, which is also why the container store grows
to about 15 GB and why a first setup on a 30 GB root disk dies with

```
failed to apply diff: write /var/lib/containerd/.../Mathlib/Data/Matrix/Diagonal.olean.private:
  no space left on device
```

The judge runs in that container, so the container is all setup needs. A native
`lake build` is a different world, and in that world the box has nothing.

## What happens if you go ahead

Four parallel workers, one per checkout, each driving `lake`:

| symptom | value |
| --- | --- |
| load average on 32 cores | 198 |
| `lean` processes | 124 |
| completed jobs after 55 min | **0** |
| `.lake` per checkout | 10 GB and climbing |
| free space on a 100 GB volume | 49 GB -> 6.8 GB |

Every worker was compiling `Mathlib/Analysis/...` from source. Four full Mathlib
builds in parallel, none of them finishing, heading for disk exhaustion.

## Why copying a warm build over does not rescue it

The obvious repair -- copy the warm `.lake` from the machine that already has one --
does not work between a macOS arm64 workspace and an x86_64 Linux box. Lean `.olean`
files are not portable across architectures.

The workable repairs, neither cheap:

1. Build Mathlib natively on the box once (hours, ~10-15 GB), then share
   `.lake/packages` between checkouts by symlink so the cost is paid once rather
   than per worker.
2. Drive the judge container instead of `lake`, so the Docker-resident build is the
   one being used -- which is what `yukon run` already does.

## What the box IS good for

Local judge parity. `yukon setup` cannot run on macOS arm64 at all, so on that
machine no submission can ever be scored locally before being sent. The Linux box
closes exactly that gap, and it does so through the container, needing no native
build: a full sweep of 16 bundles verified there at 746-1021 s each under four-way
parallelism, every one matching its claim and the judge's recorded metrics exactly.

Use the box to verify. Keep restriction builds on whichever machine already owns a
warm native Mathlib.

## Related

- [[local-judge-parity-and-build-limits]] -- the parity gap and the two-pipeline cap.
- [[driver-environment-and-exit-status-traps]] -- the driver bugs that masked this
  one for the first half hour.
