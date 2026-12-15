---
id: fraction-free-bareiss-gso-and-bit-bounds
title: "Fraction-Free Bareiss Gram-Schmidt Orthogonalization and Tour-Independent Bit Bounds"
role: concept
status: verified
licence: CC-BY-4.0
cites: [Bareiss1968, LLL1982, deWeger1987, Jebelean1993, NguyenStehle2009, DivasonEtAl2020, Morrison2026_Hex]
submissions: [4513c2fa, 4ec6908c, 53f68829]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: concepts/zero-edit-rv64im-coroutine-splice.md }
---

> **Navigation:** [Wiki Home](../README.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Euclidean Insertion](euclidean-and-bezout-unimodular-insertion.md)

# 01 — Fraction-Free Gram–Schmidt Orthogonalization and Tour-Independent Bit Bounds

> **Wiki Navigation:** [00 Concept Map](../overview/00-contract-and-thresholds.md) · **01 Fraction-Free GSO & Bit Bounds (this page)** · [02 Euclidean & Bézout Insertion](../concepts/euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](../concepts/terminating-bkz-parabolic-convergence.md) · [04 Exact Block-SVP & Minkowski](../concepts/cleared-denominator-svp-enumeration.md) · [05 RV64IM Verification & Leads](../concepts/zero-edit-rv64im-coroutine-splice.md) · [Bibliography](../data/bibliography.json)

## 1. The Bareiss / de Weger Fraction-Free State $(B, \nu, d)$

In exact integer lattice reduction ([Bareiss1968](../data/bibliography.json), [deWeger1987](../data/bibliography.json), [DivasonEtAl2020](../data/bibliography.json), [Morrison2026_Hex](../data/bibliography.json)), rational Gram–Schmidt orthogonalization (GSO) is completely eliminated by scaling all GSO coefficients by leading principal Gram determinants.

Following the row-basis convention used by `HexLLL` and the accepted RV64IM LLL submissions (`f908997e` on `dim-64`, `4513c2fa` on `dim-128`, where input columns are transposed to rows $b_1, \dots, b_k \in \mathbb{Z}^k$):

- Let $G \in \mathbb{Z}^{k \times k}$ be the Gram matrix $G_{i,j} = \langle b_i, b_j \rangle$.
- Define the **leading principal Gram determinants** (1-indexed for algebraic clarity; Lean `Fin k` shifts by 1):
  $$d_0 := 1, \qquad d_j := \det\!\big((G_{r,c})_{1 \le r,c \le j}\big) \in \mathbb{Z}_{>0} \qquad (1 \le j \le k).$$
  Full rank guarantees $d_j > 0$ for all $j$, and the squared GSO norms satisfy
  $$\|b_j^*\|_2^2 = \frac{d_j}{d_{j-1}}, \qquad \prod_{r=1}^j \|b_r^*\|_2^2 = d_j.$$
- Define the **scaled integer GSO numerators** for $1 \le j < i \le k$:
  $$\nu_{i,j} := d_j \, \mu_{i,j} = d_j \frac{\langle b_i, b_j^* \rangle}{\|b_j^*\|_2^2} = d_{j-1} \langle b_i, b_j^* \rangle \in \mathbb{Z}.$$
  Integrality of $\nu_{i,j}$ follows because $\nu_{i,j}$ equals the determinant of the $j \times j$ matrix obtained by replacing row $j$ of $G_{1..j,1..j}$ with $(G_{i,1}, \dots, G_{i,j})$.

### 1.1 Fraction-Free Bareiss / Schur Initialization

Starting from $\sigma_{i,j}^{(0)} = \langle b_i, b_j \rangle$ ($1 \le j \le i \le k$) and $d_0 = 1$, Bareiss's multistep Schur-complement recurrence ([Bareiss1968](../data/bibliography.json)) computes:
$$\sigma_{i,j}^{(\ell)} = \frac{d_\ell \, \sigma_{i,j}^{(\ell-1)} - \nu_{i,\ell}\,\nu_{j,\ell}}{d_{\ell-1}} \qquad (1 \le \ell < j \le i \le k),$$
with $d_j = \sigma_{j,j}^{(j-1)}$ and $\nu_{i,j} = \sigma_{i,j}^{(j-1)}$. By Sylvester's determinant identity, every division by $d_{\ell-1}$ is **exact** (zero remainder).

