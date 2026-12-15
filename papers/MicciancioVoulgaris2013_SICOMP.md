---
id: MicciancioVoulgaris2013_SICOMP
title: "A Deterministic Single Exponential Time Algorithm for Most Lattice Problems Based on Voronoi Cell Computations (2013)"
role: paper-note
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioVoulgaris2013_SICOMP]
relations:
  - { rel: bounds, target: concepts/voronoi-and-sieving-pareto-crossover.md }
---

# A Deterministic Single Exponential Time Algorithm for Most Lattice Problems Based on Voronoi Cell Computations (2013)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Daniele Micciancio, Panagiotis Voulgaris
- **Venue:** SIAM Journal on Computing (2013)
- **Transfer Status:** `positive-lead`
- **DOI:** `10.1137/100811970`
- **URL:** `https://doi.org/10.1137/100811970`

## Pinned Theorem & Guarantee Locators

- **`deterministic_voronoi_svp`:** Deterministic exact SVP, CVP, and SIVP in poly(d) * 2^(2d) time and O(d * 2^d) space via iterative Voronoi relevant vectors and CVP_{2V->V} slicing over L / 2L
- **`zero_exponential_slack`:** |L / 2L| = 2^d is an exact finite-group cardinality with zero Kabatyansky-Levenshtein or Gaussian o(d) blowup; k-bit UInt64 parity-word direct coset indexing scales up to d_max = 54 (S < 2^67 bits) on RV64IM

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Deterministic $2^{2k}$-time / $2^k$-space Voronoi-cell SVP transfers to RV64IM with zero `RAND64` probability proofs and beats enumeration past $\beta \approx 26\text{--}28$.
- **Breaks / Caveats:** Hits RV64's $2^{64}$-byte address wall around full dimension $n \approx 54$; best deployed as a hybrid block-SVP oracle inside BKZ-$\beta$ for $\beta \in [28, 42]$.

## Role in This Hub

Winning high-memory exact-SVP solver (dim-20..54) and rank-beta BKZ oracle (beta in {32, 40, 48, 52} on dim-64..400) under RV64IM's 2^64-byte RAM wall: 100% deterministic, exact integer/Bareiss, zero RAND64/VCVio, ~750-1000 LOC in Lean 4.

*Limitations recorded in `data/bibliography.json`:* Full formalization of iterative CVP/Voronoi-cell construction in Lean 4 + RV64IM requires proving exact list-size <= 2*(2^k - 1) and memory layout under 2^64 bytes.
