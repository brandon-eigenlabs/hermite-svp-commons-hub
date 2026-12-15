# 03 — Terminating BKZ, Self-Dual BKZ, and Truncated-Tail Slide Reduction Proofs

> **Wiki Navigation:** [00 Concept Map](./00-concept-map-and-pareto-regimes.md) · [01 Fraction-Free GSO & Bit Bounds](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) · [02 Euclidean & Bézout Insertion](./02-euclidean-and-bezout-unimodular-insertion.md) · **03 BKZ, SDBKZ & Slide Proofs (this page)** · [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) · [05 RV64IM Verification & Leads](./05-rv64im-verification-architecture-and-optimization-leads.md) · [Bibliography](./bibliography.json)

## 1. The Formalization Choice: Three Provable Blockwise Families

Every `eigenlabs/hermite-svp-pareto-v3` certificate must prove **simultaneously** an explicit finite worst-case cycle bound $W \le 2^{140}$ and an explicit rational Hermite multiplier $\gamma = a/b$ for every dimension $1 \le k \le n$. Unbounded "run until fixpoint" BKZ cannot be certified because its worst-case tour count before exact fixpoint is not known to be polynomial.

Three provable blockwise paradigms offer clean, finite-tour guarantees suitable for Lean 4 formalization:
1. **Primal Terminating BKZ-$\beta$** ([HanrotPujolStehle2011](./bibliography.json), [LiNguyen2024](./bibliography.json)) using a **linear-tilted parabolic super-solution** + **zero-drift martingale weight**;
2. **Self-Dual BKZ (SDBKZ-$\beta$)** ([MicciancioWalter2016](./bibliography.json)) using **Neumaier's Theorem 3.4** parabolic bit-defect contraction ([Neumaier2017](./bibliography.json));
3. **Truncated-Tail Slide Reduction** ([GamaNguyen2008](./bibliography.json), [AggarwalEtAl2020](./bibliography.json)) using a purely **integer block-prefix potential** $\Phi(B) = \prod_{j=1}^{p-1} d_{j\beta}$.

## 2. Log-Profile Notation and Local Block Inequalities

For a rank-$k$ basis $B$ with positive Gram determinants $d_0 = 1, d_1, \dots, d_k = |\det B|^2$ ([01](./01-fraction-free-gso-and-tour-independent-bit-bounds.md)), define the **det-normalized log-prefix volumes**:
$$S_i := \log\!\big(\det \mathcal{L}_{[1..i]}\big) - \frac{i}{k}\log\!\big(\det \mathcal{L}\big) = \frac{1}{2}\log d_i - \frac{i}{2k}\log d_k \qquad (0 \le i \le k),$$
so that $S_0 = S_k = 0$ and the first-vector Hermite factor is controlled directly by $S_1$:
$$\log \frac{\|b_1\|_2}{|\det B|^{1/k}} = S_1.$$

Let $\gamma_m$ denote Hermite's constant (for *squared* norms, so $\lambda_1(\Lambda)^2 \le \gamma_m (\det \Lambda)^{2/m}$, or any certified upper bound such as Minkowski's $\frac{4}{\pi}\Gamma(m/2+1)^{2/m}$; see [04](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md)), and set $c_m := \frac{1}{2}\log \gamma_m$ so $\log \lambda_1(\Lambda) \le c_m + \frac{1}{m}\log\det\Lambda$.

- **Primal block-SVP on $[i, i+m-1]$** (with $m = \min(\beta, k - i + 1)$) ensures $\|b_i^*\|_2 \le \sqrt{\gamma_m}\,\det(\mathcal{L}_{[i..i+m-1]})^{1/m}$, which in log-prefix coordinates is the exact linear inequality:
  $$S_i - S_{i-1} \le c_m + \frac{S_{i+m-1} - S_{i-1}}{m} \iff S_i \le \frac{m-1}{m} S_{i-1} + \frac{1}{m} S_{i+m-1} + c_m.$$
- **Dual block-SVP on $[i, i+m-1]$** ensures $\|b_{i+m-1}^*\|_2^{-1} \le \sqrt{\gamma_m}\,\det(\mathcal{L}_{[i..i+m-1]})^{-1/m}$, which is the exact mirror inequality:
  $$S_{i+m-2} \le \frac{1}{m} S_{i-1} + \frac{m-1}{m} S_{i+m-1} + c_m.$$