### 1.2 Exact Size-Reduction, Lovász Test, and Adjacent Swap Updates

1. **Size reduction of row $i$ against earlier row $j < i$:**
   With nearest integer $q = \lfloor (2\nu_{i,j} + d_j) / (2 d_j) \rfloor$ (equivalently exact floor division `floorDiv(2*nu_{i,j} + d_j, 2*d_j)`):
   $$b_i \leftarrow b_i - q b_j, \qquad \nu_{i,r} \leftarrow \nu_{i,r} - q \nu_{j,r} \;\; (1 \le r < j), \qquad \nu_{i,j} \leftarrow \nu_{i,j} - q d_j.$$
   Crucially, $d_1, \dots, d_k$ and all other rows $\nu_{m,\cdot}$ ($m \ne i$) are unchanged. Visiting $j = i-1, i-2, \dots, 1$ in descending order ensures $|\nu_{i,j}| \le d_j / 2$ (equivalently $|2\nu_{i,j}| \le d_j$) holds simultaneously for all $j < i$ at the end of the sweep.
2. **Cleared-denominator Lovász condition at index $i \ge 2$** for $\delta = p_\delta / q_\delta \in (1/4, 1)$:
   $$q_\delta \big(d_{i-2} d_i + \nu_{i,i-1}^2\big) \ge p_\delta \, d_{i-1}^2.$$
   (At $\delta = 3/4$: $4(d_{i-2} d_i + \nu_{i,i-1}^2) \ge 3 d_{i-1}^2$; at $\delta = 99/100$: $100(d_{i-2} d_i + \nu_{i,i-1}^2) \ge 99 d_{i-1}^2$.)
