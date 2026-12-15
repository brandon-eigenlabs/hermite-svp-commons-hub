---
id: sdbkz-and-slide-reduction-rv64im
title: "Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction on RV64IM"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioWalter2016, GamaNguyen2008, Neumaier2017, AggarwalEtAl2020]
submissions: [00154f15, 65fd9ee6]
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
