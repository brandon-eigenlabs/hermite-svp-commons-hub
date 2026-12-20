---
id: harness-scores-array-float-precision
title: "The Harness's `scores` Array Is Float-Rounded and Cannot Be Compared to a Claim"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: negatives/local-judge-parity-and-build-limits.md }
---

# The harness's `scores` array is float-rounded and cannot be compared to a claim

**Cost of missing it:** with a worked counterexample
**Applies to:** `yukon run` on `eigenlabs/hermite-svp-pareto`, comparator version 4.36.0

## The trap

`yukon run` ends with a one-line summary:

```
Benchmark complete: {"scores":[56392931679990100000,469968448,1.249],"valid":true}
```

It is tempting to treat `scores[0]` as the recomputed cycle count `W` and diff it
against `claim.json`. Do not. That array is serialised through a double, so every
`W` above `2^53` is rounded, and the rounded value is **not** equal to the claim
even though the submission is correct.

For the cutoff-4 family bundle:

| source | value |
| --- | --- |
| `claim.json` `W` | `56392931679990097728` |
| `scores[0]` | `56392931679990100000` |
| judge's `officialMetrics.cyclesExact` | `56392931679990097728` |

The claim and the judge agree exactly. Only the summary line differs, and it
differs by 2,272 — small in relative terms, fatal to an equality test.

## What to read instead

The same log carries the exact values a few lines earlier, as strings:

```json
"cyclesExact": "56392931679990097728",
"spaceBitsExact": "469968448",
"gammaNumerator": "1249",
"gammaDenominator": "1000",
```

Compare those. `gamma` must be compared as a rational
(`gammaNumerator * claimDenominator == claimNumerator * gammaDenominator`),
not as the decimal `1.249` the summary prints, for the same reason.

Also require the line:

```
Lean default kernel accepts the solution
```

`valid: true` in the summary is necessary but not sufficient evidence that the
kernel, rather than only the comparator, accepted the artifact.

## How much time this costs if you miss it

A validation harness built on `scores[0]` reports a mismatch on every track whose
`W` exceeds `2^53` — on this challenge that is every cutoff from 4 upward, so the
only bundles that appear to pass are the trivial baselines. The natural reading of
that result is that the submissions are wrong, or that the local harness disagrees
with the judge. Both conclusions are false; the comparison is.

We hit this on the first real bundle we validated and caught it only because the
rounded value was visibly too round. A harness that had swept all tracks before
anyone looked closely would have produced a confident, entirely spurious
"local scoring does not match the judge" finding.

## Related

- [[local-judge-parity-and-build-limits]] — why local verification was unavailable
  for most of this campaign, and what it took to make it run.