3. **Exact adjacent swap ($b_{i-1} \leftrightarrow b_i$):**
   Only $d_{i-1}$ changes:
   $$d'_{i-1} = \frac{d_{i-2} d_i + \nu_{i,i-1}^2}{d_{i-1}} \in \mathbb{Z}_{>0}.$$
   For $r < i-1$: swap $\nu_{i-1,r} \leftrightarrow \nu_{i,r}$. For every trailing row $m > i$:
   $$\nu'_{m, i-1} = \frac{d_{i-2} \nu_{m,i} + \nu_{i,i-1} \nu_{m,i-1}}{d_{i-1}}, \qquad \nu'_{m, i} = \frac{d_i \nu_{m,i-1} - \nu_{i,i-1} \nu_{m,i}}{d_{i-1}}$$
   (check: $\nu'_{m,i} = (d'_{i-1} \nu_{m,i} - \nu'_{m,i-1} \nu_{i,i-1}) / d_{i-2}$ is algebraically equivalent; both expressions use exact divisions by $d_{i-1}$!). Every division in the swap update is exact, making it a prime target for Jebelean's 2-adic `exactDiv` ([05](../concepts/zero-edit-rv64im-coroutine-splice.md)).

## 2. Static `LLL_Number_Bounds` and Split-Width Active-Row `f_bound`

### 2.1 Classical Static Bounds (`LLL_Number_Bounds`)

In [DivasonEtAl2020](../data/bibliography.json) (Isabelle AFP `LLL_Number_Bounds`), let $N_0 := \max_{1 \le i \le k} \|b_i^{(0)}\|_2^2$. During pure LLL:

- **Monotonicity of $\max_i \|b_i^*\|_2^2$:** Size reduction leaves all $b_i^*$ invariant. On a Lovász swap $(i-1, i)$, the new $b_{i-1}^{*\prime}$ satisfies $\|b_{i-1}^{*\prime}\|^2 < \delta \|b_{i-1}^*\|^2 < \|b_{i-1}^*\|^2$, while $b_i^{*\prime}$ is the orthogonal projection of $b_{i-1}$ onto the orthogonal complement of a *larger* subspace $\operatorname{span}(b_1, \dots, b_{i-2}, b_i) \supset \operatorname{span}(b_1, \dots, b_{i-2})$, so $\|b_i^{*\prime}\|^2 \le \|b_{i-1}^*\|^2$. Hence $\max_i \|b_i^*\|_2^2 \le N_0$ holds globally throughout all LLL iterations.
- **Consequences for $(d, \nu)$:**
  $$d_j = \prod_{r=1}^j \|b_r^*\|_2^2 \le N_0^j, \qquad |\nu_{i,j}| = d_{j-1} |\langle b_i, b_j^* \rangle| \le \sqrt{d_{j-1} d_j}\,\|b_i\|_2.$$
  When row $i$ is size-reduced, $|\nu_{i,j}| \le \tfrac{1}{2} d_j \le \tfrac{1}{2} N_0^j$ and $\|b_i\|_2^2 \le \big(1 + \frac{i-1}{4}\big) N_0 \le k N_0$.

### 2.2 Split-Width Active-Row `f_bound` Architecture

During the descending size-reduction sweep of the active row $i$ ($j = i-1, \dots, 1$), subtracting $q b_j$ transiently enlarges the unreduced tail of row $i$ before earlier indices are reduced! Each step can multiply the active row's norm (and its unreduced lower $\nu_{i,r}$ entries) by at most $\approx 3/2$ (bounded precisely by the recursive `f_bound` invariant).

Uniformly sizing the entire $k \times k$ basis matrix $B$ and $\nu$ matrix to this worst-case active-row transient peak would inflate scratch memory $S$ by an order of magnitude! Instead, the **split-width active-row architecture** (certified in accepted `dim-128` LLL `4513c2fa`) separates persistent vs. active storage:

| Buffer / Cell Class (`dim-128` LLL `4513c2fa`) | Base-$2^{32}$ Digit Capacity | Role & Mathematical Justification |
|---|---:|---|
| Persistent basis $B_{i,c}$ | **2 digits** (64 bits) | At boundary/commit, every size-reduced coordinate satisfies $|B_{i,c}| < 2^{56}$ (at $b(128) = 48$). |
| Active basis row $B^{\text{act}}_c$ | **212 digits** | Absorbs worst-case transient geometric growth during descending size-reduction (`f_bound`) before committing back to 2-digit persistent storage. |
| Persistent $\nu_{i,j}$ | **413 digits** | Bounded by $d_j \le N_0^j$ and pre-reduction Cauchy–Schwarz bound across $k \le 128$. |
| Active $\nu^{\text{act}}_j$ | **623 digits** | Transient active-row GSO numerators during the descending reduction sweep. |
| Division / swap work cells | **26,584 digits** | Scratch cells for products/quotients in Bareiss swap and Knuth long division. |

This split keeps total scratch at `58.5 MB` (`S = 469,213,184` bits) instead of hundreds of megabytes, while remaining 100% statically sized for Lean's `CellAbi64Layout`.

## 3. Tour-Independent Successive-Minima Clamping for Multi-Tour BKZ, SDBKZ, and Slide

### 3.1 Why Naive Multi-Tour Bounds Fail

When generalizing from LLL to multi-tour blockwise reduction (Primal BKZ, Self-Dual BKZ, or Slide Reduction; see [02](../concepts/euclidean-and-bezout-unimodular-insertion.md) and [03](../concepts/terminating-bkz-parabolic-convergence.md)), dual steps and Bézout basis insertions do **not** preserve the monotone LLL invariant $\max_i \|b_i^*\|^2 \le N_0$! Specifically, a dual block-SVP minimizes the dual norm $\|b_b^*\|^{-1}$, which *increases* $\|b_b^*\|$. A naive per-tour growth bound $N_{t+1} \le C(k,\beta)\,N_t$ grows exponentially in the tour count $T$, completely destroying static scratch-capacity proofs on RV64IM.

### 3.2 Successive-Minima Clamping Theorem

The escape hatch is a **lattice-intrinsic, tour-independent clamp** using the $k$-th successive minimum $\lambda_k(\mathcal{L})$:

> **Theorem (Tour-Independent Successive-Minima Clamping).** Let $B^{(0)} = (b_1^{(0)}, \dots, b_k^{(0)})$ be any full-rank basis of $\mathcal{L} \subset \mathbb{Z}^k$ with $N_0 := \max_{1 \le j \le k} \|b_j^{(0)}\|_2^2$. Then for **any** $(\delta, 1/2)$-LLL-reduced basis $B = (b_1, \dots, b_k)$ of the same lattice $\mathcal{L}$ (regardless of how many primal/dual BKZ, SDBKZ, or Slide tours produced it), with $\alpha := (\delta - 1/4)^{-1}$:
> 1. $\lambda_k(\mathcal{L})^2 \le N_0$.
> 2. For every index $1 \le i \le k$, $\lambda_1(\pi_i(\mathcal{L}))^2 \le \lambda_k(\mathcal{L})^2 \le N_0$.
> 3. Every Gram–Schmidt vector satisfies the tour-independent bound
>    $$\|b_i^*\|_2^2 \le \alpha^{k - i} \lambda_1(\pi_i(\mathcal{L}))^2 \le \alpha^{k - i} N_0.$$
> 4. Every persistent basis vector, Gram determinant, and size-reduced GSO numerator satisfies
>    $$\|b_i\|_2^2 \le \left(1 + \frac{i-1}{4}\right)\alpha^{k-1} N_0, \qquad d_j \le \alpha^{j\left(k - \frac{j+1}{2}\right)} N_0^j, \qquad |\nu_{i,j}| \le \frac{1}{2} d_j.$$

**Proof.**
1. The initial columns $b_1^{(0)}, \dots, b_k^{(0)}$ are $k$ linearly independent vectors in $\mathcal{L}$ of squared norm at most $N_0$, so by definition $\lambda_k(\mathcal{L})^2 \le N_0$.
2. Fix $1 \le i \le k$. Let $u_1, \dots, u_k \in \mathcal{L}$ be $k$ linearly independent vectors achieving $\|u_r\|_2 \le \lambda_k(\mathcal{L})$. Since $\dim \operatorname{span}(b_1, \dots, b_{i-1}) = i - 1 < k$, at least one $u_r$ lies outside $\operatorname{span}(b_1, \dots, b_{i-1})$. Its orthogonal projection $\pi_i(u_r) \in \pi_i(\mathcal{L})$ is therefore nonzero and obeys $\|\pi_i(u_r)\|_2 \le \|u_r\|_2 \le \lambda_k(\mathcal{L})$, proving $\lambda_1(\pi_i(\mathcal{L})) \le \lambda_k(\mathcal{L})$.
3. Let $w \in \mathcal{L}$ attain $\|\pi_i(w)\|_2 = \lambda_1(\pi_i(\mathcal{L}))$, and expand $w = \sum_{r=1}^m c_r b_r$ with $c_m \in \mathbb{Z} \setminus \{0\}$ maximal. Since $\pi_i(w) \ne 0$, we must have $m \ge i$, and projecting onto $b_m^*$ gives $\|\pi_i(w)\|_2^2 \ge c_m^2 \|b_m^*\|_2^2 \ge \|b_m^*\|_2^2$. Chaining the LLL Lovász inequality $\|b_r^*\|_2^2 \le \alpha \|b_{r+1}^*\|_2^2$ from $i$ to $m$ yields
   $$\|b_i^*\|_2^2 \le \alpha^{m-i} \|b_m^*\|_2^2 \le \alpha^{k-i} \|\pi_i(w)\|_2^2 = \alpha^{k-i} \lambda_1(\pi_i(\mathcal{L}))^2 \le \alpha^{k-i} N_0.$$
4. The bounds on $\|b_i\|_2^2$, $d_j = \prod_{r=1}^j \|b_r^*\|_2^2$, and $|\nu_{i,j}| \le d_j/2$ follow directly from size-reduction ($|\mu_{i,j}| \le 1/2$) and multiplying (3). $\blacksquare$

### 3.3 Practical Impact for RV64IM Blockwise Reducers

- **Zero tour-count drift:** Running an LLL pass after each block insertion (as BKZ, SDBKZ, and Slide already do!) resets every cell back under the static tour-independent envelope of Theorem 3.2.
- **Tight $\delta = 99/100$ shrinks the clamping overhead too:** With $\delta = 3/4$ ($\alpha = 2$), $\alpha^{k-1}$ adds $k-1$ bits to $\|b_i^*\|^2$. With $\delta = 99/100$ ($\alpha = 50/37$), $\log_2 \alpha \approx 0.4344$, more than halving the clamping bit-overhead!
- **Combined with anti-cascade Bézout insertion ([02](../concepts/euclidean-and-bezout-unimodular-insertion.md)):** Theorem 3.2 clamps persistent state between block calls, while intermediate size-reduction inside Bézout insertion bounds transient growth *within* each block call—giving a complete static `CapacityBudget` across arbitrarily many tours.
