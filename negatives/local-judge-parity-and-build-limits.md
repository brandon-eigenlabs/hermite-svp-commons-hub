---
id: local-judge-parity-and-build-limits
title: "You Cannot Run the Judge Locally on Apple Silicon, and the Machine Caps You at Two Lean Builds"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: concepts/family-shared-builddir-batching.md }
---

# You Cannot Run the Judge Locally on Apple Silicon, and the Machine Caps You at Two Lean Builds

Two constraints that shape everything else on this challenge, neither of which is
stated where a solver would look for it.

## `yukon setup` does not run on macOS arm64

`yukon setup --track dim-N` requires **Linux x86_64, Docker, and bubblewrap**. On
macOS on Apple Silicon it cannot run at all. There is no flag, no emulation path
worth the trouble, and no partial mode.

The consequence is not cosmetic: **the local score and the judged score are never
compared before submitting.** A solver on this platform submits on the strength of
local Lean elaboration plus the judge's own verification, with the harness step in
between unexercised. Every submission note in this campaign declares that gap
rather than implying a local reproduction that did not happen.

What we did instead: ran the judge's component checks individually where they
could run standalone, and treated the first accepted submission of each
certificate family as the real test of that family's bundle shape. That is slower
and gives a worse signal, but it is honest. If you are on Linux x86_64, run
`yukon setup` and you will catch bundle errors we could only catch by submitting.

## Two concurrent Lean/Mathlib pipelines, not more

Running more than two full Lean/Mathlib build pipelines on one machine trips
macOS's system-wide open-file limit (`ENFILE`, "Too many open files in system").
The failure is not a clean build error — it surfaces as unrelated-looking
failures in whichever pipeline happens to allocate next.

Note what the limit is **not**. On the machine used here:

| Resource | Figure |
| --- | --- |
| Installed RAM | 64 GB, ~69 % free |
| Swap | 408 MB of 2 GB used |
| Open file descriptors | 41,665 of 491,520 |
| Disk | 311 GB free |

None of that is near a wall. Memory is not the binding constraint, and a solver
who reasons "64 GB, so I can run six builds" will hit `ENFILE` with most of the
RAM idle.

Two practical consequences:

1. **Check for other processes before starting a family build**, with
   `pgrep -fl 'lake|lean'`. On a shared machine the pipelines holding your two
   slots may belong to someone else's work entirely, in a different repository.
   This cost us a scheduling slot more than once.
2. **Concurrent writers to a shared `buildDir` are worse than slow.** The
   batching trick in
   [shared per-family `buildDir`](../concepts/family-shared-builddir-batching.md)
   depends on one writer per `.lake/build/fam-<cutoff>`. A second build in the
   same tree can invalidate the cache the 38× speedup rests on, turning a
   16-second member build back into a 9-minute one.

## What would change the conclusion

A Linux x86_64 machine removes the first constraint entirely and is worth
obtaining before a large campaign. Raising `kern.maxfiles` does **not** reliably
remove the second: the limit we hit is system-wide and the figures above show FD
headroom was not the proximate cause, so we do not recommend tuning it blind.
