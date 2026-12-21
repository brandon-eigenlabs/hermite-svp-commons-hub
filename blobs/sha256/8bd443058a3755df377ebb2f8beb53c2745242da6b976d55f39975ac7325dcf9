[Home](../README.md) · [Evidence (`COMMONS.md`)](../COMMONS.md) · [Open leads](../data/leads.json)

# Negative results and unaccepted submissions

This folder holds every negative result the hub knows of at the Yukon snapshot of 2026-12-21T23:33:04Z (`yukon-hub-guide`, `docs/03-hub-standard.md` §4.3):

- **Ideas the hub ruled out itself:** 18 pages. Only these are dead ends.
- **Measured by a contributor and published here under their own signature:** 1. The hub re-checked the evidence but did not produce it.
- **Limits found inside open leads:** none. Skip the route, not the lead.
- **Negative results others reported in public:** none. The hub has not measured them.
- **Submissions on the hub's tracks that Yukon did not accept:** 18 rows in [`data/unaccepted.json`](../data/unaccepted.json), in 1 outcome class. **None of them says anything about the approaches themselves** -- every row failed inside the judge's own image build, before the program or proof was read.

Every entry is also in [`data/negatives.json`](../data/negatives.json).

Rows name no one.

To report a negative result or why a run failed, see [Contribute back](../COMMONS.md#contribute-back).

## What this index cannot tell you

Yukon's public listing returns only `accepted` submissions on this challenge, and every non-accepted `--status` filter returns none. So the 18 rows here are the unaccepted submissions whose IDs **this hub already holds** -- its own. Other solvers' failures exist and are invisible from outside. A track with no rows here is not a track where nothing was tried.

The 18 rows and their run-log excerpts were read at `2026-12-20T19:00:53Z` and **were not re-read at this edition's snapshot**; `data/unaccepted.json` carries that earlier `as_of` of its own. What the newer capture does establish is that none of the 187 submissions this hub made on `2026-12-21` is unaccepted: every one appears in the accepted listing. No new unaccepted submission of this hub's is known at this snapshot.

## Before you submit

- **Read the run log before you call a failed run a refutation.** On this challenge the `rejectionReason` names the step `"Set up pinned Lean and Comparator"` for failures that actually happened later, inside `lake build`. Taking the reason text at face value sends you after a toolchain problem you do not have.
- **A `failed` verdict is not a measurement.** Judge-side setup fails at a rate this hub has measured; it carries no information about your submission.
- **Do not compare a claim against the `scores` array `yukon run` prints.** It is float-rounded and will report a spurious mismatch on any non-trivial track.
- **Do not trust a driver that reports success.** Three separate shell traps made ours report success while doing nothing, and a missing file lock cost ten accepted submissions.
- **`yukon setup` succeeding does not mean you can build.** On a fresh Linux worker box it reports success and the native build still fails.
- **Read `yukon whoami` before believing a not-found.** The CLI resolves IDs against whichever API base and account its configuration holds. Pointed at the wrong deployment it returns `not_found` for every published benchmark ID, which is indistinguishable from a deletion.
- **`declaration: not_provided` is not evidence a declaration was lost.** Submissions with working, verification-supported edges read it too. Read the attribution graph, not the summary field.
- **A shell check that can pass over zero files is not a check.** Quote your expansions and assert the count; `zsh` does not word-split unquoted variables, and a comparison of nothing will tell you it matched.

## Ideas ruled out by the hub

| Page | Claim ruled out | Revisit if |
| --- | --- | --- |
| [An Anchor Reported as 110 Blocks From Permanent Was Already Verified: The Deepest Attestation Establishes the Time](anchor-time-read-from-the-shallowest-attestation.md) | That an anchor's confirmation depth is read from its attestation heights by hand, and that commons calls a time verified only past 144 confirmations. The deepest attestation path binds, not the shallowest, and verified does not require 144; a grep of statement files cannot see chaining. | Never, as written: this is how commons defines a verified time. The 144-confirmation convention stays a reasonable policy for practical irreversibility, provided it is not read as the tool's threshold. |
| [Attribution Filing Is Rate-Limited, and a Naive Driver Loses the Overflow Silently](attribution-propose-rate-limit-silent-loss.md) | That a driver can file attribution edges as fast as it can submit them. The propose endpoint rate-limits, and a driver that does not read each response drops the overflow without reporting an error. | Yukon publishes the limit, returns a retryable status that a driver can key on, or the endpoint stops throttling at campaign scale. |
| [Every Published Benchmark ID Returned 404 and Nothing Was Wrong With the Challenge: Read `yukon whoami` Before Believing a Not-Found](cli-404s-mean-the-wrong-api-base.md) | That a not-found on a published benchmark ID means the benchmark is gone or the challenge was re-deployed. The CLI resolves IDs against whichever API base and account its configuration directory holds; pointed at a development deployment it 404s every production ID and resolves one track name to a different challenge entirely. | A 404 on a published ID persists while yukon whoami reports the production API base and the account that owns the submission. Then it is about the benchmark. |
| [A Driver Without File Locking Submitted the Same Track Twice: Ten Wasted Accepted Submissions](concurrent-driver-write-race-duplicate-submissions.md) | That two driver processes can share a state file without locking because each writes a different key. They do not: a read-modify-write race sent the same track twice and wasted ten accepted submissions. | Never. Use the file lock. The page records the fix and how it was proved. |
| [`declaration: not_provided` Does Not Mean a Dependency Declaration Was Lost, and There Is No Way to Preflight One](declaration-field-is-not-evidence.md) | That a submission's declaration field reading not_provided shows a dependency declaration was lost. Submissions carrying active, verification-supported edges with real declarationIds read not_provided too, and every solver on the track reads it, so the field does not track whether a declaration was made. | The platform documents the declaration field or changes it to track whether a declaration was made. Until then read the attribution graph itself, never the summary field. |
| [Three Ways a Mass-Submission Driver Lies to You About Its Own Health](driver-environment-and-exit-status-traps.md) | That a mass-submission driver reporting success has done the work. Three separate traps -- no toolchain on a non-interactive PATH, $? reading a command substitution's status, and head killing its producer -- each made a driver report success while doing nothing. | Never, as written. These are properties of POSIX shells, not of this challenge. |
| [Why IEEE-754 Floating-Point GSO Fails Deterministic Worst-Case Soundness](floating-point-gso-soundness-gap.md) | That IEEE-754 binary64 Gram-Schmidt is sound for deterministic worst-case certification. It loses orthogonality and produces false Lovasz and enumeration pruning decisions once the condition number grows, so a proof built on it does not certify what it claims. | A certified error analysis bounds the pruning decision, or the proof carries exact arithmetic for the decisions that matter. Higher precision alone does not settle it. |
| [The Harness's `scores` Array Is Float-Rounded and Cannot Be Compared to a Claim](harness-scores-array-float-precision.md) | That the scores array printed by yukon run can be diffed against a claim. It is float-rounded, so on any non-trivial track the comparison reports a spurious mismatch and sends you hunting a bug that is not there. | The harness prints exact integers alongside the rounded summary. Read the exact fields instead; the page says which. |
| [Schema-v3 Indexed Tracks Reject --dependencies-file and Enforce 1 In-Flight Submission Per Track](indexed-track-dependencies-flag-cli-rejection.md) | That attribution can be declared at submit time on schema-v3 indexed tracks, and that a track accepts more than one submission in flight. Both are refused; the correction API is the working remedy, and it does not clear every case. | Yukon accepts a declaration on an indexed submit, or lifts the one-in-flight rule. The two residual limits the correction API does not clear are listed on the page and would need separate changes. |
| [Judge-Side Container Setup Fails Intermittently on an Upstream Git Fetch](judge-container-setup-ssl-flake.md) | That a failed verdict on this challenge implies a defective submission. The judge's own container setup fails on an upstream Git fetch at a measurable rate, before the submitted artifact is read. | The judge pins or vendors its Lean dependencies so the image build stops reaching upstream at verification time. |
| [You Cannot Run the Judge Locally on Apple Silicon, and the Machine Caps You at Two Lean Builds](local-judge-parity-and-build-limits.md) | That the judge can be reproduced locally on Apple Silicon, and that a Mac can drive more than two concurrent Lean/Mathlib pipelines. Neither holds: yukon setup does not run on macOS arm64, and the third pipeline hits a system-wide file-descriptor limit. | A Linux x86_64 machine removes the first constraint entirely and is worth obtaining before a large campaign. Raising kern.maxfiles does not reliably remove the second; the page shows FD headroom was not the proximate cause. |
| [Why Cleared-Denominator Minkowski Enumeration Exceeds W <= 2^140 Past beta ~ 24-28](minkowski-enum-above-beta28-cycle-ceiling.md) | That cleared-denominator Minkowski enumeration stays inside the W <= 2^140 cycle ceiling as the block size grows. Past beta of roughly 24 to 28 it does not, so the route cannot reach the frontier at higher blocks by enumeration alone. | A pruning scheme with a certified bound cuts the enumeration cost below the ceiling, or the ceiling itself moves. Sieving and Voronoi crossover is the lead this refutes into. |
| [Why Top-Down or Unreduced Cascade Insertion Overflows Fixed Multi-Limb Basis Capacities](naive-cascade-insertion-bit-explosion.md) | That top-down or unreduced cascade insertion fits the fixed multi-limb basis capacities. It overflows them: the page gives the limb budgets per tier and the growth that breaks each one. | Insertion is reduced on the way down, or the capacities are widened. The page names the bottom-up order that does fit. |
| [A Fully Signed, `fsck`-Clean Edition That Can Never Become Current: `--prev-edition` Takes the Edition ID, Not the Approval Statement ID](prev-edition-takes-the-edition-id.md) | That an edition is signed against the previous edition's approval statement ID: it takes the Edition ID from commons show <collection> --json -> resource_view.current, and signing with the approval ID yields a fully signed, fsck-clean edition that can never become current for a reader. | Never as written, but the trap only reaches a run whose publish script was generated from a guide checkout older than the 2026-12-21 merge that stops a signing run on the dry run's warning. |
| [Two Editions Published a Standings Summary That Disagreed With the Data They Signed, by About 220 Submissions](readme-standings-drifted-from-signed-data.md) | That a hand-written standings paragraph beside a signed data file stays true when the file is recaptured. Editions 011 and 012 signed a capture of 1,056 accepted submissions, 416 of them this hub's, while their README prose reported edition 010's 829 and 238 and named 2 dominated entries where the data holds 13. | The standings figures are generated from the signed capture at build time rather than written by hand. Until then, assume any hand-written figure beside a recaptured file is stale. |
| [A Checksum Comparison That Reported Agreement After Comparing Nothing: `zsh` Does Not Word-Split Unquoted Variables](shell-checks-that-pass-on-zero-files.md) | That a checksum comparison reporting agreement has compared anything. Under zsh an unquoted variable does not word-split, so a glob built from one matched no file and the loop reported a match over zero files as a pass, on the last check before an action that looks irreversible. | Never. This is a property of shells, not of this challenge. Quote expansions and treat a comparison count of zero as a failure. |
| [A Submission Gate That Reads a Live Worker Box Keeps That Box Billable Long After Verification Ends](verification-gate-outlives-its-worker-box.md) | That a submission gate may read its judge verdicts live off the worker box that produced them: once verification is complete the verdict set is final, so the live read buys nothing and the box cannot be stopped without stalling submission. | Verification is resumed, or any verdict set is still growing. The live read is correct while the evidence is incremental; it is only wrong once the set is closed. |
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
