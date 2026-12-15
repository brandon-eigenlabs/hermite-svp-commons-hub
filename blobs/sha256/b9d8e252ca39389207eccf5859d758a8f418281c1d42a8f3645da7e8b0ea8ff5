---
id: blichfeldt-density-gamma-tightening
title: "Formally Verified Blichfeldt (1914) Density Tightening & High-Dimension BKZ (dim-4..224)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [Blichfeldt1914, HanrotPujolStehle2011, LiNguyen2024, SchnorrEuchner1994]
submissions: [2550007c, 5763171b, 86febdac, 00154f15, 65fd9ee6]
relations:
  - { rel: extends, target: concepts/blichfeldt-mordell-gamma-tightening.md }
  - { rel: bounds, target: concepts/cleared-denominator-svp-enumeration.md }
  - { rel: implements, target: leads/blichfeldt-mordell-zero-edit-tightening.md }
---

# Formally Verified Blichfeldt (1914) Density Tightening & High-Dimension BKZ (`dim-4..224`)

> **Navigation:** [Wiki Home](../README.md) · [Blichfeldt 1914 Paper Note](../papers/Blichfeldt1914.md) · [Blichfeldt/Mordell Analysis](blichfeldt-mordell-gamma-tightening.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md)

> **Epistemic Status — Machine-Checked in Lean `4.36.0` (Staged Pending Challenge Resume)**
> All 15 Wave-3 RV64IM Primal BKZ bundles documented below have been fully verified locally against the pinned `eigenlabs/hermite-svp-pareto-v3` evaluator (`16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`, Lean `4.36.0`, `W <= 2^140`): concrete RV64IM `D4_skew` simulation (`exit = success`, zero space violations), `verify.py check-submission`, `generate_artifact.py`, `lake build +RiscvMain:olean`, and `#print axioms` strictly `[Classical.choice, Quot.sound, propext]`. Because `eigenlabs/hermite-svp-pareto-v3` has been `paused` since `2026-12-15T18:40:27.489Z` (immediately preceding upstream `Layr-Labs/hermite-svp` PR #357 raising `MAX_CYCLES` from `2^140` to `2^256`), these 15 bundles are **verified & staged** rather than live-accepted on the leaderboard; keeping `W <= 2^140` ensures 100% forward compatibility with both ceilings.

---

## 1. Lean `4.36.0` Formalization (`Submission/BkzMath/Blichfeldt.lean`)

`Submission/BkzMath/Blichfeldt.lean` (`2,154` lines, zero `sorry`, zero `native_decide`, zero custom axioms) proves Blichfeldt's (1914) upper bound on the squared Hermite constant directly in Mathlib `v4.36.0` without spherical coordinates:

$$\overline{\gamma}^{\mathrm{Blich}}_d := \frac{2}{\pi}\,\Gamma\!\left(\frac{d}{2} + 2\right)^{2/d} \sim \frac{d}{\pi e},$$

which is strictly tighter than Minkowski's $L_2$-ball bound $\overline{\gamma}_d = \frac{4}{\pi}\Gamma(d/2+1)^{2/d} \sim \frac{2d}{\pi e}$ for every dimension $d \ge 3$ and asymptotically $2\times$ tighter on $\gamma_d$.

### Proof Architecture

1. **Shortest-vector extraction (`ZSpan.setFinite_inter`):** For any upper-triangular real matrix $R \in \mathbb{R}^{d \times d}$ with positive diagonal ($D = \prod_u R_{uu} > 0$), the lattice $\mathcal{L} = \mathbb{Z}\text{-span}(\text{cols}(R))$ intersects $\overline{B}(0, \|b_0\|)$ in finitely many points, yielding a shortest nonzero vector $v_0 \in \mathcal{L} \setminus \{0\}$ with $\lambda := \|v_0\| > 0$ and pairwise separation $\|u - w\|_2 \ge \lambda$ for all distinct $u, w \in \mathcal{L}$.
2. **Discrete parabolic density bound (`finset_blichfeldt_sum_le_one`):** The elementary 1D variance identity
   $$\sum_{u, w \in S} (f(u) - f(w))^2 + 2\left(\sum_{u \in S} f(u)\right)^2 = 2|S|\sum_{u \in S} f(u)^2$$
   summed over coordinates $i \in \mathrm{Fin}\,d$ proves that any finite $\lambda$-separated set satisfies $\sum_{u \in S} \max\!\bigl(0,\,1 - 2\|y_u\|^2/\lambda^2\bigr) \le 1$, lifting via `tsum_eq_iSup_sum` to $\sum'_{u \in \mathcal{L}} \rho(u + x) \le 1$ everywhere on $\mathbb{R}^d$.
3. **Fundamental-domain tiling (`ZSpan.isAddFundamentalDomain'`, `lintegral_eq_tsum''`):** Folding the radial density $\rho(y) = \max(0, 1 - 2\|y\|^2/\lambda^2)$ onto the fundamental domain gives $\int_{\mathbb{R}^d} \rho(y)\,dy \le \operatorname{vol}(F) = D$.
4. **Layer-cake integration (`MeasureTheory.lintegral_eq_lintegral_meas_le`, `EuclideanSpace.volume_closedBall`, FTC):** Evaluating the superlevel sets $\{y \mid t \le \rho(y)\} = \overline{B}(0, (\lambda/\sqrt{2})\sqrt{1-t})$ for $t \in (0, 1]$ and applying `Real.Gamma_add_one` yields
   $$\frac{\lambda^d \pi^{d/2}}{2^{d/2} \Gamma(d/2 + 2)} \le D \implies \lambda^2 \le \overline{\gamma}^{\mathrm{Blich}}_d \left(\prod_{u=0}^{d-1} R_{uu}^2\right)^{1/d}.$$
5. **Decoupled `_gen` coroutine bridge (`BkzCoroutineExecution.lean`):** Extracting `bkz_execute_at_gen` / `bkz_prefix_certificate_gen` (Tiers 2 & 3) and `bkz_run_at_gen` / `bkz_certificate_of_insertSpec_gen` (Tier 1) parameterized by any quality bridge `hQual` allows `bkzRunRel_hermiteShortVector_blich` to tighten certified $\gamma$ with **zero edits** to the RV64IM bytecode, `programs.json`, base LLL modules (`477`/`494` files), `MinkowskiBall.lean`, `BkzMathBridge.lean`, or `BkzCertTable.lean`.

---

## 2. Eleven Zero-Code-Edit Flagship Promotions (`dim-4..128`)

Every bundle below preserves **byte-identical `programs.json`** (verified by `assertProgramsSha256`), identical worst-case cycle bound `W`, and identical peak space `S` relative to its live-accepted Wave-1/2 counterpart:

| Track | Staged Wave-3 Slug | Base Tier | $\beta$ | $T$ | Wave-1/2 Accepted $\gamma$ | Wave-3 Blichfeldt $\gamma$ | Improvement | `programs.json` SHA-256 (100% Parity) |
|---|---|---|---:|---:|---:|---:|---:|---|
| `dim-4` | `dim-4_bkz4_blich` | `dim-128` | `4` | `1` | `671/500` (`1.342`) | **`1249/1000` (`1.249`)** | **1.07×** | `6ffed0555a62` |
| `dim-8` | `dim-8_bkz8_blich` | `dim-128` | `8` | `1` | `1679/1000` (`1.679`) | **`363/250` (`1.452`)** | **1.16×** | `4b4c8df428d4` |
| `dim-12` | `dim-12_bkz12_blich` | `dim-128` | `12` | `1` | `1953/1000` (`1.953`) | **`203/125` (`1.624`)** | **1.20×** | `a1cbd1706682` |
| `dim-16` | `dim-16_bkz16_blich` | `dim-256-99` | `16` | `1` | `219/100` (`2.190`) | **`222/125` (`1.776`)** | **1.23×** | `3292abd775a9` |
| `dim-20` | `dim-20_bkz20_blich` | `dim-256-99` | `20` | `1` | `1201/500` (`2.402`) | **`383/200` (`1.915`)** | **1.25×** | `49d530d5bfee` |
| `dim-24` | `dim-24_bkz16_blich` | `dim-256-99` | `16` | `135` | `709/200` (`3.545`) | **`2513/1000` (`2.513`)** | **1.41×** | `3add9e9f9a14` |
| `dim-28` | `dim-28_bkz16_blich` | `dim-256-99` | `16` | `164` | `4333/1000` (`4.333`) | **`1457/500` (`2.914`)** | **1.49×** | `e2fff7cde008` |
| `dim-32` | `dim-32_bkz12_blich` | `dim-256-99` | `12` | `192` | `6813/1000` (`6.813`) | **`2001/500` (`4.002`)** | **1.70×** | `2b9d88bbab53` |
| `dim-36` | `dim-36_bkz20_blich` | `dim-256-99` | `20` | `194` | `669/125` (`5.352`) | **`3463/1000` (`3.463`)** | **1.55×** | `aaf19abf011c` |
| `dim-64` | `dim-64_bkz24_blich` | `dim-256-99` | `24` | `573` | `711/50` (`14.220`) | **`909/125` (`7.272`)** | **1.96×** | `18e332af549e` |
| `dim-128` | `dim-128_bkz24_blich` | `dim-512-99` | `24` | `1760` | `989/5` (`197.800`) | **`1307/25` (`52.280`)** | **3.78×** | `d6334f12b721` |

---

## 3. Four New High-Dimension Flagship Tracks (`dim-160..224`, `W <= 2^140`)

Using the untouched Tier-3 (`dim-512-99`, `< 2^144` entry bound) RV64IM coroutine plus `Blichfeldt.lean`, four previously unreached high-dimension BKZ tracks are certified strictly within `W <= 2^140` (forward-compatible with PR #357's `2^256` ceiling):

| Track | Staged Wave-3 Slug | Base Tier | $\beta$ | $T$ | Exact `W` (cycles) | $\log_2 W$ | Exact `S` (bits) | Exact Blichfeldt $\gamma$ |
|---|---|---|---:|---:|---:|---:|---:|---:|
| `dim-160` | `dim-160_bkz24_blich` | `dim-512-99` | `24` | `2232` | `313114460797155997342374113799356783758995` | `137.85` | `81,282,158,336` | **`1413/10` (`141.3`)** |
| `dim-192` | `dim-192_bkz24_blich` | `dim-512-99` | `24` | `3208` | `777322201746679827862906143099525770273363` | `139.16` | `81,308,546,432` | **`381/1` (`381`)** |
| `dim-208` | `dim-208_bkz24_blich` | `dim-512-99` | `24` | `3400` | `1046733019849179182342363323980713733328211` | `139.59` | `81,321,058,816` | **`630/1` (`630`)** |
| `dim-224` | `dim-224_bkz20_blich` | `dim-512-99` | `20` | `5288` | `249584674041369478368788483646655651` | `117.59` | `81,282,895,104` | **`2065/1` (`2065`)** |
