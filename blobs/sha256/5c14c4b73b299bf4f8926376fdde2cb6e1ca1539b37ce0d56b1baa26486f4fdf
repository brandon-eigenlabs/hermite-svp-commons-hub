# 07 — Zero-Code-Edit Blichfeldt / Mordell $\gamma$ Tightening and the High-Memory Voronoi Cell Crossover

> **Wiki Navigation:** [00 Concept Map](./00-concept-map-and-pareto-regimes.md) · [01 Fraction-Free GSO & Bit Bounds](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) · [02 Euclidean & Bézout Insertion](./02-euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md) · [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) · [05 RV64IM Verification & Leads](./05-rv64im-verification-architecture-and-optimization-leads.md) · [06 Submission Archaeology & Zero-Edit BKZ](./06-submission-archaeology-and-zero-edit-bkz-verification.md) · **07 Blichfeldt Tightening & Voronoi Crossover (this page)** · [Bibliography](./bibliography.json) · [Observed Frontier v3](./observed-frontier-v3.json)

> **Epistemic Status — Blueprint & Exact Arithmetic Analysis**
> 1. **Exact Rational Certificate Verification:** All fixed-$T$ Hermite factors $\gamma$ and per-$\beta$ $(\mu_\beta, D_\beta)$ parameters reported in §1 were computed in exact `fractions.Fraction` arithmetic matching `PrimalBkzConvergence.lean`'s rational Taylor certificate (`expUpperRat`, `expLowerScaled`) and monotonicity inequality $D_\beta \le (\beta + 1) n \mu_\beta$. Lean formalization of `Blichfeldt.lean` and `SmallHermiteMordell.lean` is a blueprint (~310 LOC total) not yet merged into submitted artifacts.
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

- **Current Minkowski $L_2$-ball (`MinkowskiBall.lean`, [04](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md)):**
  $$\overline{\gamma}_{\text{Mink}}(d) = \frac{4}{\pi}\,\Gamma\!\left(\frac{d}{2} + 1\right)^{2/d} \sim \frac{2d}{\pi e}.$$
- **(a) Blichfeldt's Density Bound ([Blichfeldt1914](./bibliography.json)):**
  $$\overline{\gamma}_{\text{Blich}}(d) = \frac{2}{\pi}\,\Gamma\!\left(\frac{d}{2} + 2\right)^{2/d} = \frac{1}{2}\!\left(\frac{d}{2} + 1\right)^{2/d}\overline{\gamma}_{\text{Mink}}(d) \sim \frac{d}{\pi e}.$$
  Asymptotically **$2\times$ tighter** on $\gamma_d$, cutting the BKZ quality base $\gamma_\beta^{(n-1)/(2(\beta-1))}$ **exponentially** in $n / \beta$!
- **(b) Mordell's Inequality ([Mordell1944](./bibliography.json)) anchored at exact $\gamma_2 = \sqrt{4/3}$ and $\gamma_3 = 2^{1/3}$:**
  $$\gamma_d \le \gamma_k^{\frac{d-1}{k-1}} \qquad (2 \le k \le d).$$
  **Free $D_4$ bonus at $d = 4$:** Setting $k = 3$ ($\gamma_3 = 2^{1/3}$) yields $\gamma_4 \le (2^{1/3})^{3/2} = \sqrt{2}$, recovering **Korkine–Zolotarev's exact $\gamma_4 = \sqrt{2}$ ([KorkineZolotareff1877](./bibliography.json)) for free!** Across small dimensions, $\gamma_3^{(d-1)/2} = 2^{(d-1)/6}$ strictly beats Blichfeldt for all $2 \le d \le 6$, while Blichfeldt strictly beats Mordell($\gamma_3$) for all $d \ge 7$ (and beats Mordell anchored at exact $\gamma_8 = 2$ for all $d \ge 10$).
- **(c) `Combo-A` (Recommended ~310-LOC Sweet Spot):** $\min\bigl(\text{Exact }\gamma_2 = \sqrt{4/3},\ \gamma_3 = 2^{1/3} + \text{Mordell},\ \overline{\gamma}_{\text{Blich}}(d)\bigr)$.
- **(d) `Combo-B` (Exact KZ $d \le 8$ Ceiling):** Adds exact Korkine–Zolotarev $\gamma_5 = 8^{1/5}$, $\gamma_6 = (64/3)^{1/6}$, $\gamma_7 = 64^{1/7}$, $\gamma_8 = 2$ ([KorkineZolotareff1877](./bibliography.json)).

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

