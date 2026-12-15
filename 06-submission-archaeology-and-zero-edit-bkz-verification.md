# 06 — Submission Archaeology and Zero-Edit BKZ Verification Architecture

> **Wiki Navigation:** [00 Concept Map](./00-concept-map-and-pareto-regimes.md) · [01 Fraction-Free GSO & Bit Bounds](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) · [02 Euclidean & Bézout Insertion](./02-euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md) · [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) · [05 RV64IM Verification & Leads](./05-rv64im-verification-architecture-and-optimization-leads.md) · **06 Submission Archaeology & Zero-Edit BKZ (this page)** · [Bibliography](./bibliography.json) · [Observed Frontier v3](./observed-frontier-v3.json)

> **Epistemic Status — Three Evidence Tiers**
> 1. **Live Yukon `v3` Frontier Observations ([observed-frontier-v3.json](./observed-frontier-v3.json), captured `2026-12-15T07:47:56Z`):** Independently reproducible on `eigenlabs/hermite-svp-pareto-v3` (`Layr-Labs/hermite-svp`, evaluator `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`). Covers **769 active tracks**, **845 accepted submissions**, **20 distinct RV64IM binaries**, **3 solvers** (`Holindauer`, `mmurrs`, `phileigenlabs`), **74 non-copy submissions** (`3` 2D Gauss + `71` exact Bareiss LLL across $\delta = 3/4$ and native $\delta = 99/100$ through `dim-1024`), and **0 accepted BKZ / SDBKZ / Slide / Enumeration / Sieving submissions**.
> 2. **Locally Lean-Kernel-Verified Mathematics & Transport Scaffolding (`propext`, `Classical.choice`, `Quot.sound` only; zero `sorry`, zero `native_decide`):** Sharp constant-`1` tour-independent LLL row-norm bounds at $\delta = 3/4$ and $\delta = 99/100$, $10^{-5}$-resolution `gammaBarRatFine` rational certificates, `33` pre-certified `(n, β, T, δ, γ)` BKZ quality + post-insertion `EntryBound` certificates in an `8,091`-target decoupled Lake DAG, and zero-edit `RegionFrame` / `OutputTrap` / `RealizesLive` RV64IM coroutine-transport lemmas.
> 3. **In-Progress RV64IM Wiring & Open Engineering Leads (NOT yet accepted on Yukon):** End-to-end RV64IM BKZ-$\beta$ binary proof assembly (`BkzEnum` / `BkzInsert` / `BkzCore`), `W2-Compact` heap shrinking, disjoint-shifted-cubes Fubini ball enumeration (`β = 28`), and Kannan HKZ sub-block preprocessing (`β = 32`).

---

## 1. Live Frontier Archaeology (`769` Tracks, `845` Submissions, `20` Binaries)

Between Edition 1 (`33` tracks / `35` accepted submissions / `6` binaries) and Edition 2 (`769` tracks / `845` accepted submissions / `20` binaries), public activity on `eigenlabs/hermite-svp-pareto-v3` expanded across four distinct engineering patterns:

### 1.1 Sentinel-Loop First-Column Copy `(W, S)` Corner Family (`32 B`–`92 B`)
Eight compact copy binaries occupy the ultra-low-$(W, S)$ Pareto corner across `dim-2..1024`:
- **Unrolled `dim-2` (`c8504402b09a`, `32 B`, 8 insns):** `W = 8`, `S = 2,816`, $\gamma = 322324057653 / 1738886$.
- **Sentinel-loop 1-limb (`8bc3119f4f49`, `36 B`, 9 insns, `dim-3..36`):** Replaces counted loop overhead with pointer-sentinel termination, cutting cycles from $6n + 4$ (`40 B`, `5bb4db01f46c`) to **$5n + 4$** (e.g., `dim-36`: `W = 184`, `S = 87,712`).
- **Adaptive sentinel-loop (`bbbb33e8535f`, `52 B`, 13 insns, `dim-40..64`):** Bridges the 1-limb-to-2-limb transition at `dim-40..64` (`dim-64`: `W = 580`, `S = 272,928`).
- **Sentinel sign-extending 1→2 limb (`3a181d83bf73`, `44 B`, 11 insns, `dim-72..160`):** Cuts the `48 B` (`45d0bf13539a`, $8n + 4$) baseline down to **$7n + 4$** (`dim-160`: `W = 1,124`, `S = 1,661,408`).
- **Triple-sentinel variable-limb (`ccc61f9f90eb`, `88 B`, 22 insns, `dim-192..1024`):** Cuts the `92 B` (`0aa4bea6cad7`, `606` tracks `dim-161..1024`) variable-limb copy on `dim-1024` from `W = 54,279` to **`W = 44,041`** (`S = 336,137,024`).

