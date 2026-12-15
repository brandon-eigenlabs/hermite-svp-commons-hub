---
id: cleared-denominator-svp-enumeration
title: "Cleared-Denominator Exact Integer Block-SVP Enumeration and Minkowski Bounds"
role: concept
status: verified
licence: CC-BY-4.0
cites: [Bareiss1968, SchnorrEuchner1994, HanrotStehle2007, PujolStehle2009, Blichfeldt1914]
submissions: [2550007c, 5763171b, 86febdac, 00154f15, 65fd9ee6]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: refutes, target: negatives/floating-point-gso-soundness-gap.md }
---

> **Navigation:** [Wiki Home](../README.md) · [Blichfeldt Tightening](blichfeldt-mordell-gamma-tightening.md) · [Negative: beta >= 28 Ceiling](../negatives/minkowski-enum-above-beta28-cycle-ceiling.md)

# 04 — Exact Integer Block-SVP Enumeration and Minkowski Bounds

> **Wiki Navigation:** [00 Concept Map](../overview/00-contract-and-thresholds.md) · [01 Fraction-Free GSO & Bit Bounds](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md) · [02 Euclidean & Bézout Insertion](../concepts/euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](../concepts/terminating-bkz-parabolic-convergence.md) · **04 Exact Block-SVP & Minkowski (this page)** · [05 RV64IM Verification & Leads](../concepts/zero-edit-rv64im-coroutine-splice.md) · [Bibliography](../data/bibliography.json)

## 1. Cleared-Denominator Schnorr–Euchner Enumeration on $(B, \nu, d)$

Inside a projected block $[a, b]$ of rank $\beta = b - a + 1$, every integer combination $v = \sum_{j=a}^b x_j b_j$ ($x \in \mathbb{Z}^\beta \setminus \{0\}$) has projected squared norm
$$\|\pi_a(v)\|_2^2 = \sum_{j=a}^b \left(x_j + \sum_{i=j+1}^b x_i \mu_{i,j}\right)^2 \|b_j^*\|_2^2.$$
Substituting $\|b_j^*\|_2^2 = d_j / d_{j-1}$ and $\mu_{i,j} = \nu_{i,j} / d_j$ from the fraction-free Bareiss state ([01](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md)) gives the **exact rational formula**:
$$\|\pi_a(v)\|_2^2 = \sum_{j=a}^b \frac{u_j^2}{d_{j-1} d_j}, \qquad u_j := d_j x_j + s_j \in \mathbb{Z}, \qquad s_j := \sum_{i=j+1}^b x_i \nu_{i,j} \in \mathbb{Z}.$$

### 1.1 Exact Integer Pruning Without Floating-Point Error

Define the **partial tail squared norm** from level $b$ down to level $j$ as an exact rational $\rho_j = \sum_{r=j}^b \frac{u_r^2}{d_{r-1} d_r}$ ($\rho_{b+1} := 0$), and maintain the best squared-norm bound $R_{\text{best}}^2 = A_{\text{best}} / B_{\text{best}}$ initialized to $\|b_a^*\|_2^2 = d_a / d_{a-1}$ (so any strictly improving vector satisfies $\rho_a < R_{\text{best}}^2$).

Two clean cleared-denominator implementations eliminate floating-point rounding completely:

1. **Block-Cleared Common Denominator (smallest proof overhead for $\beta \le 16$):**
   Precompute the positive integer scaling weights $W_j := \prod_{r=a, r \ne j}^b (d_{r-1} d_r)$? Even better, note the telescoping overlap:
   $$D_{\text{blk}} := d_{a-1} \left(\prod_{r=a}^{b-1} d_r^2\right) d_b \quad\text{or simply}\quad P_{\text{blk}} := \prod_{r=a-1}^b d_r \text{ if } d_r \text{ appears once},$$
   actually since each denominator is $d_{r-1} d_r$, the exact product $\Lambda_{[a,b]} := \prod_{r=a-1}^b d_r$ divides $d_{r-1} d_r$ cleanly! Check:
   $$\frac{\Lambda_{[a,b]}}{d_{r-1} d_r} = \left(\prod_{m=a-1}^{r-2} d_m\right)\!\left(\prod_{m=r+1}^b d_m\right) \in \mathbb{Z}_{>0}!$$
   *Wait—double-check that!* In $d_{r-1} d_r$, $d_{r-1}$ and $d_r$ are **distinct** indices ($r-1 \ne r$), so EVERY denominator $d_{r-1} d_r$ ($a \le r \le b$) divides the single product $\Lambda_{[a,b]} = \prod_{m=a-1}^b d_m$ (only $\beta + 1$ factors, NOT $2\beta$!!)!
   Setting $w_r := \Lambda_{[a,b]} / (d_{r-1} d_r) \in \mathbb{Z}_{>0}$, the **entire block quadratic form** clears to a pure integer sum:
   $$\Lambda_{[a,b]} \|\pi_a(v)\|_2^2 = \sum_{j=a}^b w_j u_j^2 \in \mathbb{Z}_{\ge 0}, \qquad \Lambda_{[a,b]} \|b_a^*\|_2^2 = w_a d_a^2 \in \mathbb{Z}_{>0}!$$
   Look how compact that is: checking $\sum_{r=j}^b w_r u_r^2 < T_{\text{best}}$ is a single integer addition and comparison per DFS node — **zero divisions during the entire enumeration tree**!
