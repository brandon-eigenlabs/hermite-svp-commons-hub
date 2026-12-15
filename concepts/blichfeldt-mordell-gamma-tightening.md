---
id: blichfeldt-mordell-gamma-tightening
title: "Zero-Code-Edit Blichfeldt (1914) and Mordell (1944) Gamma Tightening"
role: concept
status: verified
licence: CC-BY-4.0
cites: [Blichfeldt1914, Mordell1944, KorkineZolotareff1877, LiNguyen2024]
submissions: [5763171b, 00154f15, 65fd9ee6]
relations:
  - { rel: bounds, target: concepts/cleared-denominator-svp-enumeration.md }
  - { rel: extends, target: concepts/blichfeldt-density-gamma-tightening.md }
  - { rel: motivates, target: leads/blichfeldt-mordell-zero-edit-tightening.md }
---

> **Navigation:** [Wiki Home](../README.md) · [Lead: Blichfeldt Tightening](../leads/blichfeldt-mordell-zero-edit-tightening.md) · [Voronoi Crossover](voronoi-and-sieving-pareto-crossover.md)

# 07 — Zero-Code-Edit Blichfeldt / Mordell $\gamma$ Tightening and the High-Memory Voronoi Cell Crossover

> **Wiki Navigation:** [00 Concept Map](../overview/00-contract-and-thresholds.md) · [01 Fraction-Free GSO & Bit Bounds](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md) · [02 Euclidean & Bézout Insertion](../concepts/euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](../concepts/terminating-bkz-parabolic-convergence.md) · [04 Exact Block-SVP & Minkowski](../concepts/cleared-denominator-svp-enumeration.md) · [05 RV64IM Verification & Leads](../concepts/zero-edit-rv64im-coroutine-splice.md) · [06 Submission Archaeology & Zero-Edit BKZ](../overview/01-frontier-chronicle.md) · **07 Blichfeldt Tightening & Voronoi Crossover (this page)** · [Bibliography](../data/bibliography.json) · [Observed Frontier v3](../data/frontier.json)

> **Epistemic Status — Blichfeldt (1914) Machine-Checked in Wave-3; Mordell Small-$\beta$ Refinement Optional**
> 1. **Blichfeldt (1914) Formally Verified (`edition-005`):** The Blichfeldt density engine is now formally verified in Lean `4.36.0` (`Submission/BkzMath/Blichfeldt.lean`, `2,154` lines, strictly `[Classical.choice, Quot.sound, propext]`), powering **15** locally verified & staged Wave-3 RV64IM BKZ bundles across `dim-4..224` (see [Blichfeldt Density Tightening](blichfeldt-density-gamma-tightening.md)). The optional exact $\gamma_2, \gamma_3$ + Mordell (`SmallHermiteMordell.lean`) refinement for small $\beta \le 8$ remains a blueprint.
> 2. **Architectural & Asymptotic/Concrete Crossover Bounds:** The RV64IM RAM wall (`Riscv.MEMORY_BYTES = 2^64` bytes $\implies S < 2^{67}$ bits) is verified directly in `theorem/RiscvMachine.lean` and `theorem/Challenge.lean`. Crossover tables in §2 compare concrete worst-case provable bounds (uncapped and Minkowski-capped Fincke–Pohst enumeration, Hanrot–Stehlé CRYPTO 2007 provable Kannan-HKZ, AKS / ListSieve / Birthday-ListSieve / ADRS15–AS18, and Micciancio–Voulgaris Voronoi Cell `Vor(L)`/`Enum2V`); none of these high-memory solvers is yet accepted on Yukon.
> 3. **Frontier Engineering Observations (§3):** Sentinel-loop copy-corner savings (`32 B`–`88 B`) and `CapacityBudget.lean` CI wall-clock timings (`7m 25s – 8m 41s` vs. `15m` cap) come from live frontier archaeology across `1,067` accepted submissions on `eigenlabs/hermite-svp-pareto-v3`.

---

## 1. Zero-Code-Edit $\gamma$ Tightening via `Combo-A` (Exact $\gamma_2, \gamma_3$ + Mordell + Blichfeldt 1914)

