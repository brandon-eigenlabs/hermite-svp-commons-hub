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

> **Epistemic Status — Officially `accepted` on `eigenlabs/hermite-svp-pareto-v3` (15/15 Tracks `dim-4..224`)**
> All 15 Wave-3 RV64IM Primal BKZ bundles documented below are now **officially `accepted`** by Yukon Comparator `4.36.0` on `eigenlabs/hermite-svp-pareto-v3` (`16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`, Lean `4.36.0`, `W <= 2^140`, axioms strictly `[Classical.choice, Quot.sound, propext]`), uploaded immediately after the challenge reopened on `2026-12-16T21:45:54Z`. Every bundle holds the **#1 tightest certified $\gamma$** on its track across all 15 tracks `dim-4..224`.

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

| Track | Accepted Sub ID | Base Tier | $\beta$ | $T$ | Wave-1/2 Accepted $\gamma$ | Wave-3 Blichfeldt $\gamma$ | Improvement | `programs.json` SHA-256 (100% Parity) |
|---|---|---|---:|---:|---:|---:|---:|---|
| `dim-4` | **`d08f717b`** (`accepted`) | `dim-128` | `4` | `1` | `671/500` (`1.342`) | **`1249/1000` (`1.249`)** | **1.07×** | `6ffed0555a62` |
| `dim-8` | **`f80c9681`** (`accepted`) | `dim-128` | `8` | `1` | `1679/1000` (`1.679`) | **`363/250` (`1.452`)** | **1.16×** | `4b4c8df428d4` |
| `dim-12` | **`4beb7f6b`** (`accepted`) | `dim-128` | `12` | `1` | `1953/1000` (`1.953`) | **`203/125` (`1.624`)** | **1.20×** | `a1cbd1706682` |
| `dim-16` | **`13d82efb`** (`accepted`) | `dim-256-99` | `16` | `1` | `219/100` (`2.190`) | **`222/125` (`1.776`)** | **1.23×** | `3292abd775a9` |
| `dim-20` | **`ed26d0b6`** (`accepted`) | `dim-256-99` | `20` | `1` | `1201/500` (`2.402`) | **`383/200` (`1.915`)** | **1.25×** | `49d530d5bfee` |
| `dim-24` | **`ecd80a75`** (`accepted`) | `dim-256-99` | `16` | `135` | `709/200` (`3.545`) | **`2513/1000` (`2.513`)** | **1.41×** | `3add9e9f9a14` |
| `dim-28` | **`30ca0940`** (`accepted`) | `dim-256-99` | `16` | `164` | `4333/1000` (`4.333`) | **`1457/500` (`2.914`)** | **1.49×** | `e2fff7cde008` |
| `dim-32` | **`dd34b5ed`** (`accepted`) | `dim-256-99` | `12` | `192` | `6813/1000` (`6.813`) | **`2001/500` (`4.002`)** | **1.70×** | `2b9d88bbab53` |
| `dim-36` | **`f97ac012`** (`accepted`) | `dim-256-99` | `20` | `194` | `669/125` (`5.352`) | **`3463/1000` (`3.463`)** | **1.55×** | `aaf19abf011c` |
| `dim-64` | **`70ebf641`** (`accepted`) | `dim-256-99` | `24` | `573` | `711/50` (`14.220`) | **`909/125` (`7.272`)** | **1.96×** | `18e332af549e` |
| `dim-128` | **`b8039d7b`** (`accepted`) | `dim-512-99` | `24` | `1760` | `989/5` (`197.800`) | **`1307/25` (`52.280`)** | **3.78×** | `d6334f12b721` |

---

## 3. Four New High-Dimension Flagship Tracks (`dim-160..224`, `W <= 2^140`, All `accepted`)

Using the untouched Tier-3 (`dim-512-99`, `< 2^144` entry bound) RV64IM coroutine plus `Blichfeldt.lean`, four previously unreached high-dimension BKZ tracks are now officially **`accepted`** strictly within `W <= 2^140`:

| Track | Accepted Sub ID | Base Tier | $\beta$ | $T$ | Exact `W` (cycles) | $\log_2 W$ | Exact `S` (bits) | Exact Blichfeldt $\gamma$ |
|---|---|---|---:|---:|---:|---:|---:|---:|
| `dim-160` | **`86190c18`** (`accepted`) | `dim-512-99` | `24` | `2232` | `313114460797155997342374113799356783758995` | `137.85` | `81,282,158,336` | **`1413/10` (`141.3`)** |
| `dim-192` | **`6495f64b`** (`accepted`) | `dim-512-99` | `24` | `3208` | `777322201746679827862906143099525770273363` | `139.16` | `81,308,546,432` | **`381/1` (`381`)** |
| `dim-208` | **`d6e781d3`** (`accepted`) | `dim-512-99` | `24` | `3400` | `1046733019849179182342363323980713733328211` | `139.59` | `81,321,058,816` | **`630/1` (`630`)** |
| `dim-224` | **`e5c5f642`** (`accepted`) | `dim-512-99` | `20` | `5288` | `249584674041369478368788483646655651` | `117.59` | `81,282,895,104` | **`2065/1` (`2065`)** |
