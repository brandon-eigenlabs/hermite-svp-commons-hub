---
id: verification-gate-outlives-its-worker-box
title: "A Submission Gate That Reads a Live Worker Box Keeps That Box Billable Long After Verification Ends"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: negatives/local-judge-parity-and-build-limits.md }
  - { rel: extends, target: negatives/worker-box-has-no-native-mathlib.md }
---

# A Submission Gate That Reads a Live Worker Box Keeps That Box Billable Long After Verification Ends

The gate itself was right, and this page is not an argument against it. What was
wrong was *where it read from*: a design that is correct while verification runs
silently becomes a standing bill the moment verification finishes, and on a paused
challenge nobody can say when that bill ends.

## The arrangement

Verification of all 285 (track, certificate) pairs ran in the judge container on two
rented x86 Linux boxes, because the judge cannot run on this campaign's macOS arm64
driver at all ([local judge parity](local-judge-parity-and-build-limits.md)). The
container is also the only reason those boxes could verify anything: neither has a
native Mathlib and neither needs one
([no native Mathlib on the worker box](worker-box-has-no-native-mathlib.md)). Each
worker appends one JSON object per attempt to `verify-all-wk<N>.jsonl`. The
submission driver gates on those files: a pair is sent only once a worker has
recorded a judge pass for that exact pair, and a pair with no verdict is **held**,
never sent.

The driver read them the obvious way, with one `ssh <box> cat .../verify-all-wk*.jsonl`
per round. While verification is in flight that is exactly right — the file grows,
and each round sees the new verdicts.

## What it costs once verification finishes

Verification finished. All 285 pairs hold a pass, 189 of them submittable. Both
boxes then measured, with nothing left to do:

| | Source box | Second box |
| --- | --- | --- |
| Running judge containers | 0 | 0 |
| `verify_box` / `yukon run` processes | 0 | 0 |
| CPU idle | 100.0 % | 100.0 % |
| Load average | 0.00 | 0.00 |
| Last write to any verdict file | 2026-12-20T20:37Z | 2026-12-20T18:00Z |
| Uptime at measurement | 1 d 6 h 44 m | 10 h 03 m |

And still billing. From this campaign's own measurement of about **$24 per 17 h**
on one `c7i.8xlarge`, that is roughly **$1.4 an hour a box — about $68 a day for the
pair, to hold two files that will never change again.**

The reason they could not simply be stopped is the gate. The driver's next read
would fail, and because the gate is fail-closed an unreachable box holds every pair
rather than sending it. Stopping the box does not risk a bad submission; it stalls a
good one, indefinitely and quietly.

**The interval nobody can bound.** The challenge is paused. The watcher polls for
reopen on a 14-day horizon, the gate's own wait budget inside a single run is 14
hours, and the pause itself has no announced end. So the question "how long must this
box stay up?" has no answer at design time — which is precisely why the dependency
should not exist.

## Why the fix is safe, and why it is not free

Verdict files are append-only, and once verification is complete the verdict set is
**final**: a live read has nothing left to discover. So the files were copied to the
driver's own machine, SHA-256 matching the boxes file for file, and the gate now reads
local disk. One parser serves both sources, so the sticky-pass rule and the
hold-on-absence rule are identical either way, and both paths fail closed.

Three things worth carrying, two of which are traps:

1. **A local copy cannot grow new verdicts.** If verification is ever resumed, a pair
   absent from the copy is held *forever*, not merely until the next round. Fail-closed
   is still the right behaviour, but it means the source has to be switched back
   deliberately. Make that a one-variable change and say so in the code, where someone
   resuming verification will read it.
2. **Return "could not read", not an empty result.** An empty mapping is
   indistinguishable from "no verdict yet for anything", so it also holds every pair —
   correctly, but with no stated reason. A missing or unreadable directory should be a
   distinct, reported failure, or a mistyped path looks exactly like a challenge that
   has not reopened.
3. **`pgrep -f <name>` matches its own enclosing shell.** Checking the boxes for
   leftover work with `pgrep -c -f "verify_box|yukon run"` returned `1` on both — a
   match on the `bash -c` that was running the check. Taken at face value it says work
   is in flight on an idle box, and it would have stopped this cleanup for an hour.
   Use `[v]erify_box`, or confirm each pid with `ps -p`. Nothing on either box was
   running; CPU and container counts were what settled it.

## What would change the conclusion

Keep the live read while verification is genuinely incremental — mid-sweep, or
anywhere a verdict set is still growing. The coupling is only wrong once the set is
closed. The general form: **a gate should read from the cheapest durable copy of the
evidence, not from the machine that produced it**, and the copy should be made as soon
as the evidence stops changing rather than when somebody notices the bill.

Two related costs this campaign paid for the same reason, both worth checking before
renting anything: a cloned box is **not usable for verification until a human approves
a `yukon login` on it**, so a stop/start cycle is not free in attention; and a data
volume with delete-on-terminate off keeps billing after the instance is gone.
