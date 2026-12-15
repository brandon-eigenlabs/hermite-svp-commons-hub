---
id: Bareiss1968
title: "Sylvester's Identity and Multistep Integer-Preserving Gaussian Elimination (1968)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [Bareiss1968]
relations:
  - { rel: bounds, target: concepts/fraction-free-bareiss-gso-and-bit-bounds.md }
  - { rel: bounds, target: concepts/cleared-denominator-svp-enumeration.md }
---

# Sylvester's Identity and Multistep Integer-Preserving Gaussian Elimination (1968)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Erwin H. Bareiss
- **Venue:** Mathematics of Computation (1968)
- **Transfer Status:** `deployed`
- **DOI:** `10.1090/S0025-5718-1968-0226829-0`
- **URL:** `https://doi.org/10.1090/S0025-5718-1968-0226829-0`

## Pinned Theorem & Guarantee Locators

- **`exact_divisibility`:** Schur-complement recurrence M^(k)_{i,j} = (M^(k-1)_{k,k} * M^(k-1)_{i,j} - M^(k-1)_{i,k} * M^(k-1)_{k,j}) / M^(k-2)_{k-1,k-1} yields exact integers by Sylvester's determinant identity
- **`bit_growth`:** Leading minors equal exact leading principal determinants d_k = det(G_{1..k}), avoiding exponential denominator blowup of naive rational Gaussian elimination

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Exact leading Gram minors $d_j$ and Sylvester division invariants transfer verbatim to RV64IM multi-limb `Digit32*` arithmetic and cleared-denominator block-SVP weights.
- **Breaks / Caveats:** Does not bound bit-length growth across multi-tour BKZ insertions by itself; must be paired with tour-independent LLL norm clamping.

## Role in This Hub

Exact fraction-free Schur complement engine behind integer Gram-Schmidt orthogonalization (d, nu) in de Weger LLL, HexBareiss, and RV64IM big-integer LLL/BKZ.

*Limitations recorded in `data/bibliography.json`:* Exact leading principal minors grow up to O(k * log ||B||) bits, requiring multi-limb Digit32 arithmetic and static capacity budgets on RV64IM.
