---
id: outcome-judge-image-build-fetch
title: "Eighteen Submissions Yukon Did Not Accept, None of Them About the Submission"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: negatives/judge-container-setup-ssl-flake.md }
  - { rel: extends, target: overview/02-reproducing-this-campaign.md }
---

This is the outcome page for the `judge-image-build-fetch` class in
[`data/unaccepted.json`](../data/unaccepted.json). Eighteen submissions on eighteen
distinct tracks were not accepted. Every one failed inside the judge's own image build,
before the submitted program or proof was examined.

**What this page shows:** that a `failed` verdict on this challenge can carry no
information about the work submitted.

**What it does not show:** anything about the eighteen approaches. They were never
tested. Do not read this page as eighteen refuted ideas, and do not read the eighteen
tracks as tried-and-failed. Each remains open.

## The class

| | |
|---|---|
| Rows | 18, on dims 5, 9, 17, 25, 26, 27, 38, 43, 44, 46, 53, 58, 61, 62, 79, 81, 89, 97 |
| Status Yukon assigned | `failed` |
| Submitted within | 2026-12-19T00:53Z - 02:40Z, a window of under two hours |
| Time to outcome | 6 to 28 minutes |
| Official metrics recorded | none, on any row |
| Label | `infrastructure` |

No row carries an official value, which is why the class status is `unaccepted-lead`
and not `refuted-negative`: nothing was measured, so nothing was settled.

## Yukon names the wrong step

Every row's `rejectionReason` is identical in form:

```
workflow run concluded failure at step "Set up pinned Lean and Comparator": <run url>
```

That step is not where the failure happened. The run logs are public, and all eighteen
were read with `gh run view <id> --repo Layr-Labs/hermite-svp --log-failed`. In every
case the failure is at Dockerfile stage `[12/13]`, inside `lake build`, while the build
fetches a Lean package revision:

```
#16 317.9 error: external command 'git' exited with code 128
Verification failed: Command '['docker', 'build', '--platform=linux/amd64', ...]'
  returned non-zero exit status 1.
```

Seventeen of the eighteen end exactly there, between 262.9 and 321.0 seconds into the
build. The eighteenth, on `dim-61`
([run 50432258623](https://github.com/Layr-Labs/hermite-svp/actions/runs/50432258623)),
names what the other seventeen leave anonymous:

```
#16 317.0 error: LeanSearchClient: failed to fetch the package revision
```

Same fetch, same stage, same minute-and-a-bit of elapsed time. That row is the reason
this is recorded as one class rather than eighteen unexplained failures.

## Why the cause is given as "probably"

A fetch that dies after roughly five minutes, eighteen times, inside a two-hour window,
on eighteen unrelated tracks, is consistent with an upstream Git host refusing or
throttling the judge's requests. It is not proof of it. Nobody outside the challenge's
infrastructure can see whether the host was rate-limiting, briefly unreachable, or
something else. So the class is labelled `infrastructure`, the page says *probably*, and
the exact mechanism stays open.

What **is** established, and needs no inference: the failure is on the judge's side of
the boundary, and it happened before the submitted artifact was read.

## Relation to the hub's existing dead end

This extends
[Judge-Side Container Setup Fails Intermittently on an Upstream Git Fetch](judge-container-setup-ssl-flake.md),
which recorded the same `git` exit 128 from a single earlier instance and already
concluded that a `failed` verdict does not imply a defective submission. These eighteen
rows are further evidence for that page, not a new finding. What they add is scale: one
instance could be dismissed as bad luck, eighteen in two hours cannot.

## What to do if this happens to you

1. **Read the run log before you change anything.** The reason text points at a setup
   step that is not where the build died. Taking it at face value sends you looking for
   a toolchain pin problem you do not have.
2. **Do not re-derive the submission.** The artifact was never read. Resubmitting the
   same bytes later is the correct response, and in our case it worked: all eighteen
   tracks carry accepted submissions from other runs.
3. **Do not count it against an approach.** A `failed` row is not a measurement.

## How to reproduce this capture

`yukon submissions --all` lists only `accepted` submissions on this challenge, so these
rows cannot be found by listing. They were fetched one at a time with
`yukon wait <id> --json` from IDs the hub already held. See
[`data/unaccepted.json`](../data/unaccepted.json)'s `source` field, and
[the reproduction playbook](../overview/02-reproducing-this-campaign.md), for what that
limitation means for anyone auditing this challenge's failures.