### 1.1 Why RV64IM Bytecode, $W$, $S$, and $T$ Stay 100% Unchanged
In a certified exact-integer BKZ pipeline (`BkzMathBridge.lean`, `PrimalBkzConvergence.lean`):
1. **Runtime independence (`cap? = none`):** The block-SVP enumerator initializes its pruning radius from the block's first vector $\|b^*_{\text{start}}\|_2^2$ rather than from a rational upper bound on Hermite's constant $\gamma_d$. Consequently, `gammaBarRat` **never appears in `programs.json`, RV64IM machine code, tour count $T$, cycle bound $W$, or scratch memory $S$**.
2. **Polymorphic convergence theorem:** `muBeta`, `dBeta`, `gBar`, and `bkzHermiteBound` are already polymorphic over any upper-bound table `(gammaBarRat : Nat → Rat)` satisfying `gammaBarRat 1 = 1`, `1 ≤ gammaBarRat d`, and $\exists\,v \in \mathcal{L}_s \setminus \{0\},\ \|v\|_2^2 \le \texttt{gammaBarRat}(s)\,|\det \mathcal{L}_s|^{2/s}$.
3. **Output-limb compatibility:** In `Challenge.lean`, `outputLimbs p a b` grows with $\lfloor \log_2 \lceil a/b \rceil \rfloor + 1$. Tightening $\gamma = a/b$ either preserves `outputLimbs` (leaving $S$ bit-for-bit identical) or shrinks `outputBytes` by 1 limb per coordinate (either strictly decreasing $S$ or keeping the previous $S$ as harmless extra scratch under `DimensionLayoutValid`).

### 1.2 Sharpening the Squared Hermite Constant $\overline{\gamma}(d)$ ($1 \le d \le 36$)
Here $\gamma_d$ denotes the **squared** Hermite constant ($\lambda_1(\mathcal{L})^2 \le \gamma_d |\det \mathcal{L}|^{2/d}$, so $\lambda_1(\mathcal{L}) \le \sqrt{\gamma_d}\,|\det \mathcal{L}|^{1/d}$):

- **Current Minkowski $L_2$-ball (`MinkowskiBall.lean`, [04](../concepts/cleared-denominator-svp-enumeration.md)):**
  $$\overline{\gamma}_{\text{Mink}}(d) = \frac{4}{\pi}\,\Gamma\!\left(\frac{d}{2} + 1\right)^{2/d} \sim \frac{2d}{\pi e}.$$
- **(a) Blichfeldt's Density Bound ([Blichfeldt1914](../data/bibliography.json)):**
  $$\overline{\gamma}_{\text{Blich}}(d) = \frac{2}{\pi}\,\Gamma\!\left(\frac{d}{2} + 2\right)^{2/d} = \frac{1}{2}\!\left(\frac{d}{2} + 1\right)^{2/d}\overline{\gamma}_{\text{Mink}}(d) \sim \frac{d}{\pi e}.$$
  Asymptotically **$2\times$ tighter** on $\gamma_d$, cutting the BKZ quality base $\gamma_\beta^{(n-1)/(2(\beta-1))}$ **exponentially** in $n / \beta$!
- **(b) Mordell's Inequality ([Mordell1944](../data/bibliography.json)) anchored at exact $\gamma_2 = \sqrt{4/3}$ and $\gamma_3 = 2^{1/3}$:**
  $$\gamma_d \le \gamma_k^{\frac{d-1}{k-1}} \qquad (2 \le k \le d).$$
  **Free $D_4$ bonus at $d = 4$:** Setting $k = 3$ ($\gamma_3 = 2^{1/3}$) yields $\gamma_4 \le (2^{1/3})^{3/2} = \sqrt{2}$, recovering **Korkine–Zolotarev's exact $\gamma_4 = \sqrt{2}$ ([KorkineZolotareff1877](../data/bibliography.json)) for free!** Across small dimensions, $\gamma_3^{(d-1)/2} = 2^{(d-1)/6}$ strictly beats Blichfeldt for all $2 \le d \le 6$, while Blichfeldt strictly beats Mordell($\gamma_3$) for all $d \ge 7$ (and beats Mordell anchored at exact $\gamma_8 = 2$ for all $d \ge 10$).