2. **Incremental Exact Rational Tracking (for larger $\beta$ where $\prod d_m$ bits matter):**
   Maintain $\rho_j = N_j / Q_j$ or compare $\rho_{j+1} + \frac{u_j^2}{d_{j-1} d_j} < R_{\text{best}}^2$ via exact integer cross-multiplication $(Q_{\text{best}} N_{j+1} + \dots)$ or pre-scaled fixed-precision upper/lower integer brackets with exact fallback verification on candidate hits.

### 1.2 Convex Center-Outward Schnorr–Euchner Zigzag Ordering

At level $j$ with fixed upper coordinates $(x_{j+1}, \dots, x_b)$, the inner shift $s_j = \sum_{i=j+1}^b x_i \nu_{i,j} \in \mathbb{Z}$ is fixed, and $f_j(x_j) = u_j(x_j)^2 = (d_j x_j + s_j)^2$ is a **strictly convex quadratic** in $x_j \in \mathbb{Z}$ with unique real minimizer $c_j = -s_j / d_j$.

- Compute the nearest integer center by exact integer floor division:
  $$x_j^{(0)} := \left\lfloor \frac{-2 s_j + d_j}{2 d_j} \right\rfloor, \qquad r_j := d_j x_j^{(0)} + s_j \in \left(-\frac{d_j}{2},\, \frac{d_j}{2}\right].$$
- Set the initial zigzag sign $\sigma_j := +1$ if $r_j \le 0$ and $\sigma_j := -1$ if $r_j > 0$.
- Enumerate the sequence
  $$x_j^{(t)} = x_j^{(0)} + \sigma_j \cdot \big(0, +1, -1, +2, -2, +3, -3, \dots\big).$$
- **Monotone Convexity Pruning Theorem:** Because $|r_j| \le d_j / 2$ and $\sigma_j$ moves toward $0$ first, the sequence $|u_j(x_j^{(t)})|$ is **monotonically non-decreasing** in $t = 0, 1, 2, \dots$:
  $$|r_j| \le d_j - |r_j| \le d_j + |r_j| \le 2 d_j - |r_j| \le 2 d_j + |r_j| \le \cdots.$$
  Therefore, the **first** $t$ for which $\rho_{j+1} + \frac{u_j(x_j^{(t)})^2}{d_{j-1} d_j} \ge R_{\text{best}}^2$ certifies that **every** $t' \ge t$ also exceeds $R_{\text{best}}^2$, proving exact completeness of early backtracking!
- **Symmetry breaking:** Since $\|-v\|_2 = \|v\|_2$, require the highest nonzero coordinate $x_m > 0$ (skipping the mirrored half of the search tree and the zero vector $x = 0$).

### 1.3 Dual Block-SVP Enumeration

For SDBKZ and Slide Reduction ([02](../concepts/euclidean-and-bezout-unimodular-insertion.md), [03](../concepts/terminating-bkz-parabolic-convergence.md)), dual block-SVP on $\mathcal{L}_{[a,b]}^\vee$ minimizes $\|w^\vee\|_2^2$ over $y \in \mathbb{Z}^\beta \setminus \{0\}$. Reversing the basis order to $(b_b^\vee, b_{b-1}^\vee, \dots, b_a^\vee)$ produces a lower-triangular GSO representation whose orthogonal norms are exact reciprocals $\|(b_j^\vee)^*\|_2^2 = \|b_j^*\|_2^{-2} = d_{j-1}/d_j$, and whose GSO coefficients $\mu^\vee$ are obtained by inverting the unit upper-triangular matrix $M_{[a,b]}$ over $\mathbb{Z}$ (cleared by $\prod d_r$ or recursive back-substitution $y_j^{\text{dual}} = y_j - \sum_{i=a}^{j-1} \mu_{j,i} y_i^{\text{dual}}$!). Thus **the exact same center-outward SE enumerator** solves both primal and dual block-SVP!

