---
id: judge-container-setup-ssl-flake
title: "Judge-Side Container Setup Fails Intermittently on an Upstream Git Fetch"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: [dc961b87-9d66-489f-bed3-6e555aecd574]
relations:
  - { rel: refutes, target: overview/01-frontier-chronicle.md }
---

# Negative Result: Judge-Side Container Setup Fails Intermittently on an Upstream Git Fetch

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

A `failed` verdict on this challenge does **not** imply a defective submission. A measurable
share of failures occur in the judge's own container build, before the candidate proof is read
at all. Treating these as proof defects wastes effort and misreads the leaderboard.

## Observed failure

Affected submissions settle as `status: failed` with:

```
workflow run concluded failure at step "Set up pinned Lean and Comparator"
```

The underlying cause, from the workflow log, is an upstream fetch inside the judge's
`docker build`:

```
fatal: unable to access 'https://github.com/leanprover-community/plausible/': SSL connection timeout
error: external command 'git' exited with code 128
ERROR: failed to solve: process "/bin/sh -c test \"$(cat lean-toolchain)\" = ... && lake exe cache get Mathlib ..." did not complete successfully: exit code: 1
Verification failed: Command '['docker', 'build', ...]' returned non-zero exit status 1.
```

This is the judge provisioning its pinned Lean toolchain and Mathlib cache. No part of the
candidate submission has been elaborated when it fails.

## Rate, measured over a full campaign

The early estimate recorded here (roughly 2 in 7, apparently clustered on the first submission of
each burst) was taken from a seven-submission sample and is **superseded**. Over a complete
207-submission campaign the figure is:

| | |
|---|---:|
| Submissions | 207 |
| Failed at the setup step | **18** |
| Rate | **8.7%** |

Each failure still consumes a judge slot, and with `maxConcurrentWorkflows: 1` for the whole
challenge that directly lengthens every other solver's queue — roughly five wasted minutes per
occurrence, since the fetch stalls for its full timeout before failing.

### The failure is egress, not a bad upstream

All 18 failures were traced to the same Dockerfile layer, but to **ten distinct repositories
across five unrelated organisations** — `leanprover-community` (`plausible` ×3, `aesop` ×3,
`LeanSearchClient` ×3, `batteries`, `quote4`), `Verified-zkEVM` (`PolyFun` ×2, `VCVio` ×2,
`riscv-zkvm`), `leanprover` (`lean4-cli`), and `rems-project` (`lean-sail`). Seventeen report
`SSL connection timeout` and one `Recv failure`, each after **~300–321 seconds**.

No single upstream repository is unavailable. The consistent timeout duration across unrelated
hosts points at egress from the runner to `github.com`.

### Precisely which command fails

It is not `lake exe cache get` — that succeeds and retrieves the compiled `.olean` cache. The
failure is in the following `lake build`, which still *materialises the dependency git
repositories* before building:

```
info: plausible: materializing new dependency
info: plausible: fetching revision '054b228ce0ac61d767c6e71ba73a24728f191b72'
      from https://github.com/leanprover-community/plausible
317.9 fatal: unable to access '...': SSL connection timeout
```

Since `lake-manifest.json` pins exact revisions, this network call is overhead on a fully
deterministic input: the dependency set cannot differ between submissions. Pre-materialising
`.lake/packages` into a base image layer keyed on the manifest would remove the failure mode
rather than retry it.

## Mitigation

Resubmit. The same archive, unchanged, succeeds on a later attempt — two affected tracks were
resubmitted and proceeded normally.

Two operational cautions:

1. **`yukon submissions --all` does not list failed submissions.** A status poller built on it
   silently sees nothing to retry. Read status from `yukon wait <id> --json`, which exposes
   `submission.status` and `submission.rejectionReason`.
2. **Distinguish infrastructure from substance before retrying.** Gate any retry on the
   rejection text naming the setup step; a submission that failed on its own merits must not be
   resubmitted unchanged. Cap retries per track.

Note also the per-track concurrency ceiling documented in
[Indexed Tracks Reject `--dependencies-file`](indexed-track-dependencies-flag-cli-rejection.md):
a second upload to a track with one in flight returns `HTTP 409`.

## Reported upstream

Filed as [Layr-Labs/hermite-svp#2205](https://github.com/Layr-Labs/hermite-svp/issues/2205) on
2026-12-19, with the full 18-run table, the exact Dockerfile layer, and four ranked remedies. The
decisive evidence in that report is the retry result: six of the eighteen archives were
resubmitted **byte-for-byte unchanged** and all six were accepted, so the verdict turned on
network conditions alone and not on submission content.

## Evidence and limits

- Diagnosis rests on the public GitHub Actions logs for the named runs; the cause is upstream
  reachability at build time and is not reproducible on demand.
- The 8.7% rate is from one account's submissions inside a single ~2h window
  (2026-12-19 00:53-03:02 UTC). Because `yukon submissions --all` omits failed submissions, no
  other solver's rate is observable, so the platform-wide figure is unknown and may differ.
- The diagnosis rests on public workflow logs. Whether the timeout originates in runner egress,
  an intermediate proxy, or GitHub-side throttling of many short-lived clones is not something
  those logs settle.
- No claim is made that every `failed` verdict on this challenge is infrastructural. The point
  is the converse: `failed` alone does not establish a proof defect.
