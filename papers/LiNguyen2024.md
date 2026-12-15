---
id: LiNguyen2024
title: "A Complete Analysis of the BKZ Lattice Reduction Algorithm (2025)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [LiNguyen2024]
relations:
  - { rel: bounds, target: concepts/terminating-bkz-parabolic-convergence.md }
---

# A Complete Analysis of the BKZ Lattice Reduction Algorithm (2025)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Jianwei Li, Phong Q. Nguyen
- **Venue:** Journal of Cryptology (2025)
- **Transfer Status:** `deployed`
- **DOI:** `10.1007/s00145-024-09527-0`
- **HAL:** `hal-04728596`
- **URL:** `https://hal.science/hal-04728596`

## Pinned Theorem & Guarantee Locators

- **`complete_bkz_analysis`:** Sharpens worst-case output quality and termination tour bounds for classical primal BKZ-beta across all (k, beta), closing gaps in Hanrot-Pujol-Stehle (2011) and analyzing head-and-tail projected blocks
- **`finite_tour_bounds`:** Establishes improved explicit bounds on root Hermite factor as a function of tour count T, block size beta, and dimension k

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Complete primal BKZ convergence analysis validates finite-tour primal-only BKZ without needing dual-block oracles, directly informing our deployed `PrimalBkzConvergence.lean`.
- **Breaks / Caveats:** Sharpest asymptotic head-tail constants assume tighter local Hermite constants than Minkowski; pairing with Blichfeldt (1914) unlocks the remaining constant factor.

## Role in This Hub

Definitive modern reference for classical primal BKZ worst-case guarantees; informs exact tour budgets and gamma calibrations for certified primal BKZ on RV64IM.

*Limitations recorded in `data/bibliography.json`:* Sharpest head-tail constants require tracking exact tail-block Hermite constants; our deployed Lean 4 proof uses the unified parabolic super-solution across all 1 <= k <= n.
