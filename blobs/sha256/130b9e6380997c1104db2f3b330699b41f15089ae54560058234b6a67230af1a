---
id: blichfeldt-mordell-zero-edit-tightening
title: "Zero-Code-Edit BKZ Gamma Tightening via Blichfeldt (1914) + Mordell (1944) Combo-A"
role: lead
status: verified
licence: CC-BY-4.0
cites: [Blichfeldt1914, Mordell1944, KorkineZolotareff1877, LiNguyen2024]
submissions: [5763171b, 00154f15, 65fd9ee6]
relations:
  - { rel: motivates, target: concepts/blichfeldt-density-gamma-tightening.md }
  - { rel: motivates, target: concepts/blichfeldt-mordell-gamma-tightening.md }
  - { rel: motivates, target: concepts/terminating-bkz-parabolic-convergence.md }
---

# Lead: Zero-Code-Edit BKZ Gamma Tightening via Blichfeldt (1914) + Mordell (1944) Combo-A

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `blichfeldt-mordell-zero-edit-tightening`
- **State (`data/leads.json`):** `verified-accepted-wave3` (Blichfeldt 1914 officially `accepted` across all 15/15 Wave-3 tracks `dim-4..224` on `eigenlabs/hermite-svp-pareto-v3`; optional Mordell $\gamma_2, \gamma_3$ refinement for $\beta \le 8$ still open)

## Hypothesis (Wave-3 Live Acceptance Update)

The Blichfeldt (1914) half of this lead is now **officially `accepted` on `eigenlabs/hermite-svp-pareto-v3`** (`Submission/BkzMath/Blichfeldt.lean`, `2,154` lines, strictly `[Classical.choice, Quot.sound, propext]`): all 11 flagship RV64IM BKZ bundles across `dim-4..128` tighten $\gamma$ by `1.07×–3.78×` (`dim-128` BKZ-24: `197.8 -> 52.28`, `b8039d7b`) with **11/11 byte-identical `programs.json` SHA-256 parity** and unchanged `(W, S)`, and all 4 new high-dimension tracks (`dim-160` `86190c18`, `dim-192` `6495f64b`, `dim-208` `d6e781d3`, `dim-224` `e5c5f642`) are officially `accepted` within `W <= 2^140` ([Blichfeldt Density Tightening](../concepts/blichfeldt-density-gamma-tightening.md)). Adding exact $\gamma_2 = \sqrt{4/3}$, $\gamma_3 = 2^{1/3}$, and Mordell's inequality (`Combo-A`) remains an optional follow-up for small $\beta \le 8$.

## Concrete Test Protocol

Formalize Blichfeldt's radial density bound (~135 LOC) + exact gamma_2, gamma_3 + Mordell (~175 LOC) in Submission/Bkz/BlichfeldtBall.lean, swap the local Hermite constant table in BkzTargets.lean, re-verify programs.json byte-identity against accepted BKZ binaries, and check Comparator 4.36.0.

## Proof & Resource Obligation

Prove Finset quadratic identity, fundamental-domain lintegral_eq_tsum, and Cavalieri layer-cake over Mathlib v4.36.0 MeasureTheory with strictly [propext, Classical.choice, Quot.sound] axioms.

## Stop Criteria

Stop if Mathlib v4.36.0 lacks a clean Haar/fundamental-domain integration bridge requiring > 800 LOC or if certified dim-128 BKZ-24 gamma improves by less than 2x.
