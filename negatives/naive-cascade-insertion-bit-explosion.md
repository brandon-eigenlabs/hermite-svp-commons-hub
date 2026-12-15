---
id: naive-cascade-insertion-bit-explosion
title: "Why Top-Down or Unreduced Cascade Insertion Overflows Fixed Multi-Limb Basis Capacities"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [Bareiss1968, SchnorrEuchner1994]
submissions: [4513c2fa, 4ec6908c, 53f68829]
relations:
  - { rel: refutes, target: concepts/euclidean-and-bezout-unimodular-insertion.md }
---

# Negative Result: Why Top-Down or Unreduced Cascade Insertion Overflows Fixed Multi-Limb Basis Capacities

> **Navigation:** [Wiki Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

Inserting an improving block vector $v = \sum_{u=0}^{s-1} z_u b_{\text{start}+u}$ directly into a basis matrix without controlling intermediate row norms causes catastrophic bit-length growth across multi-tour BKZ.

## Quantified Failure Mechanism

- In our fixed-capacity base LLL tiers, `.basis` cells hold strictly **2 limbs** (`dim-128`, $< 2^{48}$ signed), **4 limbs** (`dim-256-99`), or **6 limbs** (`dim-512-99`).
- A naive multi-tour insertion or HNF cascade without immediate LLL re-entry compounds basis entry bit-lengths linearly in the tour count $T$ (up to $T = 1,760$ on `dim-128` BKZ-24), overflowing static `.basis` capacities and invalidating `CapacityBudget`.
- **Resolution Adopted:** Bottom-up pairwise Euclidean GCD insertion (`EuclideanInsert.lean`) enforces the Zero-Cascade norm bound $\le (s Z)^2 \max_m \|b_m\|_2^2$ in temporary wide block cells, followed immediately by `Initializer64` re-entry (`pcAt 337`) and exact LLL cleanup, clamping all basis entries by tour-independent successive-minima bounds.