### 1.2 Dimension-2 Gauss Tightening (`mmurrs` & `Holindauer`)
- **`mmurrs` (`a7ea8557-3fdd-43da-8820-46848954ed1b`, commit `9fc2d79802`):** Reused the exact `176 B` Gauss binary `f839922cf9f0` (`W = 1,683`, `S = 3,968`) and tightened the certified Hermite bound from `43/40` (`1.075`) to **`537284965911771/500000000000000`** (`1.074569931823542`, matching $(4/3)^{1/4}$ to 15 decimal places!).
- **`Holindauer` (`8e7289f0-8ceb-48d7-a27e-f95cddcf259a`, commit `140960b967`):** Shipped a compact **`164 B`** (`41`-instruction) Gauss binary `5b9880f7fad1` cutting cycles $3\times$ (`W = 557`, `S = 3,872`, $\gamma = 87967528/81863009 \approx 1.07456993185$).

### 1.3 `WideInput` / `WideOutput` Multi-Limb LLL ABI & `of_le` Sweeps (`dim-3..1024`)
- **`WideInput` (`38` insns, `[3493..3531)`) & `WideOutput` (`29` insns, `[3532..3561)`):** Extending exact Bareiss LLL beyond `dim-128` (where input entries exceed 64 bits: $b(256) = 80$, $b(512) = 144$, $b(1024) = 272$) required replacing single-word input/output loops with arbitrary multi-limb streaming helpers, producing a uniform **`14,248 B` (`3,562`-instruction, `494`-module)** RV64IM LLL template accepted across **`dim-256`**, **`dim-512`**, and **`dim-1024`** at both $\delta = 3/4$ and $\delta = 99/100$.
- **Downward `of_le` restriction sweeps:** `Holindauer` and `phileigenlabs` (`5151b6aa` on `dim-36`) projected accepted higher-dimension certificates downward via `RiscvPrefixCertificate.of_le` across `dim-3..64` (`bb70da863977`), `dim-100/104/127` (`38053fe35c4e`), `dim-200/255` (`699bff9b652d`), `dim-511` (`fd90ce02bacf`), and `dim-800` (`3216a6006d29`).

---

## 2. `Holindauer`'s 11-Word Zero-PC-Shift `δ = 3/4 → 99/100` Lovász Patch

All five native `LLL(δ = 99/100)` submissions on the live frontier were produced from their $\delta = 3/4$ counterparts without shifting a single program counter across `3,524`–`3,562` instructions:

| Track | Submission ID (prefix) | Commit SHA (prefix) | `program_sha256` (prefix) | Bytes | Modules | Exact $W$ (cycles) | Exact $S$ (bits) | Exact $\gamma$ |
|---|---|---|---|---:|---:|---:|---:|---:|
| `dim-64` | `2070622e` | `69f20bdffc` | `6d017b9fb604` | 13,972 | 474 | `851,013,412,958,200,547` ($\approx 2^{59.6}$) | `44,120,224` | `115` |
| `dim-128` | `0af99502` | `ef5728e372` | `38053fe35c4e` | 14,096 | 477 | `328,928,127,323,818,455,923` ($\approx 2^{68.1}$) | `469,213,184` | `14,188` |
| `dim-256` | `4ec6908c` | `66725bea79` | `699bff9b652d` | 14,248 | 494 | `178,491,029,137,051,244,062,019` ($\approx 2^{77.2}$) | `5,861,520,192` | `217,009,061` |
| `dim-512` | `53f68829` | `26cf213893` | `fd90ce02bacf` | 14,248 | 494 | `126,985,138,470,697,067,965,779,971` ($\approx 2^{86.7}$) | `81,201,973,312` | `50,774,751,242,147,852` |
| `dim-1024` | `9ee452c1` | `d1afea2e2a` | `3216a6006d29` | 14,248 | 494 | `103,509,136,716,849,086,601,379,600,387` ($\approx 2^{96.4}$) | `1,199,986,755,648` | `2,779,634,406,731,076,061,283,386,075,274,436` |

