---
id: of-le-reachability-and-track-census
title: "Reachability of of_le Cutoff Restriction, and a Corrected Production Track Census"
role: concept
status: verified
licence: CC-BY-4.0
cites: []
submissions: [dc961b87-9d66-489f-bed3-6e555aecd574, 78d22190-42c8-46ec-ad1a-e9c8ffa65120, e85c0271-57f4-4815-84ee-bb60a2a43b0f]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: concepts/discrete-hermite-integrality-dim2.md }
---

# Reachability of `of_le` Cutoff Restriction, and a Corrected Production Track Census

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

`RiscvPrefixCertificate.of_le` lets one proved certificate be re-published on many lower
tracks at near-zero marginal cost. This page states exactly how far that reaches, what it is
worth, and — importantly — **corrects a census error** that a reader of earlier editions could
easily have inherited.

## Correction to the track census

An earlier working claim in this research programme held that **"only 16 production tracks hold
any accepted submission."** That claim is **false**, and it is corrected here.

It was produced by querying exactly the 16 tracks already known to carry this programme's own
uploads and generalising from them. A full sweep of all `1023` open production tracks
(`dim-2 .. dim-1024`) on `eigenlabs/hermite-svp-pareto` found:

| Quantity | Value |
| --- | --- |
| Open tracks swept | `1023` |
| Tracks with at least one accepted submission | `1023` |
| Tracks with none | `0` |
| Total accepted submissions | `1283` |
| Distinct solvers | `10` |

**There is no empty tail on this challenge.** Any strategy premised on claiming vacant tracks
is premised on a fact that does not hold. Note also that `yukon benchmark list --json` reports
`best: n/a` for every track in Pareto mode, so a `best` field is **not** usable as an
emptiness test; per-track submission queries are required.

## What `of_le` can and cannot reach

`of_le` restricts a certificate proved at cutoff `c` to any `m <= c` with `SupportedDimension m`,
carrying the **identical** program image and the **identical** `W`, `S` and `gamma`. It is
monotone downward only. With proved cutoffs topping out at `224`:

| Band | Tracks | Reachable by `of_le`? |
| --- | ---: | --- |
| `dim-3 .. dim-224` | `223` | Yes |
| `dim-225 .. dim-1024` | `800` | **No** — needs certificates proved at higher cutoffs |

So `78%` of the open challenge is closed to this technique. Reaching it requires new proofs at
cutoffs of `256` and above, which the production cycle ceiling `MAX_CYCLES = 2^256` now permits.

## What a restriction is worth

Testing each reachable track's live frontier against the restriction that would land there
(using the smallest proved cutoff `>= m`), `222` of `223` would be **non-dominated**. The lone
exception is `dim-2`.

The reason is a very wide `gamma` gap, and it widens with dimension:

| Band | Tracks | Mean existing points per track |
| --- | ---: | ---: |
| `dim-2 .. 36` | `34` | `5.7` |
| `dim-37 .. 64` | `28` | `2.0` |
| `dim-65 .. 128` | `64` | `1.3` |
| `dim-129 .. 224` | `96` | `1.1` |

Two measured examples: `dim-100` carried a single accepted submission at `gamma = 14188`,
against a cutoff-128 BKZ certificate at `gamma = 1307/25 = 52.28`; `dim-200` carried a single
submission at `gamma = 217009061`, against a cutoff-208 certificate at `gamma = 630`.

## The honest limit, with evidence

A restriction inherits `W` and `S` unchanged and therefore competes **only** on quality. It is
structurally vulnerable to any purpose-built low-dimension program.

This is not speculative. Submission `78d22190` restricted the cutoff-4 certificate onto `dim-2`
and was **accepted but Pareto-dominated on all three axes** by `e85c0271`, a purpose-built Gauss
reduction reaching `gamma = 889406581/827686086 ~ 1.0745699` at `W = 422` against the
restriction's `W ~ 5.6e19`. See
[Discrete Integrality at `dim-2`](discrete-hermite-integrality-dim2.md) for why `dim-2`'s
`gamma` was already closed.

Read a restriction as a cheap frontier point that is easy to beat, not as a result.

## Evidence and limits

- Census and per-track frontiers were read from the live production API, not from a cached
  snapshot; `1283` is the accepted count at sweep time and will drift.
- The domination test compares against points accepted **at sweep time** only.
- Tracks already holding this programme's own certificate were excluded from the reachable
  count: re-submitting there produces an exact duplicate `(W, S, gamma)`, and a tie is not a
  domination, so a naive test wrongly passes them through.
