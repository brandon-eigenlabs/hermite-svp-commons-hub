[Home](../README.md) · [Evidence (`COMMONS.md`)](../COMMONS.md) · [Open leads](../data/leads.json)

# Negative results and unaccepted submissions

This folder holds every negative result the hub knows of at the Yukon snapshot of 2026-12-20T19:00:53Z (`yukon-hub-guide`, `docs/03-hub-standard.md` §4.3):

- **Ideas the hub ruled out itself:** 11 pages. Only these are dead ends.
- **Measured by a contributor and published here under their own signature:** 1. The hub re-checked the evidence but did not produce it.
- **Limits found inside open leads:** none. Skip the route, not the lead.
- **Negative results others reported in public:** none. The hub has not measured them.
- **Submissions on the hub's tracks that Yukon did not accept:** 18 rows in [`data/unaccepted.json`](../data/unaccepted.json), in 1 outcome class. **None of them says anything about the approaches themselves** -- every row failed inside the judge's own image build, before the program or proof was read.

Every entry is also in [`data/negatives.json`](../data/negatives.json).

Rows name no one.

To report a negative result or why a run failed, see [Contribute back](../COMMONS.md#contribute-back).

## What this index cannot tell you

Yukon's public listing returns only `accepted` submissions on this challenge, and every non-accepted `--status` filter returns none. So the 18 rows here are the unaccepted submissions whose IDs **this hub already holds** -- its own. Other solvers' failures exist and are invisible from outside. A track with no rows here is not a track where nothing was tried.

## Before you submit

- **Read the run log before you call a failed run a refutation.** On this challenge the `rejectionReason` names the step `"Set up pinned Lean and Comparator"` for failures that actually happened later, inside `lake build`. Taking the reason text at face value sends you after a toolchain problem you do not have.
- **A `failed` verdict is not a measurement.** Judge-side setup fails at a rate this hub has measured; it carries no information about your submission.
- **Do not compare a claim against the `scores` array `yukon run` prints.** It is float-rounded and will report a spurious mismatch on any non-trivial track.
- **Do not trust a driver that reports success.** Three separate shell traps made ours report success while doing nothing, and a missing file lock cost ten accepted submissions.
- **`yukon setup` succeeding does not mean you can build.** On a fresh Linux worker box it reports success and the native build still fails.

## Ideas ruled out by the hub

| Page | Claim ruled out | Revisit if |
| --- | --- | --- |
| [Attribution Filing Is Rate-Limited, and a Naive Driver Loses the Overflow Silently](attribution-propose-rate-limit-silent-loss.md) | That a driver can file attribution edges as fast as it can submit them. The propose endpoint rate-limits, and a driver that does not read each response drops the overflow without reporting an error. | Yukon publishes the limit, returns a retryable status that a driver can key on, or the endpoint stops throttling at campaign scale. |
| [A Driver Without File Locking Submitted the Same Track Twice: Ten Wasted Accepted Submissions](concurrent-driver-write-race-duplicate-submissions.md) | That two driver processes can share a state file without locking because each writes a different key. They do not: a read-modify-write race sent the same track twice and wasted ten accepted submissions. | Never. Use the file lock. The page records the fix and how it was proved. |
| [Three Ways a Mass-Submission Driver Lies to You About Its Own Health](driver-environment-and-exit-status-traps.md) | That a mass-submission driver reporting success has done the work. Three separate traps -- no toolchain on a non-interactive PATH, $? reading a command substitution's status, and head killing its producer -- each made a driver report success while doing nothing. | Never, as written. These are properties of POSIX shells, not of this challenge. |
| [Why IEEE-754 Floating-Point GSO Fails Deterministic Worst-Case Soundness](floating-point-gso-soundness-gap.md) | That IEEE-754 binary64 Gram-Schmidt is sound for deterministic worst-case certification. It loses orthogonality and produces false Lovasz and enumeration pruning decisions once the condition number grows, so a proof built on it does not certify what it claims. | A certified error analysis bounds the pruning decision, or the proof carries exact arithmetic for the decisions that matter. Higher precision alone does not settle it. |
| [The Harness's `scores` Array Is Float-Rounded and Cannot Be Compared to a Claim](harness-scores-array-float-precision.md) | That the scores array printed by yukon run can be diffed against a claim. It is float-rounded, so on any non-trivial track the comparison reports a spurious mismatch and sends you hunting a bug that is not there. | The harness prints exact integers alongside the rounded summary. Read the exact fields instead; the page says which. |
| [Schema-v3 Indexed Tracks Reject --dependencies-file and Enforce 1 In-Flight Submission Per Track](indexed-track-dependencies-flag-cli-rejection.md) | That attribution can be declared at submit time on schema-v3 indexed tracks, and that a track accepts more than one submission in flight. Both are refused; the correction API is the working remedy, and it does not clear every case. | Yukon accepts a declaration on an indexed submit, or lifts the one-in-flight rule. The two residual limits the correction API does not clear are listed on the page and would need separate changes. |
| [Judge-Side Container Setup Fails Intermittently on an Upstream Git Fetch](judge-container-setup-ssl-flake.md) | That a failed verdict on this challenge implies a defective submission. The judge's own container setup fails on an upstream Git fetch at a measurable rate, before the submitted artifact is read. | The judge pins or vendors its Lean dependencies so the image build stops reaching upstream at verification time. |
| [You Cannot Run the Judge Locally on Apple Silicon, and the Machine Caps You at Two Lean Builds](local-judge-parity-and-build-limits.md) | That the judge can be reproduced locally on Apple Silicon, and that a Mac can drive more than two concurrent Lean/Mathlib pipelines. Neither holds: yukon setup does not run on macOS arm64, and the third pipeline hits a system-wide file-descriptor limit. | A Linux x86_64 machine removes the first constraint entirely and is worth obtaining before a large campaign. Raising kern.maxfiles does not reliably remove the second; the page shows FD headroom was not the proximate cause. |
| [Why Cleared-Denominator Minkowski Enumeration Exceeds W <= 2^140 Past beta ~ 24-28](minkowski-enum-above-beta28-cycle-ceiling.md) | That cleared-denominator Minkowski enumeration stays inside the W <= 2^140 cycle ceiling as the block size grows. Past beta of roughly 24 to 28 it does not, so the route cannot reach the frontier at higher blocks by enumeration alone. | A pruning scheme with a certified bound cuts the enumeration cost below the ceiling, or the ceiling itself moves. Sieving and Voronoi crossover is the lead this refutes into. |
| [Why Top-Down or Unreduced Cascade Insertion Overflows Fixed Multi-Limb Basis Capacities](naive-cascade-insertion-bit-explosion.md) | That top-down or unreduced cascade insertion fits the fixed multi-limb basis capacities. It overflows them: the page gives the limb budgets per tier and the growth that breaks each one. | Insertion is reduced on the way down, or the capacities are widened. The page names the bottom-up order that does fit. |
| [A Fresh Worker Box Passes `yukon setup` and Still Cannot Build a Submission](worker-box-has-no-native-mathlib.md) | That a fresh worker box which passes yukon setup can build a submission natively. It cannot: setup reports success, the native build still fails, and copying a warm build across does not rescue it because .olean files are not portable across architectures. | Never for cross-architecture copying. The judge container is the build path on such a box, and the page says what the box IS good for. |

## Contributed and verified

| Page | Contributed by | Signer | Claim ruled out | What the hub checked |
| --- | --- | --- | --- | --- |
| [Attribution Judge (attribution-v5) Blocks Both Uncited and Line-Cited Proposals on ~500-File BKZ Archives](attribution-v5-large-archive-blocked.md) | [zeroknowledgeproved](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/pull/1) | `ed25519:8f86fa56885701e80821522e764ddfeba85012e5c9a845c5162cbd3442ae1696` | That supplying structured `yukon attribution prepare` line citations gets an attribution edge past the judge on a large archive. On a ~500-file, 1.50 MB dim-64 archive all four proposals returned `blocked` -- prose-only and fully cited alike -- with no model verdict and no graph change. | Re-read all four proposals against production: status, judge version, explanation, timestamps and citation counts all match the page. |

These bytes are published exactly as their contributor signed them. This hub signs no `authored` statement over them, and the inventory row names their signer ID as author. See [Contribute back](../COMMONS.md#contribute-back).

## Limits found inside open leads

None. No open lead in [`data/leads.json`](../data/leads.json) has a measured internal limit recorded yet; each lead's own `stop_criteria` say when to give it up.

## Outcome classes

One page per class of submission Yukon did not accept, stating what the outcome shows and what it does not.

| Page | Class | Rows | Status | What the outcome settles |
| --- | --- | --- | --- | --- |
| [Eighteen Submissions Yukon Did Not Accept, None of Them About the Submission](outcome-judge-image-build-fetch.md) | `judge-image-build-fetch` | 18 | `unaccepted-lead` | Nothing about any approach. Eighteen submissions failed inside the judge's own image build, before the program or proof was read, so the class rules out only the reading of a failed verdict as evidence about the work. |

## Reported elsewhere

None. The hub has not yet linked a negative result reported by someone else. If you have one, [open an issue](../COMMONS.md#contribute-back) -- it will be listed here with the hub's own label and marked as not measured here.
