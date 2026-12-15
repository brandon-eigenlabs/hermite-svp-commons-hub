---
id: dynamic-used-length-cycle-pricing
title: "Stage-Aware Used-Length Cycle Pricing & W2-Compact Heap Shrinking"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [Bareiss1968, deWeger1987, Morrison2026_Hex]
submissions: [4513c2fa, 4ec6908c, 5763171b, 00154f15]
relations:
  - { rel: motivates, target: concepts/zero-edit-rv64im-coroutine-splice.md }
  - { rel: motivates, target: concepts/fraction-free-bareiss-gso-and-bit-bounds.md }
---

# Lead: Stage-Aware Used-Length Cycle Pricing & W2-Compact Heap Shrinking

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `dynamic-used-length-cycle-pricing`
- **State (`data/leads.json`):** `active-lead`

## Hypothesis

Pricing Digit32 arithmetic leaves by dynamically tracked active limb lengths (rather than static physical tier capacity) and compacting unused dim-256 scratch tables on tracks n <= 36 can reduce certified W by 10x-1000x and peak space S by 10x-100x without changing the BKZ algorithm.

## Concrete Test Protocol

Instrument BkzEnumWeights/BkzInsertExecution/BkzCoroutineExecution with active-limb upper bounds parameterized by n (not maxDim=256), shrink CellLayout64 for a dedicated dim-36/dim-64 compact tier, and benchmark Comparator build time and exact (W, S) deltas on dim-20 and dim-64.

## Proof & Resource Obligation

Maintain exact RegionFrame disjointness and prove active limb lengths stay strictly below re-indexed physical capacities across all 1 <= k <= p <= n.

## Stop Criteria

Stop if re-proving the shrunk base CellLayout64 breaks zero-edit base reuse and requires > 3,000 LOC of base LLL refactoring.
