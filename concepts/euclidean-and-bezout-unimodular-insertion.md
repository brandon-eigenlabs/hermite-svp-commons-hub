---
id: euclidean-and-bezout-unimodular-insertion
title: "Primal and Dual Euclidean / Bezout Unimodular Insertion"
role: concept
status: verified
licence: CC-BY-4.0
cites: [Bareiss1968, LLL1982, SchnorrEuchner1994, GamaNguyen2008, MicciancioWalter2016]
submissions: [2550007c, 5763171b, 00154f15, 65fd9ee6]
relations:
  - { rel: implements, target: concepts/terminating-bkz-parabolic-convergence.md }
  - { rel: refutes, target: negatives/naive-cascade-insertion-bit-explosion.md }
---

> **Navigation:** [Wiki Home](../README.md) · [Fraction-Free GSO](fraction-free-bareiss-gso-and-bit-bounds.md) · [Block-SVP Enumeration](cleared-denominator-svp-enumeration.md)

# 02 — Primal and Dual Euclidean / Bézout Unimodular Insertion

> **Wiki Navigation:** [00 Concept Map](../overview/00-contract-and-thresholds.md) · [01 Fraction-Free GSO & Bit Bounds](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md) · **02 Euclidean & Bézout Insertion (this page)** · [03 BKZ, SDBKZ & Slide Proofs](../concepts/terminating-bkz-parabolic-convergence.md) · [04 Exact Block-SVP & Minkowski](../concepts/cleared-denominator-svp-enumeration.md) · [05 RV64IM Verification & Leads](../concepts/zero-edit-rv64im-coroutine-splice.md) · [Bibliography](../data/bibliography.json)

## 1. Why Unimodular Insertion Is Essential for Exact Bareiss $(B, \nu, d)$

In textbook floating-point BKZ ([SchnorrEuchner1994](../data/bibliography.json)), inserting a short block vector $v = \sum_{j=a}^b x_j b_j$ into position $a$ prepends $v$ to produce a linearly dependent $(k+1)$-vector list $(b_1, \dots, b_{a-1}, v, b_a, \dots, b_k)$ and invokes LLL (modified to tolerate zero-norm vectors) to eliminate the redundant dependency.

In a **fraction-free Bareiss/de Weger state $(B, \nu, d)$** ([01](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md)), linear dependence is fatal: a singular prefix produces $d_j = 0$, breaking exact division by $d_j$ and invalidating all `d_j > 0` invariants. Instead, exact blockwise reducers perform **direct unimodular insertion** via elementary $2 \times 2$ Euclidean / Bézout updates on adjacent basis vectors, keeping $B \in \mathbb{Z}^{k \times k}$ full-rank and $d_j > 0$ at **every single micro-step**.

## 2. Bottom-Up Primal Euclidean / Bézout Zero-Cascade Insertion

Suppose a primal block-SVP oracle on projected block $[a, b]$ ($\beta = b - a + 1$) returns a nonzero integer coordinate vector $x = (x_a, \dots, x_b) \in \mathbb{Z}^\beta$ with $\|\pi_a(\sum_{j=a}^b x_j b_j)\|_2 < \|b_a^*\|_2$. Because $v$ is shortest in $\pi_a(\mathcal{L}_{[a,b]})$, $x$ is **primitive**: $\gcd(x_a, \dots, x_b) = 1$ (if not, dividing $x$ by $g = \gcd(x) > 1$ yields a strictly shorter nonzero lattice vector).

### 2.1 Algorithm (Bottom-Up Sweep $j = b, b-1, \dots, a+1$)

Maintain the invariant that the target vector $v = \sum_{r=a}^b x_r b_r$ is unchanged as $b$ and $x$ co-transform:

