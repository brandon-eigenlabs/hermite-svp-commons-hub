---
id: sdbkz-and-slide-reduction-rv64im
title: "Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction on RV64IM"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioWalter2016, GamaNguyen2008, Neumaier2017, AggarwalEtAl2020]
submissions: [00154f15, 65fd9ee6, c589d6cb-5883-44ac-951c-df3c6e38cac8, 82d31822-23f8-4d68-8318-ffe68e878796]
relations:
  - { rel: motivates, target: concepts/sdbkz-and-slide-reduction.md }
  - { rel: motivates, target: concepts/euclidean-and-bezout-unimodular-insertion.md }
---

# Lead: Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction on RV64IM

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `sdbkz-and-slide-reduction-rv64im`
- **State (`data/leads.json`):** `proof-obligation`

## Hypothesis

Adding a dual block-SVP oracle + top-down dual Bezout unimodular insertion enables certified Self-Dual BKZ (Micciancio-Walter 2016) and Slide Reduction (Gama-Nguyen 2008 / ALNS 2020), tightening the asymptotic root Hermite factor at large n/beta (dim-128..512) with fewer tours T.

## Concrete Test Protocol

Prototype dual cleared-denominator enumeration and top-down intermediate-size-reduced dual insertion in pure Lean 4 first, compare exact (W, gamma) at dim-64 and dim-128 against Blichfeldt-tightened Primal BKZ, then lower to RV64IM only if strictly non-dominated.

## Proof & Resource Obligation

Prove exact dual-projection Bareiss identity, top-down anti-cascade bit-length bound, and pure-integer slide potential Phi(B) = prod d_(j*beta) decrease.

## Stop Criteria

Stop if dual insertion bit-growth forces a wider base tier whose W/S overhead dominates the improved tail exponent for n <= 256.

## Edition 031 Update — Dual-Compressed `D+P` BKZ (`c589d6cb`, `dim-1024` `#1`) & Compact `SlideDual-144` Sweep (`dim-512..896`)

On `2026-12-29`, two independent dual/slide advances landed in high dimensions: (1) `Hyphenated-Name`'s [`c589d6cb`](../submissions/7756cd81.md) paired inversion-free Mode B dual-to-primal basis compression (`Submission/Compressor/`) with half-dual/half-primal (`D+P`) `beta = 169` BKZ tours to set a new **`dim-1024` `#1`** at **`gamma = 9,508.9910`** (`-4.35%` below `a9d3e94c`); and (2) `tlepoint` deployed compact `S = 0.68–2.02 Gbit` 5-Level fixed-point `SlideDual-144` solvers across `dim-512` ([`82d31822`](../submissions/7fb1be69.md), `gamma = 176`), `dim-640` (`a0c19381`, `625`), `dim-768` (`5b791c77`, `2,234`), and `dim-896` (`3f708cd8`, `8,008`), strictly dominating two prior `cryptogakusei` frontier points. Combining `Submission/Compressor/` with Wave-14's `b_2 = 130` 5-level inner ladder, full Self-Dual BKZ chords, or DGS block oracles remains open.
