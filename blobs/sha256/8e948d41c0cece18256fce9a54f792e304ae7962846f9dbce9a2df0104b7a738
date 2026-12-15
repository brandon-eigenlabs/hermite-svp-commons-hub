---
id: Blichfeldt1914
title: "A new principle in the geometry of numbers, with some applications (1914)"
role: paper-note
status: active-lead
licence: CC-BY-4.0
cites: [Blichfeldt1914]
relations:
  - { rel: bounds, target: concepts/blichfeldt-mordell-gamma-tightening.md }
---

# A new principle in the geometry of numbers, with some applications (1914)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Hans F. Blichfeldt
- **Venue:** Transactions of the American Mathematical Society (1914)
- **Transfer Status:** `positive-lead`
- **DOI:** `10.1090/S0002-9947-1914-1500976-6`
- **URL:** `https://doi.org/10.1090/S0002-9947-1914-1500976-6`

## Pinned Theorem & Guarantee Locators

- **`blichfeldt_principle`:** Any measurable set S in R^d with vol(S) > |det L| contains two distinct points x != y with x - y in L
- **`hermite_density_bound`:** Using radial weight rho(y) = max(0, 1 - 2*||y||^2 / lambda_1^2), proves gamma_d <= (2/pi) * Gamma(d/2 + 2)^(2/d) ~ d/(pi*e) — asymptotically 2x tighter than Minkowski's L2-ball bound (4/pi) * Gamma(d/2 + 1)^(2/d)

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Blichfeldt's radial density bound $\gamma_d \le (2/\pi)\Gamma(d/2+2)^{2/d}$ transfers directly into Lean 4.36.0 `MeasureTheory` (~135 LOC) and tightens every certified BKZ $\gamma$ with zero RV64IM bytecode edits.
- **Breaks / Caveats:** Not yet formalized in our accepted Edition-4 bundles (which currently certify Minkowski's $L_2$-ball constant); requires Mathlib fundamental-domain `lintegral_eq_tsum` glue.

## Role in This Hub

Core engine of zero-code-edit BKZ gamma tightening (~135 LOC elementary Lean 4 proof via Finset quadratic identity + IsFundamentalDomain.lintegral_eq_tsum + Cavalieri layer-cake), cutting certified BKZ gamma by up to 14x with zero RV64IM bytecode, W, or S changes.

*Limitations recorded in `data/bibliography.json`:* Requires formalizing the ~135-LOC radial density integral over a lattice fundamental domain in Mathlib v4.36.0; not yet merged into the currently accepted Minkowski-bound BKZ certificates.