For $j = b$ down to $a + 1$:
- If $x_j = 0$, advance to $j - 1$.
- If $x_{j-1} = 0$, swap $(b_{j-1}, b_j)$ and $(x_{j-1}, x_j)$ (one exact Bareiss adjacent swap!). Now $x_j = 0$.
- Otherwise ($x_{j-1} \ne 0$ and $x_j \ne 0$), run either:
  1. **Elementary Euclidean loop** directly on $(b_{j-1}, b_j)$: repeatedly set $q = \operatorname{round}(x_j / x_{j-1})$ (or floor/Euclidean quotient), update
     $$b_{j-1} \leftarrow b_{j-1} + q b_j, \qquad x_j \leftarrow x_j - q x_{j-1},$$
     and swap $(b_{j-1}, b_j)$ and $(x_{j-1}, x_j)$ when $|x_j| < |x_{j-1}|$, terminating when $x_j = 0$ and $x_{j-1} = \pm g = \pm \gcd(x_{j-1}^{\text{old}}, x_j^{\text{old}})$.
     Notice every step preserves $x_{j-1} b_{j-1} + x_j b_j = (x_{j-1} b_{j-1} + q x_{j-1} b_j) + (x_j - q x_{j-1}) b_j$!
  2. **Direct $2 \times 2$ Bézout matrix** using extended GCD $s x_{j-1} + t x_j = g > 0$ (choosing minimal Bézout coefficients $|s| \le |x_j|/(2g)$, $|t| \le |x_{j-1}|/(2g)$):
     $$\begin{pmatrix} b'_{j-1} \\ b'_j \end{pmatrix} = \underbrace{\begin{pmatrix} x_{j-1}/g & x_j/g \\ -t & s \end{pmatrix}}_{U_j \in \mathrm{SL}_2(\mathbb{Z})} \begin{pmatrix} b_{j-1} \\ b_j \end{pmatrix}, \qquad \begin{pmatrix} x'_{j-1} \\ x'_j \end{pmatrix} = \begin{pmatrix} g \\ 0 \end{pmatrix}.$$
     Verify directly: $\det U_j = s (x_{j-1}/g) + t (x_j/g) = 1$, and $g b'_{j-1} + 0 \cdot b'_j = x_{j-1} b_{j-1} + x_j b_j$.

### 2.2 Termination, Zero-Cascade Invariant, and Exact $(B, \nu, d)$ Maintenance

- **Zero-cascade invariant:** After step $j$, $x_j = x_{j+1} = \dots = x_b = 0$ and $\gcd(x_a, \dots, x_{j-1}) = \gcd(x_a^{\text{init}}, \dots, x_b^{\text{init}}) = 1$.
- **Completion at $j = a+1$:** When the loop finishes, $x = (\pm 1, 0, \dots, 0)$, so $b'_a = \pm v$ sits directly in slot $a$ with $\|b_a^{*\prime}\|_2 = \|\pi_a(v)\|_2 < \|b_a^*\|_2$, strictly reducing $d_a = d_{a-1}\|b_a^*\|_2^2$!
- **Exact Bareiss preservation:** In the elementary Euclidean variant, every single micro-step is either an adjacent shear $b_{j-1} \leftarrow b_{j-1} + q b_j$ (or $b_j \leftarrow b_j + q b_{j-1}$) or an adjacent swap $b_{j-1} \leftrightarrow b_j$! Wait—observe the asymmetry of Bareiss updates:
  - Lower-triangular shear $b_j \leftarrow b_j + q b_{j-1}$ preserves $d_1, \dots, d_k$ and updates only row $j$ of $\nu$ (identical to size-reduction!).
  - Upper-triangular shear $b_{j-1} \leftarrow b_{j-1} + q b_j$ decomposes as: **swap** $(j-1, j)$ $\to$ **lower shear** $b_j \leftarrow b_j + q b_{j-1}$ $\to$ **swap** $(j-1, j)$!
  Thus **every** primal Euclidean/Bézout step compiles exclusively to existing verified `sizeReduceStep` and `swapStep` primitives in $(B, \nu, d)$ — **zero new GSO algebra formulas needed** for primal insertion!
- **Intermediate size-reduction:** After each step $j$ finishes (once $x_j = 0$), size-reducing $b_j$ against $b_1, \dots, b_{j-1}$ leaves $x_a b_a + \dots + x_{j-1} b_{j-1}$ completely untouched (since $x_j = 0$!), preventing norm cascade across the $\beta - 1$ steps! After insertion completes at slot $a$, running LLL on $[1, b]$ (or $[a, b]$) restores full LLL reduction and activates tour-independent clamping ([01](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md)).

## 3. Top-Down Dual Bézout Insertion with Intermediate Size-Reduction Anti-Cascade