**Key structural property of $(\mu_\beta, D_\beta)$:** Because the tail-defect constant $D_\beta = \max_{2 \le s \le \beta} s\bigl(\ln \overline{\gamma}_s - (s-1)\mu_\beta\bigr)$ ([03](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md)) attains its maximum near $s^* \approx \beta / 2 \in [8, 13]$ whenever $\beta \ge 16$, **pure Blichfeldt (1914) alone already equals both `Combo-A` and `Combo-B` on every $\beta \in \{16, 20, 24\}$ target!** Adding $\gamma_2, \gamma_3$ + Mordell (`Combo-A`) sharpens all $\beta \in \{3, 4, 6, 8\}$ targets to near-optimality, while skipping exact KZ for $5 \le d \le 8$ avoids ~1,500+ LOC of Voronoi extreme-form case analysis with **0.00% loss** on $\beta \in \{3, 4, 16, 20, 24\}$.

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

## 2. The High-Memory SVP & BKZ Oracle Crossover Under RV64's $2^{64}$-Byte RAM Wall

### 2.1 Architectural Discovery: `MEMORY_BYTES = 2^64` Caps Every Submission at $S < 2^{67}$ Bits
In `theorem/RiscvMachine.lean` (`Riscv.MEMORY_BYTES := 2 ^ 64`) and `theorem/Challenge.lean`, total space $S$ is measured in **bits** with `regions.scratch.1 + regions.scratch.2 ≤ Riscv.dataBase image ≤ 2^64`. Therefore, even though the cycle ceiling is $W \le 2^{140}$:
- **No valid RV64IM certificate can ever exceed $S < 2^{67}$ bits ($2^{64}$ bytes of virtual RAM).**
- At $8d\text{--}16d$ bytes per stored integer vector ($256\text{--}1024$ bytes for $d \in [32, 64]$), an RV64IM binary can hold at most **$\approx 2^{54}\text{--}2^{55}$ lattice vectors** in memory.

```mermaid
flowchart LR
    LowS["Low-Space Corner<br/>S ~ 2^17..2^20 bits<br/>Exact SE Enumeration"] -->|"d <= 20: Enum competitive<br/>d >= 21: MV-Voronoi beats Enum on W"| MidD["Full-Dim Exact SVP<br/>dim-20..54<br/>MV-Voronoi: W ~ 2^(2d), S < 2^67 bits"]
    MidD -->|"d = 54 hits 2^64 B RV64 RAM wall"| HighD["Hybrid BKZ-beta + MV-Voronoi<br/>dim-64..400, beta in {32,40,48,52}<br/>W <= 2^140, S <= 2^65.7 bits"]
    Sieve["Randomized Sieves<br/>AKS (d<=27), ListSieve (d<=39),<br/>Birthday (d<=44), ADRS15 ((32k)^l > 2^400)"] -.->|"Dominated on W, S & Lean LOC"| MidD
```

### 2.2 Head-to-Head: Deterministic Voronoi Cell vs. Randomized Sieves & Provable Enumeration

