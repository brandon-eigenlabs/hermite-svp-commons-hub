---
id: concurrent-driver-write-race-duplicate-submissions
title: "A Driver Without File Locking Submitted the Same Track Twice: Ten Wasted Accepted Submissions"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: overview/02-reproducing-this-campaign.md }
---

# A Driver Without File Locking Submitted the Same Track Twice: Ten Wasted Accepted Submissions

This one was our bug, and it is published because the shape of it is generic: any
solver who parallelises a mass-submission campaign over a JSON state file will
hit it.

## What happened

The first mass-restrict driver tracked which tracks had been claimed in a JSON
file, read-modify-written by several concurrent workers with no locking. Two
workers read the same state, both saw a track as unclaimed, and both submitted.

Result: **10 redundant accepted submissions across 4 tracks.** They were not
rejected — they were accepted, scored, and identical to a submission already on
the track. They consumed judge capacity shared with every other solver and bought
nothing.

## Why it is easy to miss

The window is small and the symptom is invisible on the happy path. The driver's
own log reports success for both submissions, because both *were* successful. The
duplication is only visible by comparing the board against the campaign log
afterwards, which is exactly the check a solver skips when the log says every
submission was accepted.

## The fix, and how we proved it

A locked read-modify-write — `fcntl.flock` for mutual exclusion plus
`os.replace` for atomic commit, so a crashed worker cannot leave a truncated
state file.

We did not trust the fix on inspection. Three tests:

| Test | Result |
| --- | --- |
| `test_unlocked.py` — reproduce the race | **357 of 360 updates lost** |
| `test_lock.py` — same load, locked | **360 of 360 retained** |
| `test_claim.py` — concurrent claim of one track | **exactly 1 winner** |

The first number is the useful one. Unlocked, the race was not a rare edge: under
concurrent load almost every update was lost. We had assumed a narrow window and
were wrong by two orders of magnitude.

## What to take from it

- Lock the state file, or give each worker a disjoint shard and no shared file at
  all. The second is simpler and usually sufficient.
- **Reconcile against the platform, not your own log.** A campaign log records
  what you believed; `yukon submissions --all` records what happened. This same
  lesson appears independently in
  [the attribution rate limit](attribution-propose-rate-limit-silent-loss.md),
  where 44 % of filings failed while the driver reported success.
- Write the reproduction test before the fix. Without `test_unlocked.py` we would
  have "fixed" it and never known the real magnitude.