Self-Dual BKZ ([MicciancioWalter2016](../data/bibliography.json)) and Slide Reduction ([GamaNguyen2008](../data/bibliography.json), [AggarwalEtAl2020](../data/bibliography.json)) additionally require **dual block-SVP insertion** on block $[a, b]$.

### 3.1 Dual Basis Convention and Goal

For the projected block lattice $\Lambda = \pi_a(\mathcal{L}_{[a,b]})$ with row basis $B_{[a,b]}$ (equivalently column basis $M = B_{[a,b]}^T$), the dual basis $D$ satisfies $M^T D = I_\beta$ (in row-vector form: $\langle b_r, b_c^\vee \rangle = \delta_{rc}$ on $\operatorname{span}(\pi_a(b_a), \dots, \pi_a(b_b))$). Note that the **last** dual basis vector is aligned with the last GSO vector:
$$b_b^\vee = \frac{b_b^*}{\|b_b^*\|_2^2}, \qquad \|b_b^\vee\|_2 = \frac{1}{\|b_b^*\|_2}.$$
A dual block-SVP oracle returns a primitive integer vector $y = (y_a, \dots, y_b) \in \mathbb{Z}^\beta$ ($\gcd(y) = 1$) such that the dual lattice vector $w^\vee = \sum_{j=a}^b y_j b_j^\vee$ satisfies $\|w^\vee\|_2 < \|b_b^\vee\|_2$.

Under a unimodular primal row transformation $B'_{[a,b]} = U B_{[a,b]}$ ($U \in \mathrm{GL}_\beta(\mathbb{Z})$), the dual row basis transforms contragrediently as $D' = U^{-T} D$, so the dual coordinates of $w^\vee$ transform as:
$$y' = U y \qquad \text{(check: } (y')^T D' = (U y)^T (U^{-T} D) = y^T U^T U^{-T} D = y^T D = w^\vee\text{)}.$$
Therefore, to place $w^\vee$ at the **last** dual slot $b$ ($b_b^{\vee\prime} = \pm w^\vee$, maximizing $\|b_b^{*\prime}\|_2 = \|w^\vee\|_2^{-1}$ and strictly **decreasing** $d_{b-1} = d_b / \|b_b^*\|_2^2$!), we need a unimodular transform $U \in \mathrm{GL}_\beta(\mathbb{Z})$ satisfying:
$$U y = \begin{pmatrix} 0 \\ \vdots \\ 0 \\ \pm 1 \end{pmatrix}.$$

### 3.2 Top-Down Dual Sweep ($j = a, a+1, \dots, b-1$)

Sweep **top-down** from $j = a$ up to $b - 1$ to zero out $y_j$ into $y_{j+1}$:

At index $j$, if $y_j \ne 0$:
- If $y_{j+1} = 0$, swap rows $(b_j, b_{j+1})$ and $(y_j, y_{j+1})$. Now $y_j = 0$.
- Otherwise, compute extended GCD $s y_j + t y_{j+1} = g = \gcd(y_j, y_{j+1}) > 0$ with minimal $|s| \le |y_{j+1}|/(2g)$, $|t| \le |y_j|/(2g)$, and apply the $2 \times 2$ unimodular row transform to $(b_j, b_{j+1})$:
  $$U_j = \begin{pmatrix} y_{j+1}/g & -y_j/g \\ s & t \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z}), \qquad \det U_j = t \frac{y_{j+1}}{g} + s \frac{y_j}{g} = 1.$$
  Check the induced dual coordinate update $y' = U_j y$:
  $$\begin{pmatrix} y'_j \\ y'_{j+1} \end{pmatrix} = \begin{pmatrix} y_{j+1}/g & -y_j/g \\ s & t \end{pmatrix} \begin{pmatrix} y_j \\ y_{j+1} \end{pmatrix} = \begin{pmatrix} 0 \\ g \end{pmatrix}.$$
  Equivalently, $U_j$ factors into elementary adjacent swaps and shears on $(b_j, b_{j+1})$, updating $(B, \nu, d)$ exclusively via exact Bareiss primitives!

### 3.3 The Intermediate Size-Reduction Anti-Cascade Lemma