| Provable Exact-SVP Algorithm | Worst-Case Time $W$ | Worst-Case Space $S$ | Concrete Non-Asymptotic Overhead at $d = 40$ | Max RV64 Rank $d_{\max}$ ($S < 2^{67}$ bits, $W \le 2^{140}$) | `RAND64` / `VCVio`? | Exact Integer? | Est. Lean 4 Proof Effort |
|:---|:---|:---|:---|---:|:---:|:---:|:---|
| **AKS Sieve** ([MicciancioVoulgaris2010_SODA](./bibliography.json)) | $2^{3.397d + o(d)}$ | $2^{1.984d + o(d)}$ vecs | Continuous ball perturbation + Kabatyansky–Levenshtein packing | **$d_{\max} \approx 27$** (RAM-walled) | Yes | No | ~3,500+ LOC |
| **MV10 ListSieve** ([MicciancioVoulgaris2010_SODA](./bibliography.json)) | $2^{3.199d + o(d)}$ | $2^{1.325d + o(d)}$ vecs | Continuous perturbation + KL spherical-cap packing | **$d_{\max} \approx 39$** ($W$- & $S$-walled) | Yes | No | ~3,500+ LOC |
| **Birthday-ListSieve** ([PujolStehle2009](./bibliography.json)) | $2^{2.465d + o(d)}$ | $2^{1.233d + o(d)}$ vecs | KL packing + center-fixing iid partition + Chebyshev bound | **$d_{\max} \approx 44$** ($S \approx 2^{65.7}$ bits, $W \approx 2^{124.5}$) | Yes | No | ~4,200+ LOC |
| **Discrete-Gaussian Pair-and-Average** ([AggarwalEtAl2015_STOC](./bibliography.json), [AggarwalStephensDavidowitz2018](./bibliography.json)) | $2^{1.0d + \Theta(\log^2 d)}$ | $2^{1.0d + \Theta(\log^2 d)}$ vecs | **Fatal concrete $o(d)$ wall:** Thm D.1 requires $M \ge 2^d (32\kappa)^\ell$ ($\ell \ge 48$), so $(32\kappa)^\ell > 2^{400} \gg 2^{64}$ at $d \le 60$ | **Infeasible at $d \le 60$** under published proof | Yes | No | ~5,500+ LOC |
| **MV10/13 Voronoi Cell (`Vor(L)` / `Enum2V`)** ([MicciancioVoulgaris2013_SICOMP](./bibliography.json)) *(Winner)* | **$\operatorname{poly}(d) \cdot 2^{2.0d}$** | **$O(d \cdot 2^{1.0d})$ bytes** | **Zero exponential slack:** $\|L / 2L\| = 2^d$ is an exact finite-group cardinality ($\le 2^d$ coset reps, $\le 2^{d-1}$ pops) | **$d_{\max} = 54$** ($S \approx 2^{66.8}$ bits, $W \approx 2^{127.5}$) | **No (100% Det.)** | **Yes (Bareiss Int)** | **~750–1,000 LOC** |

**Why provable worst-case enumeration loses above $d \ge 21\text{--}29$:**
1. **Uncapped `LLL(99/100)` Fincke–Pohst (`BlockEnumeration.lean`):** Box bound $\approx 2^{0.1085 d^2 + 1.1 d}$ hits $W = 2^{140}$ at **$d = 29$** ($2^{143.8}$ at $d = 30$).
2. **Minkowski-capped `LLL(99/100)` Fincke–Pohst:** Capping $R^2 = \min(\|b_1\|_2^2,\ \overline{\gamma}_{\text{Blich}}(d)|\det B|^{2/d})$ cuts the quadratic exponent $4\times$ to $\approx 2^{0.0271 d^2 + 1.6 d}$ and extends low-memory enumeration to **$d = 40$** ($W \approx 2^{139.3}$), yet **loses to MV-Voronoi on $W$ for every $d \ge 21$**.
3. **Provable Kannan-HKZ enumeration ([HanrotStehle2007](./bibliography.json)):** Unlike heuristic Gaussian-volume estimates, the provable worst-case bound carries $(8e(1+\sqrt{\pi}))^d d^{d/(2e)} \approx 2^{5.914 d} d^{0.184 d}$ before recursive quasi-HKZ overhead, already exceeding $2^{140}$ at **$d = 21$**.

### 2.3 Why Deterministic MV-Voronoi (`Vor(L)`) Fits RV64IM & Lean 4 Cleanly
1. **Zero `RAND64` / `VCVio` & zero measure theory:** Eliminates randomized coupling, Kabatyansky–Levenshtein spherical caps, Poisson summation, and Banaszczyk Gaussian tails completely.
2. **Exact `UInt64` parity-word direct coset indexing ($k \le 54 < 64$):** Representing every lattice vector $v = \sum_{i=1}^k z_i b_i \in L_k$ by its integer coordinates $z \in \mathbb{Z}^k$, its coset in $L_k / 2L_k$ is literally the **$k$-bit parity word** `(z_1 mod 2, ..., z_k mod 2) : UInt64`, giving $O(1)$ direct indexing into a flat $2^k$-slot scratch array with **zero hash tables**.
3. **Degeneracy-safe exact tie-breaking & elementary cylinder bound:** Lexicographic ordering on `(‖v‖², |z_1|, ..., |z_k|)` (or symbolic $\varepsilon$-perturbation on Bareiss Gram integers) assigns every coset a unique minimum without continuous basis perturbation, so `CVP_{2V->V}` visits at most $2^k$ distinct cosets; Babai's nearest-plane theorem (~40 LOC) bounds the covering radius $2\mu(L_k) \le \sqrt{\sum_{i=1}^k \|b^*_i\|_2^2}$ directly in exact Bareiss arithmetic.

