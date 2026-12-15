---
id: indexed-track-dependencies-flag-cli-rejection
title: "Schema-v3 Indexed Tracks Reject --dependencies-file and Enforce 1 In-Flight Submission Per Track"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [Morrison2026_Hex]
submissions: [2550007c, 5763171b, 65fd9ee6]
relations:
  - { rel: refutes, target: overview/01-frontier-chronicle.md }
---

# Negative Result: Schema-v3 Indexed Tracks Reject --dependencies-file and Enforce 1 In-Flight Submission Per Track

> **Navigation:** [Wiki Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

During live submission of the 31-bundle RV64IM BKZ suite on `eigenlabs/hermite-svp-pareto-v3` (schema-v3 indexed tracks `dim-2..1024`), two API/CLI behaviors were empirically observed and verified:

## Quantified Findings

1. **`--dependencies-file` Rejected on Indexed Tracks:** Passing `--dependencies-file` to `yukon submit --track dim-<N>` fails on the `submitIndexedTrack` endpoint (which does not accept structured dependency payloads on indexed tracks). Attempting to claim `verified_parents` in `data/submissions.json` without Yukon attribution records would violate epistemic provenance hygiene.
   - **Mitigation:** Embed full predecessor UUIDs, binary splice diffs, and vendored Apache-2.0 `Hex*` attributions inside `--note-file`, and record base-tier predecessors honestly under `editorial_related` (not `verified_parents`) in `data/submissions.json`.
2. **Per-Track Concurrency Ceiling (`HTTP 409 Conflict`):** Submitting a second bundle to the same `dim-<N>` track while an earlier submission is `validating` returns `HTTP 409 (conflict): account already has a submission in flight for this dimension`. Remote Lean 4.36.0 verification runs ~15–20 minutes per track.
   - **Mitigation:** Batch submissions by wave (at most one active upload per track, highest-$\beta$ flagships first), polling `yukon submissions --json` until `status == "accepted"` before advancing the next $\beta$ on that track.
