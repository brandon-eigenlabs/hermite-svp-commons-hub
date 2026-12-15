---
id: Neumaier2017
title: "Bounding basis reduction properties (2017)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [Neumaier2017]
relations:
  - { rel: bounds, target: concepts/terminating-bkz-parabolic-convergence.md }
  - { rel: bounds, target: concepts/sdbkz-and-slide-reduction.md }
---

# Bounding basis reduction properties (2017)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Arnold Neumaier
- **Venue:** Designs, Codes and Cryptography (2017)
- **Transfer Status:** `deployed`
- **DOI:** `10.1007/s10623-016-0273-9`
- **URL:** `https://doi.org/10.1007/s10623-016-0273-9`

## Pinned Theorem & Guarantee Locators

- **`parabolic_bit_defect`:** Theorem 3.4 bounds SDBKZ and primal-dual reduction quality via elementary parabolic super-solutions and bit-defect potential contractions, avoiding spectral matrix analysis
- **`explicit_constants`:** Yields closed-form, finite-dimension Hermite factor and tour bounds directly expressible as elementary linear/quadratic inequalities over R or Q

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Parabolic potential weight $w_i = i(k-i)$ and contraction timescale $N(k,\beta) = \max(\lceil k^2/(4(\beta-1))\rceil, k-1)$ transfer cleanly into a compact, axiom-pure Lean 4 proof.
- **Breaks / Caveats:** Worst-case tour count $T$ is conservative relative to empirical Geometric Series Assumption convergence, inflating static cycle ceilings $W$.

## Role in This Hub

Gold-standard proof technique for formalizing terminating BKZ and SDBKZ in Lean 4: linear-tilted parabolic super-solutions and zero-drift martingale weights turn dynamical-system convergence into elementary algebraic induction.

*Limitations recorded in `data/bibliography.json`:* Worst-case parabolic contraction timescale N(k, beta) = max(ceil(k^2/(4(beta-1))), k-1) is slightly conservative vs. empirical GSA convergence, requiring more certified tours T.