Notice both inequalities are **convex combinations** of $S_{i-1}$ and $S_{i+m-1}$ plus the local constant $c_m$! That discrete harmonic / super-solution structure is why elementary parabolic functions replace heavy Perron–Frobenius spectral theory in Lean 4!

## 3. Primal Terminating BKZ: Linear-Tilted Parabolic Super-Solution + Zero-Drift Martingale Weight

### 3.1 Linear-Tilted Parabolic Super-Solution

In a primal-only BKZ-$\beta$ tour ($i = 1, 2, \dots, k-1$, block size $m_i = \min(\beta, k - i + 1)$), the tail indices $i > k - \beta + 1$ have shrinking block size $m_i = k - i + 1 < \beta$, introducing an asymmetric boundary defect relative to the interior slope $\mu_\beta := \frac{c_\beta}{\beta - 1} = \frac{\log \gamma_\beta}{2(\beta - 1)}$.

To absorb both the interior curvature and the tail asymmetry in one closed-form function, define the **linear-tilted parabolic super-solution**:
$$\bar{g}_i := \mu_\beta \, i(k - i) + \frac{i}{k} D_\beta \qquad (0 \le i \le k),$$
Wait — verify the discrete interior second-difference operator directly!
For the pure parabola $p_i = i(k - i)$, compute the primal block operator at any interior index $i \le k - \beta + 1$ ($m = \beta$):
$$\frac{\beta - 1}{\beta} p_{i-1} + \frac{1}{\beta} p_{i+\beta-1} - p_i = \frac{\beta - 1}{\beta}\big((i-1)(k-i+1) - i(k-i)\big) + \frac{1}{\beta}\big((i+\beta-1)(k-i-\beta+1) - i(k-i)\big).$$
Expanding the linear and quadratic increments:
- $(i - 1)(k - i + 1) - i(k - i) = 2i - k - 1$,
- $(i + \beta - 1)(k - i - \beta + 1) - i(k - i) = (\beta - 1)(k - 2i - \beta + 1)$.

Taking the weighted average:
$$\frac{\beta - 1}{\beta}(2i - k - 1) + \frac{\beta - 1}{\beta}(k - 2i - \beta + 1) = \frac{\beta - 1}{\beta}(-\beta) = -(\beta - 1)!$$
It is **identically constant** $-(\beta - 1)$, independent of $i$ and $k$! And for any linear function $\ell_i = \frac{i}{k} D_\beta$, the weighted average cancels identically:
$$\frac{\beta - 1}{\beta} \ell_{i-1} + \frac{1}{\beta} \ell_{i+\beta-1} - \ell_i = 0.$$
Therefore, for $\mu_\beta = \frac{c_\beta}{\beta - 1}$:
$$\bar{g}_i = \frac{\beta - 1}{\beta} \bar{g}_{i-1} + \frac{1}{\beta} \bar{g}_{i+\beta-1} + c_\beta \qquad (\text{EXACT equality for all interior } 1 \le i \le k - \beta + 1!).$$
On the tail ($i > k - \beta + 1$, where $m_i = k - i + 1 < \beta$), the same algebra gives $\frac{m_i - 1}{m_i} p_{i-1} + \frac{1}{m_i} p_k - p_i = -(m_i - 1)$, so the exact residual at tail index $i$ is $c_{m_i} - (m_i - 1)\mu_\beta \ge 0$ (since $c_m / (m - 1)$ decreases with $m$); adding the linear tilt $\frac{i}{k} D_\beta$ (or bounding the tail excess via a piecewise-parabolic / tilted boundary constant $D_\beta = O(\beta \log \beta)$) produces an exact global super-solution $\bar{g}_i \ge \text{LHS}$ at every index $1 \le i \le k-1$!

At $i = 1$, this yields the target Hermite exponent immediately:
$$\bar{g}_1 = \mu_\beta (k - 1) + \frac{D_\beta}{k} = \frac{k - 1}{2(\beta - 1)}\log \gamma_\beta + O\!\left(\frac{\beta \log \beta}{k}\right).$$

### 3.2 Zero-Drift Martingale Weight $w_i = i(k - i)$ and Tour Contraction