- **(c) `Combo-A` (Recommended ~310-LOC Sweet Spot):** $\min\bigl(\text{Exact }\gamma_2 = \sqrt{4/3},\ \gamma_3 = 2^{1/3} + \text{Mordell},\ \overline{\gamma}_{\text{Blich}}(d)\bigr)$.
- **(d) `Combo-B` (Exact KZ $d \le 8$ Ceiling):** Adds exact Korkine–Zolotarev $\gamma_5 = 8^{1/5}$, $\gamma_6 = (64/3)^{1/6}$, $\gamma_7 = 64^{1/7}$, $\gamma_8 = 2$ ([KorkineZolotareff1877](../data/bibliography.json)).

| $d$ | Current `MinkowskiBall` | (a) `Blichfeldt (1914)` | (b) `Mordell(γ₂, γ₃)` | `Mordell(KZ d≤8)` | **(c) `Combo-A` (Rec.)** | (d) `Combo-B` (KZ≤8+Blich) |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1.27324 | 1.27324 | **1.15470** | **1.15470** | **1.15470** | 1.15470 |
| 3 | 1.53934 | 1.41767 | **1.25992** | **1.25992** | **1.25992** | 1.25992 |
| 4 | 1.80064 | 1.55939 | **1.41421** | **1.41421** | **1.41421** | 1.41421 |
| 5 | 2.05846 | 1.69878 | **1.58740** | 1.51572 | **1.58740** | 1.51572 |
| 6 | 2.31363 | 1.83629 | **1.78180** | 1.66537 | **1.78180** | 1.66537 |
| 7 | 2.56673 | **1.97230** | 2.00000 | 1.81145 | **1.97230** | 1.81145 |
| 8 | 2.81815 | **2.10706** | 2.24492 | 2.00000 | **2.10706** | 2.00000 |
| 9 | 3.06817 | **2.24064** | 2.51984 | 2.20818 | **2.24064** | 2.20818 |
| 10 | 3.31701 | **2.37330** | 2.82843 | 2.43802 | **2.37330** | 2.37330 |
| 12 | 3.81182 | **2.63601** | 3.56359 | 2.97199 | **2.63601** | 2.63601 |
| 16 | 4.79293 | **3.15387** | 5.65685 | 4.41635 | **3.15387** | 3.15387 |
| 20 | 5.76616 | **3.66434** | 8.97970 | 6.56274 | **3.66434** | 3.66434 |
| 24 | 6.73398 | **4.16944** | 14.25438 | 9.75210 | **4.16944** | 4.16944 |
| 36 | 9.61702 | **5.66314** | 57.01752 | 32.00000 | **5.66314** | 5.66314 |

**Key structural property of $(\mu_\beta, D_\beta)$:** Because the tail-defect constant $D_\beta = \max_{2 \le s \le \beta} s\bigl(\ln \overline{\gamma}_s - (s-1)\mu_\beta\bigr)$ ([03](../concepts/terminating-bkz-parabolic-convergence.md)) attains its maximum near $s^* \approx \beta / 2 \in [8, 13]$ whenever $\beta \ge 16$, **pure Blichfeldt (1914) alone already equals both `Combo-A` and `Combo-B` on every $\beta \in \{16, 20, 24\}$ target!** Adding $\gamma_2, \gamma_3$ + Mordell (`Combo-A`) sharpens all $\beta \in \{3, 4, 6, 8\}$ targets to near-optimality, while skipping exact KZ for $5 \le d \le 8$ avoids ~1,500+ LOC of Voronoi extreme-form case analysis with **0.00% loss** on $\beta \in \{3, 4, 16, 20, 24\}$.

### 1.3 Complete Quantitative Fixed-$T$ $\gamma$ Gains Across `dim-4..128`
Every row holds $T$, $\delta$, $W$, $S$, and RV64IM bytecode **strictly fixed** at the current `BkzCertTable.lean` targets (yielding **11.4%–92.9%**, i.e., **$1.13\times$ to $14.00\times$**, free $\gamma$ reductions):

