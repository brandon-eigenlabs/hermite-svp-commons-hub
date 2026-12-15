---
id: deWeger1987
title: "Solving exponential Diophantine equations using lattice basis reduction algorithms (1987)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [deWeger1987]
relations:
  - { rel: bounds, target: concepts/fraction-free-bareiss-gso-and-bit-bounds.md }
  - { rel: bounds, target: concepts/zero-edit-rv64im-coroutine-splice.md }
---

# Solving exponential Diophantine equations using lattice basis reduction algorithms (1987)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Benjamin M. M. de Weger
- **Venue:** Journal of Number Theory (1987)
- **Transfer Status:** `deployed`
- **DOI:** `10.1016/0022-314X(87)90088-6`
- **URL:** `https://doi.org/10.1016/0022-314X(87)90088-6`

## Pinned Theorem & Guarantee Locators

- **`fraction_free_gso`:** Represents Gram-Schmidt data purely over Z via leading Gram determinants d_k = det(G_{1..k}) > 0 (d_0 = 1) and scaled numerators nu_{i,j} = d_j * mu_{i,j} in Z
- **`exact_swap_recurrence`:** Adjacent swap of rows k-1, k updates d_{k-1}' = (d_{k-2}*d_k + nu_{k,k-1}^2) / d_{k-1} and updates trailing rows via exact integer divisions by d_{k-1} and d_{k-1}'

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Integral LLL update equations on $(B, \nu, d)$ eliminate all rational denominators and transfer verbatim to RV64IM `Digit32*` multi-limb cells.
- **Breaks / Caveats:** Restoring multi-limb division on every exact Bareiss update is cycle-heavy; Jebelean 2-adic exact division is an open optimization lead.

## Role in This Hub

Exact integer LLL state representation (B, nu, d) used in Isabelle/HOL LLL_Basis_Reduction, Morrison's HexLLL, and the certified RV64IM dim-64 and dim-128 LLL implementations.

*Limitations recorded in `data/bibliography.json`:* Exact division at every swap/size-reduction step dominates inner-loop cycle counts unless accelerated by Jebelean 2-adic exactDiv or dyadic floating-point certification.