### 2.4 Concrete `[W, S, gamma]` Crossover Tables

#### A. Full-Dimension Exact SVP (`dim-20..54`, $\gamma = \sqrt{\overline{\gamma}_{\text{Blich}}(n)}$)

| Dim $n$ | Exact-SVP $\gamma$ (Blichfeldt) | Uncapped `LLL(99/100)` Enum `(W, S)` | Minkowski-Capped `LLL(99/100)` Enum `(W, S)` | **Deterministic MV-Voronoi `(W, S)`** | Pujol–Stehlé Birthday-Sieve `(W, S)` |
|---:|---:|:---|:---|:---|:---|
| 20 | **`1.9143`** | `(2^80.5, ~2^17 bits)` | `(2^63.3, ~2^17 bits)` | **`(2^56.6, 2^31.3 bits / 256 MB)`** | `(2^65.3, 2^35.0 bits / 4 GB)` |
| 24 | **`2.0420`** | `(2^103.2, ~2^18 bits)` | `(2^74.9, ~2^18 bits)` | **`(2^65.2, 2^35.6 bits / 6 GB)`** | `(2^75.2, 2^40.2 bits / 150 GB)` |
| **28** | **`2.1612`** | `(2^129.4, ~2^18 bits)` | `(2^90.7, ~2^18 bits)` | **`(2^73.6, 2^39.8 bits / 112 GB)`** | `(2^85.0, 2^45.3 bits / 5 TB)` |
| 32 | **`2.2734`** | *Exceeds $2^{140}$ ($2^{159.0}$)* | `(2^104.4, ~2^19 bits)` | **`(2^82.0, 2^44.0 bits / 2.0 TB)`** | `(2^94.9, 2^50.5 bits / 180 TB)` |
| **36** | **`2.3798`** | *Exceeds $2^{140}$ ($2^{192.2}$)* | `(2^119.0, ~2^19 bits)` | **`(2^90.3, 2^48.2 bits / 36 TB)`** | `(2^104.7, 2^55.6 bits / 6 PB)` |
| 40 | **`2.4812`** | *Exceeds $2^{140}$ ($2^{228.8}$)* | `(2^139.3, ~2^19 bits)` | **`(2^98.6, 2^52.3 bits / 640 TB)`** | `(2^114.6, 2^60.6 bits / 200 PB)` |
| 44 | **`2.5783`** | *Exceeds $2^{140}$* | *Exceeds $2^{140}$ ($2^{156.0}$)* | **`(2^106.9, 2^56.5 bits / 11 PB)`** | `(2^124.5, 2^65.7 bits / 7 EB)` |
| **48** | **`2.6715`** | *Exceeds $2^{140}$* | *Exceeds $2^{140}$ ($2^{173.6}$)* | **`(2^115.2, 2^60.6 bits / 192 PB)`** | *Exceeds RV64 $2^{67}$-bit RAM!* |
| **54** | **`2.8052`** | *Exceeds $2^{140}$* | *Exceeds $2^{140}$ ($2^{201.5}$)* | **`(2^127.5, 2^66.8 bits / 14 EB)`** | *Exceeds RV64 $2^{67}$-bit RAM!* |

*Highlight at `dim-36`:* Full-dimension MV-Voronoi moves from `BKZ-20`'s `(W ≈ 2^109, S ≈ 2^19 bits, γ = 3.463)` to **`(W ≈ 2^90.3, S ≈ 2^48.2 bits, γ = 2.380)`** — simultaneously **$2^{18.7}\times$ faster in cycles AND $1.45\times$ tighter in $\gamma$** on the high-memory Pareto wing!

#### B. Hybrid `BKZ-β` + MV-Voronoi Block-SVP Oracle (`dim-64, 128, 256, 400`)
Because `PrimalBkzConvergence.lean` accepts any block-SVP oracle realizing `BkzStepRel`, dropping rank-$\beta$ MV-Voronoi in place of `BlockEnumeration` unlocks $\beta \in \{32, 40, 48, 52\}$ strictly within $W \le 2^{140}$ and $S < 2^{67}$ bits:

