---
id: MicciancioWalter2016
title: "Practical, Predictable Lattice Basis Reduction (2016)"
role: paper-note
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioWalter2016]
relations:
  - { rel: bounds, target: concepts/sdbkz-and-slide-reduction.md }
---

# Practical, Predictable Lattice Basis Reduction (2016)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Daniele Micciancio, Michael Walter
- **Venue:** Advances in Cryptology – EUROCRYPT 2016, Part I (LNCS 9665) (2016)
- **Transfer Status:** `positive-lead`
- **DOI:** `10.1007/978-3-662-49890-3_31`
- **EPRINT:** `2015/1123`
- **URL:** `https://eprint.iacr.org/2015/1123`

## Pinned Theorem & Guarantee Locators

- **`self_dual_bkz`:** Alternating forward primal beta-SVP tours and backward dual beta-DSVP tours (SDBKZ-beta) converges to Hermite factor gamma_beta^((k-1)/(2(beta-1))) * (1+epsilon) without requiring beta | k
- **`tour_bound`:** O((k^2 / beta^2) * log(k / epsilon)) tours from an LLL-reduced basis, saving a factor of k over Hanrot-Pujol-Stehle primal BKZ

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Self-Dual BKZ eliminates the primal tail-block drag and admits a clean proof of worst-case quality via alternating primal/dual tours.
- **Breaks / Caveats:** Requires dual-basis cleared-denominator enumeration and top-down intermediate-size-reduced dual Bezout insertion in RV64IM.

## Role in This Hub

Predictable, non-divisibility-restricted blockwise reduction matching Mordell/Slide Hermite factors; pairs directly with Neumaier's Theorem 3.4 parabolic proof for Lean formalization.

*Limitations recorded in `data/bibliography.json`:* Requires dual-block SVP and dual insertion; yields slightly tighter asymptotic tail behavior than primal BKZ at equal beta, at the cost of dual-oracle RV64IM code.
