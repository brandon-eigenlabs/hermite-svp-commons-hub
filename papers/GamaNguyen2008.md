---
id: GamaNguyen2008
title: "Finding Short Lattice Vectors within Mordell's Inequality (2008)"
role: paper-note
status: proof-obligation
licence: CC-BY-4.0
cites: [GamaNguyen2008]
relations:
  - { rel: bounds, target: concepts/sdbkz-and-slide-reduction.md }
---

# Finding Short Lattice Vectors within Mordell's Inequality (2008)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Nicolas Gama, Phong Q. Nguyen
- **Venue:** Proceedings of the 40th Annual ACM Symposium on Theory of Computing (STOC 2008) (2008)
- **Transfer Status:** `positive-lead`
- **DOI:** `10.1145/1374376.1374408`
- **URL:** `https://doi.org/10.1145/1374376.1374408`

## Pinned Theorem & Guarantee Locators

- **`hermite_factor`:** For block size beta dividing k and any epsilon > 0, produces ||b_1||_2 <= ((1+epsilon)*gamma_beta)^((k-beta)/(2(beta-1))) * sqrt(gamma_beta) * (det L)^(1/k)
- **`polynomial_oracle_calls`:** Polynomial number of beta-SVP / beta-DSVP oracle calls proved via monotone decrease of the integral block-prefix potential Phi(B) = prod_{j=1}^{p-1} d_{j*beta}
- **`dual_svp`:** Dual block-SVP on blocks [j*beta+1 .. (j+1)*beta] reduces the dual norm ||b^*_{(j+1)*beta}||^(-1), coupling primal and dual stages across block boundaries

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Slide Reduction's dual-block local inequalities and pure-integer potential $\Phi(B) = \prod d_{j\beta}$ transfer cleanly to exact integer arithmetic without floating-point rounding.
- **Breaks / Caveats:** Requires both primal and dual SVP oracles plus dual unimodular insertion; higher RV64IM coroutine complexity than Primal-Only BKZ at moderate $n \le 64$.

## Role in This Hub

Simplest provable worst-case termination potential for blockwise reduction (pure integral product Phi(B) = prod d_{j*beta}); generalized to non-dividing k via Truncated-Tail Slide Reduction.

*Limitations recorded in `data/bibliography.json`:* Requires both primal and dual SVP block oracles plus dual-basis unimodular insertion; slightly more complex RV64IM coroutine state than Primal-Only BKZ.
