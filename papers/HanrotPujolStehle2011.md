---
id: HanrotPujolStehle2011
title: "Analyzing Blockwise Lattice Algorithms Using Dynamical Systems (2011)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [HanrotPujolStehle2011]
relations:
  - { rel: bounds, target: concepts/terminating-bkz-parabolic-convergence.md }
---

# Analyzing Blockwise Lattice Algorithms Using Dynamical Systems (2011)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Guillaume Hanrot, Xavier Pujol, Damien Stehlé
- **Venue:** Advances in Cryptology – CRYPTO 2011 (LNCS 6841) (2011)
- **Transfer Status:** `deployed`
- **DOI:** `10.1007/978-3-642-22792-9_25`
- **EPRINT:** `2011/198`
- **URL:** `https://eprint.iacr.org/2011/198`

## Pinned Theorem & Guarantee Locators

- **`terminating_bkz`:** Terminating BKZ-beta after T = O((k^3 / beta^2) * (log k + log log max_i ||b_i||_2)) tours yields ||b_1||_2 <= 2 * gamma_beta^(k/(2(beta-1)) + 3/2) * (det L)^(1/k)
- **`dynamical_system`:** Models log ||b_i*|| evolution under a BKZ tour as a linear inequality x^(t+1) <= A * x^(t) + c driven by a stochastic/substochastic matrix A

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Finite-tour terminating BKZ dynamical-systems analysis transfers directly to deterministic RV64IM BKZ where unbounded tour termination cannot be certified.
- **Breaks / Caveats:** Original continuous-matrix spectral norm proof is heavier to formalize than Neumaier's discrete parabolic weight $w_i = i(k-i)$ used in our `PrimalBkzConvergence.lean`.

## Role in This Hub

First polynomial tour bound for terminating primal BKZ; establishes fixed-tour BKZ certification without waiting for an unknown unreduced-block fixpoint.

*Limitations recorded in `data/bibliography.json`:* Original HPS11 dynamical-system proof uses continuous matrix-power bounds; our Lean 4 formalization adapts it via Neumaier's discrete parabolic martingale weight w_i = i(k - i).