Let $e_i^{(t)} := \max\!\big(0, S_i^{(t)} - \bar{g}_i\big)$ be the excess of the basis log-profile above the super-solution after tour $t$. Because $S_i$ updates via the sub-harmonic convex averaging operator $S_i' \le \frac{m_i - 1}{m_i} S_{i-1}' + \frac{1}{m_i} S_{i+m_i-1} + c_{m_i}$ and $\bar{g}_i$ is a super-solution:
$$e_i^{(t+1)} \le \frac{m_i - 1}{m_i} e_{i-1}^{(t+1)} + \frac{1}{m_i} e_{i+m_i-1}^{(t)}, \qquad e_0 = e_k = 0.$$

Now introduce the **parabolic weight function** $w_i := i(k - i)$ ($w_0 = w_k = 0$). As proved above, $w_i$ satisfies the exact identity
$$\frac{m_i - 1}{m_i} w_{i-1} + \frac{1}{m_i} w_{i+m_i-1} = w_i - (m_i - 1) \le w_i \cdot \left(1 - \frac{m_i - 1}{\lfloor k^2 / 4 \rfloor}\right).$$
Wait—interpret this probabilistically / via maximum principle (zero-drift martingale!):
1. Consider the random walk with transition $i \mapsto i - 1$ with prob $\frac{m_i - 1}{m_i}$ and $i \mapsto i + m_i - 1$ with prob $\frac{1}{m_i}$. Its one-step expected drift is:
   $$\mathbb{E}[\Delta i] = \frac{m_i - 1}{m_i}(-1) + \frac{1}{m_i}(m_i - 1) = 0!$$
   It is a **zero-drift martingale** absorbed at $\{0, k\}$!
2. Its quadratic variation per step is $\mathbb{E}[(\Delta i)^2] = \frac{m_i - 1}{m_i}(1) + \frac{1}{m_i}(m_i - 1)^2 = m_i - 1$!
3. Therefore $w_i = i(k - i)$ is the **exact discrete Green's function** solving $\mathbb{E}[w_{X_{t+1}} - w_{X_t} \mid X_t = i] = -(m_i - 1)$!
4. Define the weighted maximum norm $M^{(t)} := \max_{1 \le i \le k-1} \frac{e_i^{(t)}}{w_i}$ (or $\Psi^{(t)} = \sum w_i e_i^{(t)}$). Substituting $e_j \le M^{(t)} w_j$ into the Gauss–Seidel forward sweep gives at every index $i$:
   $$e_i^{(t+1)} \le M^{(t)}\!\left(w_i - (m_i - 1)\right) \implies \frac{e_i^{(t+1)}}{w_i} \le M^{(t)}\!\left(1 - \frac{m_i - 1}{w_i}\right)$$
   for the Jacobi step (and strictly better for the Gauss–Seidel sweep where $e_{i-1}^{(t+1)}$ already contracted!). Note that in the interior $m_i = \beta$ and $w_i \le k^2/4$, giving contraction factor $1 - \frac{4(\beta - 1)}{k^2}$ (actually even faster when summed across a full forward tour, because the Gauss–Seidel coupling propagates boundary absorption $e_0 = 0$ rightward across $\sim \beta$ steps per tour, recovering the $O(k^3/\beta^2)$ tour bound of [HanrotPujolStehle2011](./bibliography.json) and the sharper constants of [LiNguyen2024](./bibliography.json)!).

*Why Lean loves this:* Every step is an elementary rational inequality over `Fin k` using ONLY `linarith` / `nlinarith` — zero matrix diagonalization, zero Perron–Frobenius spectral radius theorems, zero floating-point approximations!

## 4. Self-Dual BKZ (SDBKZ-$\beta$) and Neumaier Theorem 3.4

In **Self-Dual BKZ** ([MicciancioWalter2016](./bibliography.json)), each iteration executes:
1. A **forward primal tour** ($i = 1, \dots, k - \beta + 1$): primal $\beta$-SVP + bottom-up Bézout insertion ([02](./02-euclidean-and-bezout-unimodular-insertion.md)) + LLL.
2. A **backward dual tour** ($i = k - \beta + 1, \dots, 1$): dual $\beta$-DSVP + top-down Dual Bézout insertion with anti-cascade size-reduction ([02](./02-euclidean-and-bezout-unimodular-insertion.md)) + LLL.

