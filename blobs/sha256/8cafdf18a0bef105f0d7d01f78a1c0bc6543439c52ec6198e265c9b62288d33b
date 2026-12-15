---
id: Morrison2026_Hex
title: "HexLLL, HexGramSchmidt, HexBareiss, and hex-lll-theory: Verified Fraction-Free Lattice Basis Reduction in Lean 4 (2026)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [Morrison2026_Hex]
relations:
  - { rel: bounds, target: concepts/fraction-free-bareiss-gso-and-bit-bounds.md }
  - { rel: bounds, target: concepts/zero-edit-rv64im-coroutine-splice.md }
---

# HexLLL, HexGramSchmidt, HexBareiss, and hex-lll-theory: Verified Fraction-Free Lattice Basis Reduction in Lean 4 (2026)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography](../data/bibliography.json) · [Concept Map](../overview/00-contract-and-thresholds.md)

- **Authors:** Kim Morrison, Lean FRO contributors
- **Venue:** GitHub (leanprover / Lean FRO, Apache-2.0) (2026)
- **Transfer Status:** `deployed`
- **URL:** `https://github.com/leanprover/hex-lll`
- **COMMIT:** `70f0eaecf3f70fc842d8ea0a82b29a10b3820aa0`

## Pinned Theorem & Guarantee Locators

- **`mathlib_free_core`:** Implements exact Bareiss/de Weger integer LLL natively in Lean 4 without Mathlib in the computational core
- **`verified_spec`:** Proves isLLLReduced, lattice preservation (lllNative_memLattice_iff), and Gram-Schmidt determinant bridges in hex-lll-theory
- **`yukon_deployment`:** Directly vendored into accepted dim-64 (f908997e) and dim-128 (4513c2fa) RV64IM LLL certificates and bridged offline in Layr-Labs/hermite-svp docs/bounded-precision/SvpHexLLL.lean

## What Transfers vs. What Breaks on `eigenlabs/hermite-svp-pareto-v3`

- **Transfers:** Apache-2.0 `HexArith`/`HexBareiss`/`HexGramSchmidt`/`HexLLL` modules transfer verbatim as the zero-edit vendored mathematical core underneath all 31 verified RV64IM BKZ bundles.
- **Breaks / Caveats:** Provides exact integer LLL only; blockwise SVP enumeration, unimodular insertion, and BKZ convergence are layered cleanly above `Hex.Internal.LLLState`.

## Role in This Hub

Existing Lean 4 foundation for certified fraction-free integer LLL on eigenlabs/hermite-svp-pareto-v3 and stepping stone to certified RV64IM BKZ / SDBKZ / Slide Reduction.

*Limitations recorded in `data/bibliography.json`:* Provides LLL (not BKZ); our BKZ bundles extend vendored Hex* modules cleanly without editing a single base Hex* or base LLL Lean file.
