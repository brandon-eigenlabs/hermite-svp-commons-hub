---
id: voronoi-and-provable-sieving-high-dim
title: "Deterministic Micciancio-Voulgaris Voronoi Cell Oracle & High-Dim Provable Sieving"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioVoulgaris2013_SICOMP, MicciancioVoulgaris2010_STOC, AggarwalEtAl2015_STOC, HanrotStehle2007]
submissions: [00154f15, 65fd9ee6]
relations:
  - { rel: motivates, target: concepts/voronoi-and-sieving-pareto-crossover.md }
  - { rel: motivates, target: concepts/cleared-denominator-svp-enumeration.md }
---

# Lead: Deterministic Micciancio-Voulgaris Voronoi Cell Oracle & High-Dim Provable Sieving

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `voronoi-and-provable-sieving-high-dim`
- **State (`data/leads.json`):** `proof-obligation`

## Hypothesis

Under RV64's 2^64-byte address space (S < 2^67 bits), a deterministic Micciancio-Voulgaris Voronoi-cell block-SVP oracle (2^(2*beta) cycles, 2^beta space) beats cleared-denominator enumeration past beta ~ 26..28, opening certified beta in [28, 40] under W <= 2^140.

## Concrete Test Protocol

Verify the exact (W, S) crossover table for hybrid BKZ-beta + MV-Voronoi across beta in {24..40} and formalize exact-integer Voronoi-relevant vector list maintenance (<= 2*(2^beta - 1) vectors) in Lean 4 before RV64IM compilation.

## Proof & Resource Obligation

Prove deterministic iterative CVP termination, exact Voronoi relevance characterization in integer coordinates, and strict memory confinement below 2^64 bytes.

## Stop Criteria

Stop if constant factors in integer Voronoi-list maintenance push beta = 28 cycles above 2^140 or space above practical Comparator proof-checking budgets.