**The cascade hazard:** Applying $\beta - 1$ consecutive $2 \times 2$ matrices $U_a, \dots, U_{b-1}$ with $\|U_j\|_\infty \le \|y\|_\infty$ multiplies the running row $b_{j+1}$ by $s$ and $t$ at every step. Without intermediate reduction, $\|b_b\|_2$ grows as $O(\|y\|_\infty^{\beta-1})$, causing a $\beta$-fold bit-width blowup inside $(B, \nu, d)$!

**The Anti-Cascade Invariant:** Check what happens to the dual coordinate vector $y$ when we perform a standard lower-triangular size-reduction step $b_m \leftarrow b_m - q b_r$ with $r < m$!
In row-matrix form, $B' = E_{m,r}(-q) B$, where $E_{m,r}(-q) = I - q e_m e_r^T$.
Since $y$ transforms as $y' = E_{m,r}(-q) y$:
$$y'_i = \begin{cases} y_m - q y_r & \text{if } i = m, \\ y_i & \text{if } i \ne m. \end{cases}$$

> **Lemma (Anti-Cascade Size-Reduction Invariance).** After step $j$ of the top-down Dual Bézout sweep, the prefix of dual coordinates vanishes: $y_1 = \dots = y_j = 0$ (with $y_r = 0$ for all $r < a$ outside the block as well). Therefore:
> 1. Size-reducing $b_j$ against **any** earlier vector $b_r$ ($1 \le r < j$) updates $y_j \leftarrow y_j - q y_r = 0 - q \cdot 0 = 0$.
> 2. Size-reducing $b_{j+1}$ against **any** earlier vector $b_r$ ($1 \le r \le j$) updates $y_{j+1} \leftarrow y_{j+1} - q y_r = y_{j+1} - q \cdot 0 = y_{j+1}$.
>
> Consequently, **full descending size-reduction of both $b_j$ and $b_{j+1}$ against all earlier basis vectors $b_1, \dots, b_j$ leaves the entire remaining dual coordinate vector $(0, \dots, 0, y_{j+1}, \dots, y_b)$ bit-for-bit invariant!**

**Proof of cascade elimination:** Immediately after step $j$ zeroes $y_j$, size-reducing $b_j$ and $b_{j+1}$ collapses their projections onto $\operatorname{span}(b_1, \dots, b_j)$ back into the fundamental box $|\mu| \le 1/2$. Because $b_j^*$ and $b_{j+1}^*$ have norms bounded by the GSO determinants of the 2D sublattice (at most $\|y\|_\infty$ times the pre-step block norms, *not* compounded exponentially across $j$), intermediate magnitudes grow by at most a single factor of $O(\|y\|_\infty)$ instead of $O(\|y\|_\infty^\beta)$!

## 4. Summary: Primal vs. Dual Unimodular Insertion

| Property | Bottom-Up Primal Insertion | Top-Down Dual Insertion |
|---|---|---|
| Input coordinate vector | Primitive primal $x \in \mathbb{Z}^\beta$, $v = \sum_{j=a}^b x_j b_j$ | Primitive dual $y \in \mathbb{Z}^\beta$, $w^\vee = \sum_{j=a}^b y_j b_j^\vee$ |
| Sweep direction | Bottom-up: $j = b \to a+1$ | Top-down: $j = a \to b-1$ |
| Goal | $b'_a = \pm v$ ($\|b_a^{*\prime}\| = \|\pi_a(v)\|$ minimized) | $b_b^{\vee\prime} = \pm w^\vee$ ($\|b_b^{*\prime}\| = \|w^\vee\|^{-1}$ maximized) |
| Potential effect | Strictly decreases $d_a$ | Strictly decreases $d_{b-1}$ (since $d_b$ is invariant on $[a,b]$!) |
| Anti-cascade invariant | After zeroing $x_j$, size-reduce $b_j$ against $b_1, \dots, b_{j-1}$ (preserves $x_a b_a + \dots + x_{j-1} b_{j-1}$) | After zeroing $y_j$, size-reduce $b_j$ and $b_{j+1}$ against $b_1, \dots, b_j$ (since $y_r = 0$ for $r \le j$, $y'_{j+1} = y_{j+1} - q \cdot 0$) |
| Bareiss $(B,\nu,d)$ compatibility | Compiles to `sizeReduceStep` + `swapStep` only ($d_i > 0$ always) | Compiles to `sizeReduceStep` + `swapStep` only ($d_i > 0$ always) |