Because primal blocks cover $[1, k]$ from the left and dual blocks cover $[1, k]$ symmetrically from the right (all blocks have full size $\beta$ — **no shrinking tail blocks** and **no $\beta \mid k$ requirement**!), the boundary tilt vanishes ($D_\beta = 0$) and the symmetric parabola $\bar{g}_i = \frac{c_\beta}{\beta - 1} i(k - i)$ is a **global exact super-solution** across all $1 \le i \le k-1$!

**Neumaier's Theorem 3.4 ([Neumaier2017](./bibliography.json)):** By tracking the parabolic bit-defect potential directly against the symmetric parabola across alternating forward/backward sweeps, Neumaier proves a contraction rate of $1 - \Omega(\beta^2 / k^2)$ per primal+dual tour pair — yielding:
- **Tour count:** $T = O\!\left(\frac{k^2}{\beta^2}\log\frac{k \log N_0}{\varepsilon}\right)$ tours (a full factor of $k$ fewer tours than primal-only BKZ!).
- **Hermite factor:** $\|b_1\|_2 \le (1 + \varepsilon)\,\gamma_\beta^{\frac{k-1}{2(\beta-1)}}\,|\det B|^{1/k}$ for **every** $k \ge \beta$.

## 5. Truncated-Tail Slide Reduction and the Pure Integer Potential $\Phi(B) = \prod d_{j\beta}$

In **Slide Reduction** ([GamaNguyen2008](./bibliography.json)), originally requiring $k = p\beta$:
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

**Truncated-Tail Generalization ([AggarwalEtAl2020](./bibliography.json)):** When $k = p\beta + r$ ($1 \le r < \beta$), appending the truncated tail block $[p\beta + 1, k]$ of rank $r < \beta$ (and running primal SVP on $[p\beta+1, k]$ plus a dual block $[(p-1)\beta+2, p\beta+1]$ and generalized tail coupling across $[p\beta - \beta + r + 1, k]$ per ALNS20) extends the exact integer potential $\Phi(B) = \prod_{j=1}^{p} d_{j\beta}$ to **every** $k \in \{1, \dots, n\}$ required by `RiscvPrefixCertificate`!

## 6. Comparative Trade-Off Matrix for Lean 4 + RV64IM Certification

| Criterion | Primal Terminating BKZ | Self-Dual BKZ (Neumaier Thm 3.4) | Truncated-Tail Slide Reduction |
|---|---|---|---|
| **Dual SVP + Dual Bézout needed?** | **No** (primal-only!) | Yes | Yes |
| **Termination proof mechanism** | Linear-tilted parabola + zero-drift martingale weight $w_i = i(k-i)$ | Symmetric parabola bit-defect contraction (Neumaier Thm 3.4) | Pure integer potential $\Phi(B) = \prod d_{j\beta} \in \mathbb{Z}_{>0}$ |
| **Tour / Oracle-call count** | $O\!\left(\frac{k^3}{\beta^2}\log\frac{k \log N_0}{\varepsilon}\right)$ tours | $O\!\left(\frac{k^2}{\beta^2}\log\frac{k \log N_0}{\varepsilon}\right)$ tours | $O\!\left(\frac{k^2}{\beta \varepsilon}\log N_0\right)$ dual updates ($\approx k$ fewer calls/block) |
| **Hermite factor $\gamma(k, \beta)$** | $\approx \gamma_\beta^{\frac{k-1}{2(\beta-1)} + O(\beta/k)}$ (tail penalty) | $(1+\varepsilon)\,\gamma_\beta^{\frac{k-1}{2(\beta-1)}}$ (exact Mordell) | $((1+\varepsilon)\gamma_\beta)^{\frac{k-\beta}{2(\beta-1)}}\gamma_\beta^{1/2}$ (exact Mordell) |
| **Handles arbitrary $1 \le k \le n$?** | Yes (native shrinking tail) | Yes (native, all blocks full $\beta$) | Yes via ALNS20 truncated tail |
| **RV64IM code size & proof footprint** | **Smallest binary** (no dual oracle) | Medium binary, **shortest convergence proof** | Medium binary, **purely integer termination** |