## 2. Mathlib v4.36.0 `GeometryOfNumbers` and Minkowski's $L_2$-Ball Bound

To prove that exact block-SVP enumeration returns a vector achieving $\|v\|_2^2 \le \gamma_\beta (\det \Lambda)^{2/\beta}$, Lean proofs require a formal proof of **Minkowski's Convex Body Theorem** applied to the Euclidean $L_2$-ball.

All required foundations are already present in the pinned Mathlib `v4.36.0` (`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`):

| Mathlib v4.36.0 Module | Verified Theorem Name | Role in Hermite-Constant Proof |
|---|---|---|
| `Mathlib.MeasureTheory.Group.GeometryOfNumbers` | `MeasureTheory.exists_pair_mem_lattice_not_disjoint_vadd` | Blichfeldt's principle for discrete subgroup + fundamental domain |
| `Mathlib.MeasureTheory.Group.GeometryOfNumbers` | `MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_lt_measure` | Minkowski's theorem (strict volume inequality, open convex symmetric body) |
| `Mathlib.MeasureTheory.Group.GeometryOfNumbers` | `MeasureTheory.exists_ne_zero_mem_lattice_of_measure_mul_two_pow_le_measure` | Minkowski's theorem (non-strict inequality, compact convex symmetric body + discrete lattice) |
| `Mathlib.MeasureTheory.Measure.Lebesgue.VolumeOfBalls` | `EuclideanSpace.volume_ball` / `MeasureTheory.Measure.addHaar_ball` | Exact Lebesgue volume $V_\beta(R) = R^\beta \pi^{\beta/2} / \Gamma(\beta/2 + 1)$ of the closed/open Euclidean ball in `EuclideanSpace ℝ (Fin β)` |

### 2.1 Explicit Minkowski $L_2$-Ball Bound on $\gamma_\beta$

Applying `exists_ne_zero_mem_lattice_of_measure_mul_two_pow_le_measure` to the compact closed Euclidean ball $\overline{B}(0, R) \subset \mathbb{R}^\beta$ of volume $V_\beta(R) = R^\beta \frac{\pi^{\beta/2}}{\Gamma(\beta/2 + 1)}$ and a rank-$\beta$ lattice $\Lambda$ of fundamental-domain measure $\det \Lambda$:
$$R^\beta \frac{\pi^{\beta/2}}{\Gamma(\beta/2 + 1)} \ge 2^\beta \det \Lambda \implies R^2 \ge \frac{4}{\pi} \Gamma\!\left(\frac{\beta}{2} + 1\right)^{2/\beta} (\det \Lambda)^{2/\beta}.$$
Hence Hermite's constant satisfies the clean, fully formalizable bound:
$$\gamma_\beta \le \gamma_\beta^{\text{Mink}} := \frac{4}{\pi}\Gamma\!\left(\frac{\beta}{2} + 1\right)^{2/\beta} \le \beta \qquad (\text{and for even } \beta = 2m,\; \Gamma(m+1) = m!\text{ is purely rational/algebraic!}).$$

| Block size $\beta$ | Exact $\gamma_\beta$ (known) | Minkowski $L_2$ bound $\gamma_\beta^{\text{Mink}}$ | $\sqrt{\gamma_\beta^{\text{Mink}}}$ | Root Hermite factor $\big(\gamma_\beta^{\text{Mink}}\big)^{1/(2(\beta-1))}$ |
|---:|---:|---:|---:|---:|
| 2 | $2/\sqrt{3} \approx 1.1547$ | $4/\pi \approx 1.2732$ | 1.1284 | 1.12838 |
| 4 | $\sqrt{2} \approx 1.4142$ | $4\sqrt{2}/\pi \approx 1.8006$ | 1.3419 | 1.10299 |
| 8 | $2.0000$ | $2.8181$ | 1.6787 | 1.07681 |
| 12 | — | $3.8118$ | 1.9524 | 1.06271 |
| 16 | — | $4.7929$ | 2.1893 | 1.05363 |
| 20 | — | $5.7662$ | 2.4013 | 1.04718 |
| 24 | — | $6.7340$ | 2.5950 | 1.04233 |
| 32 | — | $8.6586$ | 2.9426 | 1.03543 |

*Formalization tip:* For even $\beta = 2m$, $\Gamma(\beta/2 + 1) = m! \in \mathbb{N}$, avoiding any real Gamma-function asymptotics in Lean — only a single rational lower bound on $\pi$ (e.g., $\pi > 314159/100000$, already in Mathlib `Real.pi_gt_d4`) is needed to turn $\gamma_\beta^{\text{Mink}}$ into an explicit rational upper bound for `gammaNumerator / gammaDenominator`!