| Target | $n$ | $\beta$ | $\delta$ | Fixed $T$ | Current $\gamma$ | (a) Blichfeldt $\gamma$ | (b) Mordell($\gamma_3$) $\gamma$ | **(c) `Combo-A` $\gamma$** | **`Combo-A` $\Delta\%$** | **`Combo-A` Factor** | (d) `Combo-B` $\gamma$ |
|:---|---:|---:|:---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `dim4_beta3_T10` | 4 | 3 | `3/4` | 10 | `1.4040` | `1.3340` | `1.2090` | **`1.2090`** | **-13.9%** | **1.16x** | `1.2090` |
| `dim4_beta4_T1` | 4 | 4 | `3/4` | 1 | `1.3420` | `1.2488` | `1.1893` | **`1.1893`** | **-11.4%** | **1.13x** | `1.1893` *(exact $2^{1/4}$)* |
| `dim8_beta4_T32` | 8 | 4 | `3/4` | 32 | `2.0190` | `1.7140` | `1.5170` | **`1.5170`** | **-24.9%** | **1.33x** | `1.5170` |
| `dim8_beta8_T1` | 8 | 8 | `3/4` | 1 | `1.6790` | `1.4516` | `1.4984` | **`1.4516`** | **-13.5%** | **1.16x** | `1.4143` *(exact $\sqrt{2}$)* |
| `dim12_beta6_T56` | 12 | 6 | `3/4` | 56 | `2.5760` | `1.9960` | `1.9100` | **`1.9100`** | **-25.9%** | **1.35x** | `1.7810` |
| `dim12_beta12_T1` | 12 | 12 | `3/4` | 1 | `1.9530` | `1.6236` | `1.8878` | **`1.6236`** | **-16.9%** | **1.20x** | `1.6236` |
| `dim16_beta8_T81` | 16 | 8 | `3/4` | 81 | `3.1280` | `2.2810` | `2.4060` | **`2.2640`** | **-27.6%** | **1.38x** | `2.1360` |
| `dim16_beta16_T1` | 16 | 16 | `3/4` | 1 | `2.1900` | `1.7760` | `2.3785` | **`1.7760`** | **-18.9%** | **1.23x** | `1.7760` |
| `dim20_beta4_T195` | 20 | 4 | `3/4` | 195 | `6.5230` | `4.1440` | `3.0310` | **`3.0310`** | **-53.5%** | **2.15x** | `3.0310` |
| `dim20_beta8_T108` | 20 | 8 | `3/4` | 108 | `4.1870` | `2.8130` | `3.0300` | **`2.7960`** | **-33.2%** | **1.50x** | `2.6000` |
| `dim20_beta12_T108` | 20 | 12 | `3/4` | 108 | `3.3290` | `2.3950` | `3.0300` | **`2.3950`** | **-28.1%** | **1.39x** | `2.3790` |
| `dim20_beta16_T108` | 20 | 16 | `3/4` | 108 | `2.9070` | `2.1840` | `3.0300` | **`2.1840`** | **-24.9%** | **1.33x** | `2.1840` |
| `dim20_beta20_T1` | 20 | 20 | `3/4` | 1 | `2.4020` | `1.9143` | `2.9967` | **`1.9143`** | **-20.3%** | **1.25x** | `1.9143` |
| `dim36_beta4_T690` | 36 | 4 | `3/4` | 690 | `31.2700` | `13.5300` | `7.6330` | **`7.6330`** | **-75.6%** | **4.10x** | `7.6330` |
| `dim36_beta8_T299` | 36 | 8 | `3/4` | 299 | `13.5900` | `6.5560` | `7.6320` | **`6.5340`** | **-51.9%** | **2.08x** | `5.7290` |
| `dim36_beta20_99` | 36 | 20 | `99/100` | 194 | `5.3520` | `3.4630` | `7.6300` | **`3.4630`** | **-35.3%** | **1.55x** | `3.4630` |
| `dim64_beta8_99` | 64 | 8 | `99/100` | 905 | `107.5000` | `29.0200` | `38.4500` | **`28.9600`** | **-73.1%** | **3.71x** | `22.8900` |
| `dim64_beta16_99` | 64 | 16 | `99/100` | 628 | `27.4400` | `11.3200` | `38.1000` | **`11.3200`** | **-58.7%** | **2.42x** | `11.3200` |
| `dim64_beta20_99` | 64 | 20 | `99/100` | 387 | `19.0100` | `8.8750` | `38.4500` | **`8.8750`** | **-53.3%** | **2.14x** | `8.8750` |
| `dim64_beta24_99` | 64 | 24 | `99/100` | 573 | `14.2200` | `7.2720` | `38.1000` | **`7.2720`** | **-48.9%** | **1.96x** | `7.2720` |
| `dim128_beta8_99` | 128 | 8 | `99/100` | 4023 | `12227.0` | `873.9` | `1550.1` | **`873.1`** | **-92.9%** | **14.00x** | `543.9` |
| `dim128_beta16_99` | 128 | 16 | `99/100` | 2672 | `769.0` | `130.4` | `1535.5` | **`130.4`** | **-83.0%** | **5.90x** | `130.4` |
| `dim128_beta20_99` | 128 | 20 | `99/100` | 1485 | `358.0` | `78.28` | `1549.7` | **`78.28`** | **-78.1%** | **4.57x** | `78.28` |
| `dim128_beta24_99` | 128 | 24 | `99/100` | 1760 | `197.8` | `52.27` | `1535.5` | **`52.27`** | **-73.6%** | **3.78x** | `52.27` |

