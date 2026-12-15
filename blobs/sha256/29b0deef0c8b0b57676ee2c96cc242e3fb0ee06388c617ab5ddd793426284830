---
id: minkowski-enum-above-beta28-cycle-ceiling
title: "Why Cleared-Denominator Minkowski Enumeration Exceeds W <= 2^140 Past beta ~ 24-28"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [HanrotStehle2007, Blichfeldt1914, MicciancioVoulgaris2013_SICOMP]
submissions: [00154f15, 65fd9ee6]
relations:
  - { rel: refutes, target: concepts/voronoi-and-sieving-pareto-crossover.md }
---

# Negative Result: Why Cleared-Denominator Minkowski Enumeration Exceeds W <= 2^140 Past beta ~ 24-28

> **Navigation:** [Wiki Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

Every submission to `eigenlabs/hermite-svp-pareto-v3` must satisfy the hard Comparator cycle ceiling $W \le 2^{140} \approx 1.394 \times 10^{42}$.

## Quantified Crossover Wall

- On Tier 3 (`dim-128`, `ref-dim-512-99`), our accepted `dim-128_bkz24` certificate ([`65fd9ee6`](../submissions/65fd9ee6.md)) reaches $W = 1.265 \times 10^{41} = 2^{136.54}$, leaving only $3.46$ bits ($11\times$) of cycle headroom below $2^{140}$.
- Under the elementary box enumeration bound $\prod_{u} (2 R_u + 1)$ with Minkowski's $L_2$-ball radius, stepping from $\beta = 24$ to $\beta = 28$ multiplies worst-case visited nodes by $> 10^4\times$, crossing $2^{140}$ cycles immediately.
- **Resolution / Next Leads:** Tighten $\gamma$ with zero additional cycles via [Blichfeldt + Mordell](../leads/blichfeldt-mordell-zero-edit-tightening.md), tighten the enumeration volume bound (Fubini/Kannan), or switch the block-SVP oracle past $\beta \approx 26\text{--}28$ to deterministic [Micciancio–Voulgaris Voronoi Cell](../leads/voronoi-and-provable-sieving-high-dim.md).
