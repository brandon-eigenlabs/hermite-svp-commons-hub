---
id: floating-point-gso-soundness-gap
title: "Why IEEE-754 Floating-Point GSO Fails Deterministic Worst-Case Soundness"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [PujolStehle2009, NguyenStehle2009, Bareiss1968]
submissions: [4513c2fa, 5763171b]
relations:
  - { rel: refutes, target: concepts/cleared-denominator-svp-enumeration.md }
---

# Negative Result: Why IEEE-754 Floating-Point GSO Fails Deterministic Worst-Case Soundness

> **Navigation:** [Wiki Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

Under `eigenlabs/hermite-svp-pareto-v3`, a submission must certify its length bound $\gamma$ on **every** eligible full-rank integer basis $B \in \mathbb{Z}^{k \times k}$ with entry magnitude up to $2^p$ ($1 \le k \le p \le n$), not merely on average-case random lattices.

## Quantified Failure Mechanism

- Standard IEEE-754 `binary64` (`53`-bit significand) loses orthogonality and produces false Lovasz/enumeration pruning decisions once condition numbers exceed $2^{26}$ — easily triggered even at `dim-16` with skewed bases ($\det(B)$ small, $\|b_i\|_2 \approx 2^{16}$).
- Per Pujol–Stehlé (2009), rigorous floating-point enumeration requires $O(n)$ bits of certified mantissa precision plus interval error bounds, eliminating any constant-size hardware float speedup on RV64IM (which has no FPU in the `RV64IM` ISA anyway!).
- **Resolution Adopted:** Exact cleared-denominator Bareiss/de Weger integer arithmetic (`Digit32*`) guarantees zero rounding error and compact Lean 4 soundness proofs.