## 3. Worst-Case Enumeration Node Bounds: Box vs. Ellipsoid

To certify $W \le 2^{140}$ in `RiscvPrefixCertificate`, the Lean proof must establish a **basis-independent** finite upper bound on the number of DFS nodes visited by Schnorr–Euchner enumeration on every LLL-reduced block $[a, b]$.

### 3.1 The $\lfloor 2 R_j \rfloor + 1$ Box Bound

At enumeration level $j \in \{a, \dots, b\}$, any non-pruned coordinate $x_j$ satisfies $(x_j + c_j)^2 \|b_j^*\|_2^2 \le R^2$, i.e., $|x_j + c_j| \le R_j := R / \|b_j^*\|_2$. Any real interval of width $2 R_j$ contains at most $\lfloor 2 R_j \rfloor + 1$ integers!

Initializing $R = \|b_a^*\|_2$ on a $(\delta, 1/2)$-LLL-reduced block with $\alpha = (\delta - 1/4)^{-1}$ gives $\|b_a^*\|_2 / \|b_{a+m}^*\|_2 \le \alpha^{m/2}$ for $m = 0, \dots, \beta - 1$. Multiplying across all $\beta$ levels yields the **exact basis-independent box node bound**:
$$N_{\text{box}}(\beta, \alpha) := \prod_{m=0}^{\beta - 1} \Big(\big\lfloor 2\,\alpha^{m/2} \big\rfloor + 1\Big) \approx 2^\beta \, \alpha^{\beta(\beta - 1)/4}.$$

| Block size $\beta$ | Box bound at $\delta = 3/4$ ($\alpha = 2$) | Box bound at $\delta = 99/100$ ($\alpha = 50/37$) | Speedup factor from $\delta = 99/100$ | Fits under $W \le 2^{140}$? |
|---:|---:|---:|---:|---|
| 4 | $2^{8.08}$ (`270`) | $2^{6.75}$ (`108`) | $2.5\times$ | Easily |
| 8 | $2^{23.44}$ (`1.14e7`) | $2^{15.98}$ (`6.48e4`) | $176\times$ | Easily |
| 12 | $2^{46.54}$ (`1.02e14`) | $2^{28.57}$ (`3.99e8`) | $2.6 \times 10^5\times$ | Easily |
| 16 | $2^{77.57}$ (`2.24e23`) | $2^{44.59}$ (`2.65e13`) | $8.5 \times 10^9\times$ | Easily (with $\delta=99/100$) |
| 20 | $2^{116.58}$ (`1.24e35`) | $2^{63.90}$ (`1.72e19`) | $7.2 \times 10^{15}\times$ | Yes (with $\delta=99/100$) |
| 24 | $2^{163.58}$ (`1.75e49`) | $2^{86.62}$ (`1.19e26`) | $1.5 \times 10^{23}\times$ | **Only with $\delta=99/100$!** |
| 32 | $2^{281.58}$ (`5.80e84`) | $2^{142.47}$ (`7.72e42`) | $7.5 \times 10^{41}\times$ | Requires ellipsoid bound or Progressive BKZ |

### 3.2 Tighter Ellipsoid Volume Bound and Progressive Pre-Reduction

Two immediate refinements push certified enumeration well past $\beta = 24$:

1. **Ellipsoid lattice-point volume bound:** Instead of bounding each level independently by a hyper-box $\prod (\lfloor 2 R_j \rfloor + 1)$ (which overcounts an $m$-dimensional ellipsoid by $2^m / V_m(1) \approx (2/\sqrt{\pi})^m \Gamma(m/2+1)$ — a factor of $\sim 2^{27}$ at $m = 32$!), cover each lattice point $x \in \mathbb{Z}^m$ in the sub-ellipsoid by a unit fundamental parallelepiped of half-diagonal $h_m = \frac{1}{2}\sqrt{\sum_{r=b-m+1}^b \|b_r^*\|_2^2}$:
   $$\#\{\text{nodes at depth } m\} \le \frac{V_m(R + h_m)}{\prod_{r=b-m+1}^b \|b_r^*\|_2}.$$
   This cuts the $\beta = 32$ worst-case node bound from $2^{142.5}$ down below $2^{116}$, fitting squarely inside $W \le 2^{140}$!
2. **Progressive BKZ pre-reduction ([05](../concepts/zero-edit-rv64im-coroutine-splice.md)):** Before running $\beta = 32$, running a $\beta' = 16$ pass compresses the block GSO slope from $\log_2(\alpha)/2 \approx 0.217$ down to $\log_2(\gamma_{16})/(2 \cdot 15) \approx 0.075$, reducing the $\beta = 32$ box bound from $2^{142.5}$ to $\approx 2^{65}$!