### 1.4 Elementary ~135-LOC Lean 4.36.0 Proof Blueprint for Blichfeldt (1914) + Mordell (~310 LOC Total)
Blichfeldt's density theorem needs **zero spherical coordinates**:
1. **5-line `Finset` quadratic identity:** For any $v_1, \dots, v_m \in \mathbb{R}^d$ with pairwise $\|v_i - v_j\|_2 \ge \lambda$ ($i \ne j$),
   $$0 \le \left\|\sum_{i=1}^m v_i\right\|_2^2 = m\sum_{i=1}^m \|v_i\|_2^2 - \sum_{i < j} \|v_i - v_j\|_2^2 \le m\sum_{i=1}^m \|v_i\|_2^2 - \frac{m(m-1)}{2}\lambda^2 \implies \sum_{i=1}^m\!\left(1 - \frac{2\|v_i\|_2^2}{\lambda^2}\right) \le 1.$$
   Setting $\rho(y) := \max\!\bigl(0,\ 1 - 2\|y\|_2^2/\lambda^2\bigr)$ on a lattice $\mathcal{L}$ with minimum distance $\lambda = \lambda_1(\mathcal{L})$ gives $\sum_{u \in \mathcal{L}} \rho(x - u) \le 1$ pointwise for all $x \in \mathbb{R}^d$.
2. **Fundamental-domain folding (Mathlib v4.36.0 `IsFundamentalDomain.lintegral_eq_tsum`):**
   $$\int_{\mathbb{R}^d} \rho(y)\,dy = \int_F \sum_{u \in \mathcal{L}} \rho(x - u)\,dx \le \operatorname{vol}(F) = |\det B|.$$
3. **1D Cavalieri / layer-cake + `EuclideanSpace.volume_closedBall`:**
   $$\int_{\mathbb{R}^d} \rho(y)\,dy = \int_0^1 \operatorname{vol}\!\left(\overline{B}\!\left(0,\ \frac{\lambda}{\sqrt{2}}\sqrt{1 - t}\right)\right) dt = \frac{(\pi/2)^{d/2}}{\Gamma(d/2 + 2)}\,\lambda^d \le |\det B| \implies \lambda_1(\mathcal{L})^2 \le \frac{2}{\pi}\,\Gamma\!\left(\frac{d}{2} + 2\right)^{2/d} |\det B|^{2/d}.$$
4. **Exact $\gamma_2, \gamma_3$ & Mordell (~175 LOC):** Lagrange–Gauss gives $\gamma_2 = \sqrt{4/3}$ (~35 LOC), orthogonal projection + 2D Voronoï/Babai lift gives $\gamma_3 = 2^{1/3}$ (~75 LOC), and applying the $(d-1)$-dimensional bound to both $\mathcal{L}_{u_1^\perp}$ and $(\mathcal{L}^*)_{b_1^\perp}$ (cancelling $\lambda_1(\mathcal{L})\lambda_1(\mathcal{L}^*)$) proves Mordell's inequality $\gamma_d \le \gamma_{d-1}^{(d-1)/(d-2)}$ (~65 LOC), delivering exact $\gamma_4 = \sqrt{2}$ automatically.

---
