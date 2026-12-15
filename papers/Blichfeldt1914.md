---
id: Blichfeldt1914
title: "A new principle in the geometry of numbers, with some applications (1914)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [Blichfeldt1914]
relations:
  - { rel: bounds, target: concepts/blichfeldt-density-gamma-tightening.md }
  - { rel: bounds, target: concepts/blichfeldt-mordell-gamma-tightening.md }
---

# A new principle in the geometry of numbers, with some applications (1914)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Hans F. Blichfeldt
- **Venue:** Transactions of the American Mathematical Society (1914)
- **Transfer Status:** `verified-in-submission`
- **DOI:** `10.1090/S0002-9947-1914-1500976-6`
- **URL:** `https://doi.org/10.1090/S0002-9947-1914-1500976-6`

## Pinned Theorem & Guarantee Locators

- **`blichfeldt_principle`:** Any measurable set S in R^d with vol(S) > |det L| contains two distinct points x != y with x - y in L
- **`hermite_density_bound`:** Using radial weight rho(y) = max(0, 1 - 2*||y||^2 / lambda_1^2), proves gamma_d <= (2/pi) * Gamma(d/2 + 2)^(2/d) ~ d/(pi*e) — asymptotically 2x tighter than Minkowski's L2-ball bound (4/pi) * Gamma(d/2 + 1)^(2/d)

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers (Verified in Wave-3):** Blichfeldt's radial density bound $\gamma_d \le (2/\pi)\Gamma(d/2+2)^{2/d}$ is now formally verified in Lean `4.36.0` (`Submission/BkzMath/Blichfeldt.lean`, `2,154` lines, strictly `[Classical.choice, Quot.sound, propext]`) via `ZSpan.setFinite_inter`, `IsAddFundamentalDomain.lintegral_eq_tsum''`, and Mathlib layer-cake integration, tightening certified BKZ $\gamma$ across all 11 flagship tracks `dim-4..128` (up to `3.78×` on `dim-128` BKZ-24: `197.8 -> 52.28`) with zero RV64IM bytecode edits and certifying 4 new tracks `dim-160/192/208/224` within `W <= 2^140`.
- **Breaks / Caveats:** All 15 Wave-3 Blichfeldt bundles passed full local verification and are staged pending `eigenlabs/hermite-svp-pareto-v3` unpause after upstream PR #357 (`MAX_CYCLES = 2^256`).

## Role in This Hub

Formally verified engine of Wave-3 zero-code-edit BKZ $\gamma$ tightening ([Blichfeldt Density Tightening](../concepts/blichfeldt-density-gamma-tightening.md)), replacing Minkowski's $L_2$-ball constant across `dim-4..224` with zero RV64IM bytecode, `W`, or `S` changes on all 11 promoted flagships.

*Limitations recorded in `data/bibliography.json`:* All 15 Wave-3 Blichfeldt bundles are locally verified and staged awaiting challenge resume; small dimensions `2 <= d <= 6` can be tightened slightly further by adding exact $\gamma_2, \gamma_3$ and Mordell's inequality (`Combo-A`).
