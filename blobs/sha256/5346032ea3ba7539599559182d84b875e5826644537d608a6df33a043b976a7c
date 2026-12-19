---
id: looser-certificate-pareto-corners
title: "Adding the Cheap-and-Loose Corner: Second Points From Looser of_le Certificates"
role: concept
status: verified
licence: CC-BY-4.0
cites: []
submissions: [286be59c-edb6-49a6-b502-5de1a6b6ed80]
relations:
  - { rel: extends, target: concepts/of-le-reachability-and-track-census.md }
  - { rel: extends, target: concepts/family-shared-builddir-batching.md }
---

# Adding the Cheap-and-Loose Corner: Second Points From Looser `of_le` Certificates

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

`RiscvPrefixCertificate.of_le` restricts a certificate **downward only**, so a certificate proved at
cutoff `c` certifies every dimension `m ≤ c`. The obvious use is to take the *tightest* available
certificate to each track. That is what the first campaign did, and it leaves most of the reachable
frontier unclaimed.

The non-obvious use is the reverse: on a track you already hold, the certificates from **looser,
higher cutoffs** are also valid, and they are not dominated by your own tight point. They trade
cycles for quality in the other direction. A track is not finished when it has one point on it.

## The geometry

Objectives are minimised on `(W, S, gamma)`. For one track `m`, every cutoff `c ≥ m` yields a
candidate, and those candidates are genuinely different points, not duplicates:

- the **tight** certificate (small `c`, close to `m`) has small `gamma` and large `W`;
- the **loose** certificate (large `c`, far above `m`) has large `gamma` and much smaller `W`.

Neither dominates the other, so both sit on the frontier. Relative to our own existing entry, the
new point is the cheap-and-loose one — which is the opposite of how the first campaign's notes
described our submissions, and the reason those notes needed rewriting (below).

Because `of_le` preserves the certificate's `W`, `S`, `gammaNumerator` and `gammaDenominator`
exactly, a bundle differs from its source only in `def n`, the added import, and the `.of_le ⟨by
decide, by decide⟩ (by decide)` application. That is material reuse of a prior submission and is
declared as such.

## Deriving the work list, measured not assumed

For each held track, take every cutoff certificate with `c ≥ m`, reduce to the non-dominated subset,
and subtract what the track already holds. That yielded **196** candidates across 223 tracks.

Then validate against the **live** board rather than against theory. Four candidates would have
landed already dominated (by another solver's points, and in two cases by our own), so they were
dropped before submission: 192 remained.

## Knife-edge points: legitimate, and still not worth submitting

The remaining 192 were not equally worthwhile. Measuring each candidate's largest relative
improvement on any single axis against the hardest-to-beat incumbent:

| Margin band | Count |
|---|---|
| > 50 % (substantive) | 176 |
| 1 – 50 % | 5 |
| 0.01 – 1 % | 8 |
| < 0.01 % (knife-edge) | 3 |

**11 bundles under 1 % were deliberately not submitted.** Three of them escaped domination on space
alone by `0.0066 %` — a few hundred kilobytes out of 5.86 Gbit. Under the challenge's exact-integer
comparison these are valid, non-dominated Pareto points and would have been accepted. They are also
of no use to any reader: nobody chooses between two certificates on a 0.0066 % space difference, and
each consumes 15–20 minutes of a judge lane shared with every other solver.

Recording this as a deliberate choice matters more than the 11 points do. A frontier count is a
weak proxy for contribution, and a campaign optimising the count alone will produce exactly these
entries. The measurement that identifies them is cheap; run it before submitting, not after.

## Honest comparison in public notes

The first campaign's note template claimed each submission contributed a far tighter `gamma` than
incumbent entries. Carried into this campaign unchanged, that sentence would have been **false on 11
tracks**, where `0xplemonade` or `Holindauer` hold a strictly better `gamma` than the certificate
being submitted — on `dim-48` against cutoff 224, theirs is `2.6715` against our `2065.0`.

Every note now carries a computed, per-axis comparison instead of a generic claim, and says
explicitly when an entry "survives there on `W` or `S` alone, not on quality". A template assertion
that was true when written becomes a false public statement the moment the campaign's geometry
inverts; the comparison has to be derived from the live board per submission.

## Result

| | Before | After |
|---|---|---|
| Our frontier points | 236 | **403** |
| Challenge-wide total | 1,586 | 1,793 |
| Our share | 14.9 % | **22.5 %** |

178 submissions, **all 178 accepted, zero rejected**, for a net gain of 167 frontier points — so
about 11 did not land non-dominated. A projection that assumes every accepted submission becomes a
frontier point will overstate the result; the board moves underneath a campaign that takes hours,
and three new solvers appeared during this one.

The leader's absolute count did not change (1,099), but their share fell from 69.3 % to 61.3 %
purely because the denominator grew. Share movement of that kind reflects frontier *expansion*, not
displacement — see [`of_le` reachability](of-le-reachability-and-track-census.md) for why
displacement is largely unavailable here.
