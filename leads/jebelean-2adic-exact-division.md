---
id: jebelean-2adic-exact-division
title: "Jebelean 2-Adic Exact Division Inside Bareiss Updates"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [Jebelean1993, Bareiss1968, deWeger1987]
submissions: [4ec6908c, 53f68829]
relations:
  - { rel: motivates, target: concepts/fraction-free-bareiss-gso-and-bit-bounds.md }
  - { rel: motivates, target: concepts/zero-edit-rv64im-coroutine-splice.md }
---

# Lead: Jebelean 2-Adic Exact Division Inside Bareiss Updates

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `jebelean-2adic-exact-division`
- **State (`data/leads.json`):** `active-lead`

## Hypothesis

Replacing schoolbook multi-limb restoring division with Jebelean's (1993) 2-adic Newton-Hensel exact division on exact Bareiss denominator updates cuts per-swap RV64IM cycle bounds by 2x-4x for wide multi-limb tiers (dim-64..512).

## Concrete Test Protocol

Implement a standalone Digit32ExactDiv2Adic RV64IM leaf + GuardedRuns spec, verify exactness on Bareiss Sylvester determinants, and measure W reduction on dim-64 and dim-128.

## Proof & Resource Obligation

Prove odd-factor extraction + 32-bit Hensel modular inverse correctness and exact zero-remainder equivalence against Digit32Floor inside ControlLoop64.

## Stop Criteria

Stop if exact division accounts for < 20% of certified W once enumeration node counts dominate at beta >= 20.