| Ambient Dim $n$ | Block Size $\beta$ | Tours $T$ | Current `BKZ-24` (Minkowski) $\gamma$ | `BKZ-24` (Blichfeldt) $\gamma$ | **Hybrid `BKZ-β` + MV-Voronoi `(W, S, γ)`** | Gain vs. Current `BKZ-24` |
|---:|---:|---:|---:|---:|:---|:---|
| **64** | 32 | ~741 | `14.22` | `7.272` | **`(W = 2^97.5, S = 2^45.0 bits, γ = 5.562)`** | **$2.56\times$ tighter $\gamma$, $2^{21}\times$ lower $W$** |
| **64** | 48 | ~741 | `14.22` | `7.272` | **`(W = 2^130.7, S = 2^61.6 bits, γ = 4.089)`** | **$3.48\times$ tighter $\gamma$** |
| **64** | 52 | ~741 | `14.22` | `7.272` | **`(W = 2^138.9, S = 2^65.7 bits, γ = 3.890)`** | **$3.66\times$ tighter $\gamma$** |
| **128** | 32 | ~1,657 | `197.8` | `52.27` | **`(W = 2^99.7, S = 2^45.0 bits, γ = 29.62)`** | **$6.68\times$ tighter $\gamma$, $2^{21}\times$ lower $W$** |
| **128** | 40 | ~1,582 | `197.8` | `52.27` | **`(W = 2^116.3, S = 2^53.3 bits, γ = 19.96)`** | **$9.91\times$ tighter $\gamma$, $2^5\times$ lower $W$** |
| **128** | 48 | ~1,582 | `197.8` | `52.27` | **`(W = 2^132.8, S = 2^61.6 bits, γ = 14.90)`** | **$13.28\times$ tighter $\gamma$** |
| **256** | 48 | ~4,588 | ~`53,000` | `2,759` | **`(W = 2^135.3, S = 2^61.6 bits, γ = 211.6)`** | **$> 250\times$ tighter $\gamma$** |
| **400** | 48 | ~11,581 | $> 10^8$ | `240,335` | **`(W = 2^137.3, S = 2^61.6 bits, γ = 4,261)`** | **$> 20{,}000\times$ tighter $\gamma$** |

---

## 3. Fast-Corner Sentinel-Loop Optimization & CI Compile-Time Headroom Note

Frontier archaeology across `1,067` accepted submissions on `eigenlabs/hermite-svp-pareto-v3` highlights two complementary RV64IM & Lean verification engineering lessons:

1. **Pointer-sentinel termination on the low-$(W, S)$ corner:** Standard counted copy loops maintain a separate iteration counter (`addi cnt, cnt, -1; bne cnt, x0, loop`), costing an extra instruction word (`4` bytes = `32` bits of `S`) and `1`–`2` extra cycles per vector element. Precomputing an end-address sentinel (`end = ptr + stride * k`) and branching directly on `bne ptr, end, loop` eliminates the loop counter across every limb regime:
   - **1-limb copy (`dim-3..36`):** `40 B → 36 B` (`-32` bits of `S`), cycles **$6n + 4 \to 5n + 4$** (`-1n` cycles).
   - **1→2-limb sign-extending copy (`dim-72..160`):** `48 B → 44 B` (`-32` bits of `S`), cycles **$8n + 4 \to 7n + 4$** (`-1n` cycles).
   - **Triple-sentinel variable-limb copy (`dim-192..1024`):** `92 B → 88 B` (`-32` bits of `S`), cutting `dim-1024` from `54,279` down to **`44,041` cycles** (saving $\approx 10n$ inner-loop cycles across multi-limb words).
2. **CI compile-time headroom via static `CapacityBudget.lean`:** Replacing the `53` fine-grained `*Profile*` / `*Weighted*` cycle-accounting modules from the retired $W \le 2^{48}$ era with an `81`-line static `CapacityBudget.lean` keeps full `474`–`494`-module Lean builds at **`7m 25s – 8m 41s`** on GitHub Actions runners — comfortably below the `15m` (`900s`) verifier cap, preserving **`6m+` of wall-clock headroom** for appending `Blichfeldt.lean` / `SmallHermiteMordell.lean` (~310 LOC) and modular BKZ / Voronoi proof blocks!
