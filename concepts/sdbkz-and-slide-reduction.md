---
id: sdbkz-and-slide-reduction
title: "Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction Proofs"
role: concept
status: proof-obligation
licence: CC-BY-4.0
cites: [GamaNguyen2008, MicciancioWalter2016, Neumaier2017, AggarwalEtAl2020]
submissions: [00154f15, 65fd9ee6]
relations:
  - { rel: motivates, target: leads/sdbkz-and-slide-reduction-rv64im.md }
  - { rel: extends, target: concepts/terminating-bkz-parabolic-convergence.md }
---

# Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction Proofs

> **Navigation:** [Wiki Home](../README.md) · [Primal Terminating BKZ](terminating-bkz-parabolic-convergence.md) · [Lead: SDBKZ & Slide on RV64IM](../leads/sdbkz-and-slide-reduction-rv64im.md)

## 4. Self-Dual BKZ (SDBKZ-$\beta$) and Neumaier Theorem 3.4

In **Self-Dual BKZ** ([MicciancioWalter2016](../data/bibliography.json)), each iteration executes:
1. A **forward primal tour** ($i = 1, \dots, k - \beta + 1$): primal $\beta$-SVP + bottom-up Bézout insertion ([02](../concepts/euclidean-and-bezout-unimodular-insertion.md)) + LLL.
2. A **backward dual tour** ($i = k - \beta + 1, \dots, 1$): dual $\beta$-DSVP + top-down Dual Bézout insertion with anti-cascade size-reduction ([02](../concepts/euclidean-and-bezout-unimodular-insertion.md)) + LLL.

Because primal blocks cover $[1, k]$ from the left and dual blocks cover $[1, k]$ symmetrically from the right (all blocks have full size $\beta$ — **no shrinking tail blocks** and **no $\beta \mid k$ requirement**!), the boundary tilt vanishes ($D_\beta = 0$) and the symmetric parabola $\bar{g}_i = \frac{c_\beta}{\beta - 1} i(k - i)$ is a **global exact super-solution** across all $1 \le i \le k-1$!

**Neumaier's Theorem 3.4 ([Neumaier2017](../data/bibliography.json)):** By tracking the parabolic bit-defect potential directly against the symmetric parabola across alternating forward/backward sweeps, Neumaier proves a contraction rate of $1 - \Omega(\beta^2 / k^2)$ per primal+dual tour pair — yielding:
- **Tour count:** $T = O\!\left(\frac{k^2}{\beta^2}\log\frac{k \log N_0}{\varepsilon}\right)$ tours (a full factor of $k$ fewer tours than primal-only BKZ!).
- **Hermite factor:** $\|b_1\|_2 \le (1 + \varepsilon)\,\gamma_\beta^{\frac{k-1}{2(\beta-1)}}\,|\det B|^{1/k}$ for **every** $k \ge \beta$.

## 5. Truncated-Tail Slide Reduction and the Pure Integer Potential $\Phi(B) = \prod d_{j\beta}$

In **Slide Reduction** ([GamaNguyen2008](../data/bibliography.json)), originally requiring $k = p\beta$:
1. **Primal phase:** Run primal $\beta$-SVP on disjoint blocks $[j\beta + 1, (j+1)\beta]$ for $j = 0, \dots, p-1$ (plus LLL on the whole basis).
2. **Dual phase:** Run dual $\beta$-DSVP on the shifted blocks $[j\beta + 2, (j+1)\beta + 1]$ for $j = 0, \dots, p-2$ (only when the dual-SVP condition fails by factor $1 + \varepsilon$).

