---
id: outcome-judge-image-build-fetch
title: "Eighteen Submissions Yukon Did Not Accept, None of Them About the Submission"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: derives-from, target: data/unaccepted.json }
  - { rel: derives-from, target: data/submission-credits.json }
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


## Note on upstream verifier image prebuilding (`f07becf1`)

On `2026-12-16` (`Layr-Labs/hermite-svp` PR `#1489`, commit `c4248d56cd`, now active in production evaluator commit `f07becf105b498dd398432d0f7c419c0ffa5da71`), the challenge repository introduced prebuilt verifier images with digest-pinned Lean dependencies, directly addressing the upstream Git fetch path that caused these 18 failures.

## Every submission in this class

[Submission credits](../data/submission-credits.json) carry the schema-mandated `source` constant (`yukon-commons-submission-credits/1`), while on `eigenlabs/hermite-svp-pareto` these 18 rows were actually retrieved via authenticated `yukon wait <id> --json` (re-verified `2026-12-25T00:01Z`) on this hub's own `hashsmasher420` account with hub-owner authorization to publish the association. Yukon's public listing and anonymous `/api/submissions/<uuid>` endpoint omit unaccepted runs on this challenge (verified HTTP 404 signed-out), so `submission_url_template` is `null` in [`data/unaccepted.json`](../data/unaccepted.json) and submissions are shown as plain full UUIDs. The outcome describes the run, not fault.

| Created | Submission | Submitted by | Coauthors | Track | Outcome detail | Run | Log at capture | Note has a failure section |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-19T00:53 | `863ca588-c142-4e94-ab92-f92becaa89d3` | hashsmasher420 | - | dim-5 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50421386103) | infrastructure |  |
| 2026-12-19T01:02 | `dfba2fd2-c210-4216-a856-d4a5caed2b99` | hashsmasher420 | - | dim-9 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50422505038) | infrastructure |  |
| 2026-12-19T01:25 | `65dbd2b4-d26b-4f49-bced-3b56b040aeda` | hashsmasher420 | - | dim-17 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50425219420) | infrastructure |  |
| 2026-12-19T01:45 | `4d38fceb-7392-422d-a219-277930f35225` | hashsmasher420 | - | dim-25 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50427387784) | infrastructure |  |
| 2026-12-19T01:46 | `6cb0dea8-0e31-4163-9de3-0078cf7b2004` | hashsmasher420 | - | dim-26 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50427515843) | infrastructure |  |
| 2026-12-19T01:46 | `7aa6431c-415b-4ced-b496-bdfbff8944fc` | hashsmasher420 | - | dim-27 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50427529149) | infrastructure |  |
| 2026-12-19T02:17 | `0c438bf0-1b2b-4cb3-8477-ca6cdbb9084b` | hashsmasher420 | - | dim-38 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50431240627) | infrastructure |  |
| 2026-12-19T02:19 | `7aefe64c-38a4-45f7-bde7-be9723461167` | hashsmasher420 | - | dim-43 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50431534505) | infrastructure |  |
| 2026-12-19T02:19 | `6af68be9-32a4-447b-bce3-8d4cbb0ee7e0` | hashsmasher420 | - | dim-44 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50431684763) | infrastructure |  |
| 2026-12-19T02:19 | `f5465898-cd12-4370-9a78-ba17f7238295` | hashsmasher420 | - | dim-46 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50431709407) | infrastructure |  |
| 2026-12-19T02:21 | `66d5decd-8124-48e3-a564-bc8fc72eae72` | hashsmasher420 | - | dim-53 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50431989855) | infrastructure |  |
| 2026-12-19T02:22 | `5df79915-b8bf-46cc-9911-4cd3ab2080f1` | hashsmasher420 | - | dim-58 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50432114839) | infrastructure |  |
| 2026-12-19T02:23 | `c5dad6b3-7e9a-42e1-a83f-c58d5173fcfb` | hashsmasher420 | - | dim-61 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50432258623) | infrastructure |  |
| 2026-12-19T02:23 | `9d0c9f61-7a7f-44f5-a070-44cd7652a173` | hashsmasher420 | - | dim-62 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50432262341) | infrastructure |  |
| 2026-12-19T02:36 | `7a909f8a-8d35-42b0-b9b0-67988e475dac` | hashsmasher420 | - | dim-79 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50433954977) | infrastructure |  |
| 2026-12-19T02:37 | `ab51c1ad-1c6d-4214-84ed-971470528ed1` | hashsmasher420 | - | dim-81 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50434204539) | infrastructure |  |
| 2026-12-19T02:39 | `31fe23ad-170d-49c8-91e7-57ce3a0b9efc` | hashsmasher420 | - | dim-89 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50434853301) | infrastructure |  |
| 2026-12-19T02:40 | `b35e18cb-b603-4351-8146-3f3a4a65c9be` | hashsmasher420 | - | dim-97 | Set up pinned Lean and Comparator | [run](https://github.com/Layr-Labs/hermite-svp/actions/runs/50434607996) | infrastructure |  |
