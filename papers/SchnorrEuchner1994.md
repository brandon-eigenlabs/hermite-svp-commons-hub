---
id: SchnorrEuchner1994
title: "Lattice basis reduction: Improved practical algorithms and solving subset sum problems (1994)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [SchnorrEuchner1994]
relations:
  - { rel: bounds, target: concepts/cleared-denominator-svp-enumeration.md }
  - { rel: bounds, target: concepts/terminating-bkz-parabolic-convergence.md }
---

# Lattice basis reduction: Improved practical algorithms and solving subset sum problems (1994)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Claus-Peter Schnorr, Martin Euchner
- **Venue:** Mathematical Programming (1994)
- **Transfer Status:** `deployed`
- **DOI:** `10.1007/BF01581144`
- **URL:** `https://doi.org/10.1007/BF01581144`

## Pinned Theorem & Guarantee Locators

- **`bkz_reduction`:** Defines BKZ-beta reduction: every projected block L_{[i, min(i+beta-1, k)]} has first vector shortest in the block (up to 1-epsilon), achieving Hermite factor approaching gamma_beta^((k-1)/(2(beta-1)))
- **`se_enumeration`:** Center-outward zigzag depth-first search (0, +1, -1, +2, -2, ... around -c_j) enumerating all integer lattice vectors in an ellipsoid in polynomial space O(beta) and time beta^(beta/(2e)+o(beta))
- **`deep_lll`:** Deep insertion (DeepLLL) inserts b_k at earliest index i < k satisfying ||pi_i(b_k)||^2 < delta * ||b_i*||^2, strictly decreasing the LLL potential faster than adjacent swaps

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Center-outward zigzag enumeration ordering and blockwise BKZ structure transfer directly into cleared-denominator `BlockEnumeration.lean` and RV64IM `BlockSvpEnum`.
- **Breaks / Caveats:** Original SE94 BKZ lacks an unconditional polynomial tour-count bound; our verified binaries enforce an explicit static tour cap $T$ with early fixed-point exit.

## Role in This Hub

Core algorithmic basis for exact integer block-SVP enumeration in polynomial space on RV64IM, DeepLLL, and BKZ-beta tours.

*Limitations recorded in `data/bibliography.json`:* Original SE94 BKZ lacks a general polynomial worst-case tour-termination proof without explicit tour capping; our verified RV64IM deployment uses finite T-tour Primal BKZ.