**The Pure Integer Potential:** Define the positive integer
$$\Phi(B) := \prod_{j=1}^{p-1} d_{j\beta} \in \mathbb{Z}_{>0}.$$
- Primal block-SVP on $[j\beta+1, (j+1)\beta]$ operates purely inside each disjoint $\beta$-block, so **every** $d_{j\beta}$ ($j = 1, \dots, p-1$) is **strictly invariant** during the primal phase!
- Dual block-SVP on shifted block $[j\beta + 2, (j+1)\beta + 1]$ maximizes $\|b_{(j+1)\beta + 1}^*\|_2$ while preserving $d_{j\beta + 1}$ and $d_{(j+1)\beta + 1}$ —Wait: check the exact index! In Gama–Nguyen slide reduction, the primal blocks are $[j\beta+1, (j+1)\beta]$ and the dual blocks are $[j\beta + 2, (j+1)\beta + 1]$? Be careful with indices!
  - Dual block $j$ spans $[j\beta + 2, (j+1)\beta + 1]$ (or equivalently $[j\beta + 1 - \text{shift}]$): wait, let's check which $d$ decreases!
  - In a dual block $[a, b]$, dual SVP maximizes $\|b_b^*\|$, which **decreases** $d_{b-1} = d_b / \|b_b^*\|^2$!
  - For $d_{j\beta}$ to decrease, we need $b - 1 = j\beta \implies b = j\beta + 1$, so the dual block is $[(j-1)\beta + 2, \, j\beta + 1]$ (for $j = 1, \dots, p-1$)! YES!!
  - Double-check! For $j = 1$: dual block is $[2, \beta + 1]$, length $\beta$, last index $b = \beta + 1$, so $b - 1 = \beta$, and maximizing $\|b_{\beta+1}^*\|$ strictly decreases $d_\beta = d_{\beta+1} / \|b_{\beta+1}^*\|^2$!
  - And since $d_1, \dots, d_{\beta}$ are inside/before block $[2, \beta+1]$, $d_{(j-1)\beta}$ ($r < j$) and $d_{r\beta}$ ($r > j$) are untouched because the dual operation acts ONLY on $[ (j-1)\beta + 2, j\beta + 1 ]$, which does not cross any other multiple of $\beta$!
  - Therefore, every nontrivial $(1 + \varepsilon)$-dual step strictly decreases the integer $d_{j\beta}$ by factor $(1 + \varepsilon)^{-2}$, while leaving all other $d_{r\beta}$ ($r \ne j$) fixed!
  - Hence the positive integer $\Phi(B) = \prod_{j=1}^{p-1} d_{j\beta} \in \mathbb{Z}_{>0}$ decreases by factor at least $(1 + \varepsilon)^{-2}$ on every dual step, giving an **exact integer termination bound**
    $$\#(\text{dual updates}) \le \frac{\log \Phi(B^{(0)})}{2 \log(1 + \varepsilon)} = O\!\left(\frac{k^2}{\beta \varepsilon} \log N_0\right)$$
    without ANY real dynamical system!

**Truncated-Tail Generalization ([AggarwalEtAl2020](../data/bibliography.json)):** When $k = p\beta + r$ ($1 \le r < \beta$), appending the truncated tail block $[p\beta + 1, k]$ of rank $r < \beta$ (and running primal SVP on $[p\beta+1, k]$ plus a dual block $[(p-1)\beta+2, p\beta+1]$ and generalized tail coupling across $[p\beta - \beta + r + 1, k]$ per ALNS20) extends the exact integer potential $\Phi(B) = \prod_{j=1}^{p} d_{j\beta}$ to **every** $k \in \{1, \dots, n\}$ required by `RiscvPrefixCertificate`!

## 6. Comparative Trade-Off Matrix for Lean 4 + RV64IM Certification

| Criterion | Primal Terminating BKZ | Self-Dual BKZ (Neumaier Thm 3.4) | Truncated-Tail Slide Reduction |
|---|---|---|---|
| **Dual SVP + Dual Bézout needed?** | **No** (primal-only!) | Yes | Yes |
| **Termination proof mechanism** | Linear-tilted parabola + zero-drift martingale weight $w_i = i(k-i)$ | Symmetric parabola bit-defect contraction (Neumaier Thm 3.4) | Pure integer potential $\Phi(B) = \prod d_{j\beta} \in \mathbb{Z}_{>0}$ |
| **Tour / Oracle-call count** | $O\!\left(\frac{k^3}{\beta^2}\log\frac{k \log N_0}{\varepsilon}\right)$ tours | $O\!\left(\frac{k^2}{\beta^2}\log\frac{k \log N_0}{\varepsilon}\right)$ tours | $O\!\left(\frac{k^2}{\beta \varepsilon}\log N_0\right)$ dual updates ($\approx k$ fewer calls/block) |
| **Hermite factor $\gamma(k, \beta)$** | $\approx \gamma_\beta^{\frac{k-1}{2(\beta-1)} + O(\beta/k)}$ (tail penalty) | $(1+\varepsilon)\,\gamma_\beta^{\frac{k-1}{2(\beta-1)}}$ (exact Mordell) | $((1+\varepsilon)\gamma_\beta)^{\frac{k-\beta}{2(\beta-1)}}\gamma_\beta^{1/2}$ (exact Mordell) |
| **Handles arbitrary $1 \le k \le n$?** | Yes (native shrinking tail) | Yes (native, all blocks full $\beta$) | Yes via ALNS20 truncated tail |
| **RV64IM code size & proof footprint** | **Smallest binary** (no dual oracle) | Medium binary, **shortest convergence proof** | Medium binary, **purely integer termination** |