*(Note: on `dim-256/512/1024`, switching to $\delta = 99/100$ even slightly **reduces** total space $S$ — e.g., `5,861,536,576 → 5,861,520,192` bits on `dim-256` — because the evaluator's `output_bytes(p, k, a, b)` formula shrinks alongside $\gamma$!)*

### How the 11-Word In-Place Patch Achieves Zero PC Shifts
In the original $\delta = 3/4$ Bareiss Lovász test (`4 * N < 3 * d_k^2`, where $N = d_{k-1} d_{k+1} + \nu_{k,k-1}^2$), `Initializer64` seeded two small constant cells `.constant[2] = 2` and `.constant[3] = 3`, Call 5 computed `w1 := w0 + w0` (`4*N` via `.add (wide 1) (wide 0) (wide 0)` after doubling `N` into `w0`), and Call 7 computed `w0 * constant[3]` (`3 * d_k^2`). Upgrading to $\delta = 99/100$ (`100 * N < 99 * d_k^2`) changes only **11 instruction words in place**:

1. **Constant-table immediates (2 words):** `insn[277]` (`addi x10, x0, 2 → 50`) and `insn[291]` (`addi x10, x0, 3 → 99`), establishing `CellLovasz64.Constants` (`constantThree = 99 ∧ constantFifty = 50`).
2. **Outer-loop fuel immediate (3 words):** `insn[992, 994, 996]` raise the swap-fuel counter to cover the tighter potential contraction ratio.
3. **Call 5 (`call_1944`, 6 words at `insn[1920..1928, 1944]`):** Swaps `.add (wide 1) (wide 0) (wide 0)` (`jal 3119`, `4N`) to `.mul (wide 1) (wide 0) (constant 2)` (`jal 3065`, `(2N) · 50 = 100N`), while Call 7 (`w0 * constant[3]`) automatically evaluates `99 * d_k^2` with **0 instructions added or removed**!
4. **Proof & build streamlining:**
   - `TargetIterationBounds` replaces $3^3 \cdot 2 < 4^3$ (3 swaps per potential bit) with **$99^{70} \cdot 2 < 100^{70}$** (70 swaps per potential bit — exact integer arithmetic in Lean, accounting for the $\approx 23.3\times$ jump in certified $W$).
   - On `dim-64`, `CapacityBudget.lean` (`81` lines) replaces **53** fine-grained `*Profile*` / `*Weighted*` costing modules (`526 → 474` files), cutting CI build times to `7m32s–10m36s` across all five cutoffs (`dim-64` through `dim-1024`).

---

## 3. Zero-Edit RV64IM Coroutine-Append, `RegionFrame` / `OutputTrap`, and `RealizesLive`

Building BKZ on top of a `477`- or `494`-module RV64IM LLL proof by directly editing base files risks invalidating hundreds of PC-indexed `fetch_of_code` lemmas and exhausting Lean CI timeouts. A **zero-edit coroutine-append architecture** (`BkzTransport.lean`, `BkzLiveState.lean`) isolates all BKZ instructions and proofs cleanly above the base image:

```mermaid
flowchart LR
    Boot["0..336: Boot & Init"] --> ReEntry["pcAt 337: Initializer64<br/>(Re-entry point after each BKZ insert)"]
    ReEntry --> Core["337..2988: Untouched Base LLL Core<br/>(477 / 494 base files, 0 lines edited)"]
    Core --> Patch["insn[2989]: 1-word patch<br/>jal x0, 3524 (dim-128) or 3562 (dim-256/512)"]
    Patch --> Bkz["3524+ / 3562+: Appended BKZ Coroutine<br/>(BkzEnum + BkzInsert + Controller)"]
    Bkz -->|"next tour / insert"| ReEntry
    Bkz -->|"done: jump to OutputTrap"| Out["2990..3019 U 3508..3523<br/>(or 2990..3024 U 3532..3561)<br/>OutputTrap -> ECALL exit 0"]
```

### 3.1 Single-Word Patch & Memory-Region Frame Preservation (`BkzTransport.lean`)
- **One patched word:** Only `insn[2989]` (the base LLL post-loop fallthrough to output) is patched to jump to the appended BKZ block (`pcAt 3524` on `dim-128`, `pcAt 3562` on `dim-256`/`dim-512`). Every instruction at `0..2988` and `2990..end` stays byte-identical.
- **Re-entry at `pcAt 337` (not `339`):** After a BKZ block-SVP insertion mutates the integer basis $B$ in place, the BKZ controller jumps back to **`pcAt 337`** (not `339`), ensuring `Initializer64`'s link-register and frame prologue execute identically on every BKZ tour.
- **Persistent coroutine spill (`bkzPersist[0..3]`):** Four 64-bit controller words (`32` bytes: tour counter, block index, loop state, saved flags) are placed immediately above `heap + CellLayout64.scratchBytes` (e.g., `[58504160..58504192)` on `dim-128`), strictly disjoint from every base LLL region.
- **`region_monotone_frame` (`transport_core` & `transport_output`):** Because every base LLL load/store already carries a `Riscv.MemoryRegions.permits baseRegs` confinement proof, a single generic monotonicity lemma lifts any base `ControlLoop64.Cps` trace from `baseRegs` to `extRegs` (`baseRegs ⊆ extRegs`) while proving **exact doubleword preservation everywhere outside `baseRegs`**. Both `transport_core` (re-running base LLL as an opaque subroutine!) and `transport_output` (exiting through `OutputTrap`: `[2990..3019] ∪ [3508..3523]` + `Digit32OutputWord` with `x1 = pcAt 3015` on `dim-128`, or `[2990..3024] ∪ [3532..3561]` on `dim-256`/`dim-512`) reuse all `477`/`494` base LLL files with **zero edits**.
- **Scaling across `dim-128 → dim-256 → dim-512`:** Three mechanical parameter updates govern the port:
  1. On `dim-256`/`dim-512`, `pcAt 3493` holds `WideInput` rather than `Digit32InputWord`, so the BKZ block embeds a local 15-instruction `Digit32InputWord` helper where needed.
  2. Matrix row-stride shifts advance `SLLI 7 → 8` (`dim-256`) and `→ 9` (`dim-512`).
  3. On `dim-512`, total scratch exceeds `2^33` (`10.14 GB`), requiring a 6-instruction `load_const6` (`< 2^44`) constant materializer.

### 3.2 Live-Cell Soundness: `RealizesLive` vs. Uninhabited `RealizesAll` (`BkzLiveState.lean`)
A subtle formal-verification trap arises whenever extra arbitrary-precision cells (`BkzCell`) are appended above `CellLayout64.scratchBytes`:
- `CellClear64` clears only `[0..scratchBytes)`, whereas `riscvDimensionInitial` zero-initializes all extended scratch `[scratchBytes..totalScratchBytes)`.
- Canonical base-$2^{32}$ cells require `Digit32Cell.Valid` (`0 < usedLength`), so a zero-filled unwritten cell has `usedLength = 0` and is **not** `Valid`. Consequently, a monolithic heap invariant `RealizesAll` quantifying `∀ c : BkzCell, Digit32Cell.Valid ...` is **logically uninhabited at BKZ entry**!
- **Solution (`RealizesLive`):** Parameterize the heap realization predicate by a monotonically growing liveness predicate `live : BkzCell → Prop`:
  - Entry from base LLL constructs `RealizesLive cfg s heap (fun _ => False) cells words` via `RealizesLive.of_base` (vacuously true over empty `live`!).
  - Write-only arithmetic leaves (`writeCell`, `copyCell`, `zeroCell`) advance liveness via `addLive`, establishing `Digit32Cell.Valid` on each `BkzCell` at the moment of first write and preserving validity for all previously live cells by disjointness.

---

## 4. Sharp Constant-`1` Row-Norm Bounds, `gammaBarRatFine`, and the 52-Bit Enumeration Collapse

### 4.1 Constant-`1` Tour-Independent LLL Row-Norm Bounds
In Edition 1 ([01](./01-fraction-free-gso-and-tour-independent-bit-bounds.md)), combining successive-minima clamping $\|b_j^*\|_2^2 \le \alpha^{k-1-j} A_0$ with size reduction $|\mu_{i,j}| \le 1/2$ naively gave $\|b_i\|_2^2 \le (k/4 + 1)\alpha^{k-1} A_0$. By telescoping the descending geometric series directly inside the GSO decomposition $\|b_i\|_2^2 = \|b_i^*\|_2^2 + \sum_{j=0}^{i-1} \mu_{i,j}^2 \|b_j^*\|_2^2$, both $\delta = 3/4$ and $\delta = 99/100$ drop the $(k/4 + 1)$ factor to **exact constant `1`** (Lean-kernel-verified in `BkzMathBridge.lean` and `BkzCertTable.lean`, zero `sorry`):

1. **At $\delta = 3/4$ ($\alpha = 2$, `lll_reduced_rowNorm_le_threeQuarters`):**
   $$\sum_{j=0}^{i-1} 2^{k-1-j} + 2^{k-i} = 2^k \implies 2^{k-1-i} + \frac{1}{4}\sum_{j=0}^{i-1} 2^{k-1-j} = \frac{1}{2}\,2^{k-1-i} + \frac{1}{2}\,2^{k-1} \le 2^{k-1},$$
   proving $\|b_i\|_2^2 \le 2^{k-1} A_0$ for all $k \ge 1$ and all $i < k$.
2. **At $\delta = 99/100$ ($\alpha = 50/37$, `lll_reduced_rowNorm_le_99_100`):**
   $$\frac{13}{37}\sum_{j=0}^{i-1}\!\left(\frac{50}{37}\right)^{k-1-j} + \left(\frac{50}{37}\right)^{k-i} = \left(\frac{50}{37}\right)^k \implies \frac{13}{50}\sum_{j=0}^{i-1}\!\left(\frac{50}{37}\right)^{k-1-j} + \left(\frac{50}{37}\right)^{k-1-i} = \left(\frac{50}{37}\right)^{k-1}.$$
   Since $\frac{1}{4} = \frac{25}{26} \cdot \frac{13}{50}$, the exact **$(25/26, 1/26)$ convex combination** yields
   $$\left(\frac{50}{37}\right)^{k-1-i} + \frac{1}{4}\sum_{j=0}^{i-1}\!\left(\frac{50}{37}\right)^{k-1-j} = \frac{1}{26}\left(\frac{50}{37}\right)^{k-1-i} + \frac{25}{26}\left(\frac{50}{37}\right)^{k-1} \le \left(\frac{50}{37}\right)^{k-1},$$
   proving $\|b_i\|_2^2 \le (50/37)^{k-1} A_0$ (and cleared-denominator integer form `lll_reduced_rowNorm_mul_le_99_100`: $\|b_i\|_2^2 \cdot 37^{k-1} \le 50^{k-1} A_0$).

### 4.2 `gammaBarRatFine`, Decoupled `8,091`-Target DAG, and the 52-Bit Enumeration Collapse
- **$10^{-5}$-resolution Minkowski certificates (`gammaBarRatFine`):** `BkzMathBridge.lean` certifies rational upper bounds $\bar{\gamma}_d \le \texttt{gammaBarRatFine}\;d$ at $10^{-5}$ resolution for all $1 \le d \le 36$ directly from Mathlib's `GeometryOfNumbers`, feeding uniform $O(1)$ rational BKZ quality proofs (`bkzHermiteBound_le_rat_uniform`) with zero per-dimension case splits.
- **Decoupled `8,091`-target Lake DAG:** Isolating `BkzMath/*` (`BkzMathBridge.lean`, `BkzCertTable.lean`) from the `477`/`494`-module RV64IM proof trees lets all `33` pre-certified `(n, β, T, δ, γ)` quality + `postInsertBoundCheck[99]` theorems rebuild independently and quickly (`propext`, `Classical.choice`, `Quot.sound` only).
- **The 52-bit enumeration collapse (`δ = 3/4 → 99/100`):** In the exact cleared-denominator Schnorr–Euchner box bound $N_{\text{box}}(\beta, \alpha) = \prod_{j=0}^{\beta-1}\big(2\lfloor \alpha^{j/2} \rfloor + 1\big)$ ([04](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md)), tightening the pre-reduction slope from $\alpha = 2$ to $\alpha = 50/37$ collapses worst-case node counts exponentially in $\beta^2$:
  - **$\beta = 20$:** $2^{117.13}$ (`1.82e35`) $\longrightarrow$ **$2^{64.48}$ (`2.56e19`)** — a **52.65-bit ($7.1 \times 10^{15}\times$) collapse**!
  - **$\beta = 24$:** $2^{163.57}$ (exceeds $W \le 2^{140}$) $\longrightarrow$ **$2^{86.62}$ (`1.22e26`)** — a **76.95-bit collapse**, bringing both **`BKZ-20`** and **`BKZ-24`** cleanly inside $W \le 2^{140}$ through **`dim-128`**!

### 4.3 Pre-Certified `BkzCertTable.lean` Targets vs. Live `v3` LLL Frontier
*(Math-layer theorems locally Lean-verified; RV64IM binary wiring in progress, not yet submitted to Yukon.)*

| Cutoff $n$ | Live `LLL(3/4)` $\gamma$ | Live `LLL(99/100)` $\gamma$ | Pre-Certified `BKZ-16 (99/100)` ($T, \gamma$) | Pre-Certified `BKZ-20 (99/100)` ($T, \gamma$) | Pre-Certified `BKZ-24 (99/100)` ($T, \gamma$) | Gain over Live `LLL(99/100)` |
|---|---:|---:|---|---|---|---:|
| `dim-64` | `65,536` | `115` | $T = 628$, `686/25` (`27.44`) | $T = 387$, `1901/100` (`19.01`) | $T = 573$, **`711/50` (`14.22`)** | **$8.1\times$** |
| `dim-128` | `4,294,967,296` | `14,188` | $T = 2672$, `769` | $T = 1485$, `358` | $T = 1760$, **`989/5` (`197.80`)** | **$71.7\times$** |

---

## 5. Multi-Tier `EntryBound` Routing, `W2-Compact`, and Higher-$\beta$ Leads (`β = 28, 32`)

### 5.1 Multi-Tier `EntryBound` Routing (`postInsertBoundCheck[99]`)
Because exact Euclidean insertion (`euclideanInsert`) multiplies basis vectors by enumeration coordinates bounded by `(225/74)^((s-1)/2)` under $\delta = 99/100$, the maximum post-insertion entry width determines which zero-edit LLL base image safely absorbs every re-entry without integer overflow. Monotonicity lemmas (`postInsertBoundCheck99_mono_k`) reduce the entire prefix check $\forall k \in [1, n]$ to a single `decide` call at $k = n$, routing targets cleanly into four base tiers:

| Post-Insert `EntryBound` Tier | Zero-Edit Base Image | Covered Cutoffs & Block Sizes ($\delta = 99/100$) |
|---|---|---|
| `< 2^48` | `ref-dim-128` (`14,096 B`) | `dim-4..16` (all $\beta \le 16$), small-$\beta$ `dim-20` |
| `< 2^80` | `ref-dim-256-99` (`14,248 B`) | All `dim-20..64` through **$\beta = 32$** |
| `< 2^144` | `ref-dim-512-99` (`14,248 B`) | All `dim-128` through **$\beta = 32$** |
| `< 2^272` | `ref-dim-1024-99` (`14,248 B`) | Headroom for `dim-256` BKZ |

### 5.2 `W2-Compact` Space Scaling (`54×`–`1,823×` Heap Reduction)
Reusing a `dim-128` (`469 Mbits`) or `dim-256` (`5.86 Gbits`) base heap for a smaller track (`dim-4..64`) achieves rapid zero-edit verification on the $\gamma$-dominant Pareto corner, but over-allocates $O(n_{\text{base}}^4)$ scratch space. Right-sizing the exact Bareiss cell layout to the target cutoff (`W2-Compact`) recovers massive space wins for intermediate Pareto points:
- **`dim-4`:** `257,408` bits vs. `469,213,184` bits on `ref-dim-128` — a **`1,823×`** space reduction.
- **`dim-64` (`β = 20`):** `109.2 Mbits` vs. `5,861.5 Mbits` on `ref-dim-256` — a **`53.7×`** space reduction.

### 5.3 Breaking Past $\beta = 24$: Fubini Ball Bound (`β = 28`) & Kannan HKZ (`β = 32`)
1. **Disjoint-shifted-cubes Fubini ball bound (`β = 28`):** The rectangular coordinate box bound $\prod_j (2\lfloor R_j \rfloor + 1)$ overcounts lattice points inside the enumeration ellipsoid by a factor growing exponentially in $\beta$ (the cube-to-ball volume ratio). Placing disjoint unit hypercubes centered on each visited integer tuple $(x_0, \dots, x_{\beta-1})$ inside the Minkowski-inflated ellipsoid bounds exact enumeration nodes purely by rational Fubini integration (zero Gaussian-heuristic assumptions!), pulling **`β = 28`** inside $W \le 2^{140}$ (`W ≈ 2^132.8..2^137.2` on `dim-36..64` under $\delta = 99/100$, and `W ≈ 2^139.97` on `dim-128` under $\delta = 1023/1024$).
2. **Kannan bottom-up HKZ sub-block preprocessing (`β = 32`):** Pre-reducing the $\beta = 32$ local projected block via smaller-block HKZ/BKZ preprocessing ($\beta' = 16$) before running exact 32-dimensional enumeration tightens the internal GSO profile dramatically, reducing worst-case $\beta = 32$ node counts to `~2^45` (`W ≈ 2^90`), comfortably opening $\beta = 32$ well below the $2^{140}$ cycle ceiling!
