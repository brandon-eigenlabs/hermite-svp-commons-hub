---
id: blichfeldt-mordell-zero-edit-tightening
title: "Zero-Code-Edit BKZ Gamma Tightening via Blichfeldt (1914) + Mordell (1944) Combo-A"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [Blichfeldt1914, Mordell1944, KorkineZolotareff1877, LiNguyen2024]
submissions: [5763171b, 00154f15, 65fd9ee6]
relations:
  - { rel: motivates, target: concepts/blichfeldt-mordell-gamma-tightening.md }
  - { rel: motivates, target: concepts/terminating-bkz-parabolic-convergence.md }
---

# Lead: Zero-Code-Edit BKZ Gamma Tightening via Blichfeldt (1914) + Mordell (1944) Combo-A

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `blichfeldt-mordell-zero-edit-tightening`
- **State (`data/leads.json`):** `benchmark-ready`

## Hypothesis

Replacing Minkowski's L2-ball constant in BlockEnumeration/MinkowskiBall with exact gamma_2 = sqrt(4/3), exact gamma_3 = 2^(1/3), Mordell's inequality (recovering exact gamma_4 = sqrt(2)), and Blichfeldt's 1914 radial density bound (~310 LOC total Lean 4) strictly tightens certified gamma across all 31 RV64IM BKZ bundles by up to 14x on dim-128 with zero RV64IM bytecode, W, or S changes.

## Concrete Test Protocol

Formalize Blichfeldt's radial density bound (~135 LOC) + exact gamma_2, gamma_3 + Mordell (~175 LOC) in Submission/Bkz/BlichfeldtBall.lean, swap the local Hermite constant table in BkzTargets.lean, re-verify programs.json byte-identity against accepted BKZ binaries, and check Comparator 4.36.0.

## Proof & Resource Obligation

Prove Finset quadratic identity, fundamental-domain lintegral_eq_tsum, and Cavalieri layer-cake over Mathlib v4.36.0 MeasureTheory with strictly [propext, Classical.choice, Quot.sound] axioms.

## Stop Criteria

Stop if Mathlib v4.36.0 lacks a clean Haar/fundamental-domain integration bridge requiring > 800 LOC or if certified dim-128 BKZ-24 gamma improves by less than 2x.
