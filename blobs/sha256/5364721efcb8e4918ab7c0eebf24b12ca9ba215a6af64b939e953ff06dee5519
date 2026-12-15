# 06 — Submission Archaeology and Zero-Edit BKZ Verification Architecture

> **Wiki Navigation:** [00 Concept Map](./00-concept-map-and-pareto-regimes.md) · [01 Fraction-Free GSO & Bit Bounds](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) · [02 Euclidean & Bézout Insertion](./02-euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md) · [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) · [05 RV64IM Verification & Leads](./05-rv64im-verification-architecture-and-optimization-leads.md) · **06 Submission Archaeology & Zero-Edit BKZ (this page)** · [07 Blichfeldt Tightening & Voronoi Crossover](./07-blichfeldt-tightening-and-voronoi-crossover.md) · [Bibliography](./bibliography.json) · [Observed Frontier v3](./observed-frontier-v3.json)

> **Epistemic Status — Three Evidence Tiers (Edition 3)**
> 1. **Live Yukon `v3` Baseline Snapshot ([observed-frontier-v3.json](./observed-frontier-v3.json), captured `2026-12-15T07:47:56Z`):** Independently reproducible baseline on `eigenlabs/hermite-svp-pareto-v3` (`Layr-Labs/hermite-svp`, evaluator `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`): **769 active tracks**, **845 accepted submissions**, **20 distinct RV64IM binaries**, **3 solvers** (`Holindauer`, `mmurrs`, `phileigenlabs`), **74 non-copy submissions** (`3` 2D Gauss + `71` exact Bareiss LLL), and **0 prior BKZ submissions**.
> 2. **End-to-End Lean 4.36.0 + RV64IM Verified & Live-Submitted BKZ Suite (`31` verified bundles across `11` tracks `dim-4..128`, Edition 3):** All **31** full RV64IM binaries (`5,086` insns on Tier 1 `dim-128`, `5,140` insns on Tier 2 `dim-256-99`, `5,398` insns on Tier 3 `dim-512-99`) passed concrete RV64IM execution, `.yukon/verify.py check-submission`, `.yukon/generate_artifact.py`, `lake build +RiscvMain:olean` (`image = RiscvArtifact.image := by rfl`), and `#print axioms` strictly `⊆ [propext, Classical.choice, Quot.sound]` with **zero edits to all 477/494 base LLL files**. **8** distinct-track flagships are already officially **accepted** on `eigenlabs/hermite-svp-pareto-v3` (`dim-4_bkz4` `2550007c`, `dim-8_bkz8` `79cd32f1`, `dim-12_bkz12` `5bac28e2`, `dim-16_bkz16` `686ab0ab`, `dim-20_bkz20` `5763171b`, `dim-28_bkz16` `b730c798`, `dim-32_bkz12` `20e4a705`, `dim-64_bkz24` `00154f15`), with `dim-24_bkz16` (`cfc27b35`), `dim-36_bkz20` (`86febdac`), `dim-128_bkz24` (`65fd9ee6`), and `8` Wave-B secondary block lengths currently validating (`19/31` uploaded live; remaining `12/31` verified and queued behind per-track concurrency).
> 3. **Open Next-Wave Engineering Leads (NOT yet implemented/submitted):** `Combo-A` Blichfeldt/Mordell zero-code-edit $\gamma$ tightening and deterministic Micciancio–Voulgaris Voronoi Cell (`Vor(L)/Enum2V`, [07](./07-blichfeldt-tightening-and-voronoi-crossover.md)), `W2-Compact` heap shrinking, disjoint-shifted-cubes Fubini ball enumeration (`β = 28`), and Kannan HKZ sub-block preprocessing (`β = 32`).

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
  3. On `dim-512` (`ref-dim-512-99`, `5,398` instructions / `21,592` bytes), total scratch exceeds `2^33` (`10.14 GB`), requiring a 7-instruction `loadConst7` (`< 2^44`) constant materializer (`4 × 11`-bit chunks) while keeping `stride < 2^33` and `tours < 2^33` on `loadConst5`.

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

### 4.3 Complete Verified 31-Bundle RV64IM BKZ Portfolio (`dim-4..128`, Edition 3)
*(All 31 bundles locally verified end-to-end across all 5 Comparator/Lean/RV64IM checks with strictly standard axioms `[propext, Classical.choice, Quot.sound]`, mutually Pareto-non-dominated on every multi-$\beta$ track. `dim-4_bkz4`, `dim-8_bkz8`, `dim-12_bkz12`, `dim-16_bkz16`, `dim-20_bkz20`, `dim-28_bkz16`, `dim-32_bkz12`, and `dim-64_bkz24` are officially `accepted` on `eigenlabs/hermite-svp-pareto-v3` as of Edition 3 publication.)*

| Track | Algorithm | Base Tier | $T$ | Exact $W$ (cycles) | Exact $S$ (bits) | Exact $\gamma$ | `programs.json` SHA-256 | Yukon `v3` Submission |
|---|---|---|---:|---:|---:|---:|---|---|
| `dim-4` | `BKZ-4` | `dim-128` | 1 | `56392931679990097728` | `469968448` | `671/500` (`1.342`) | `6ffed0555a62` | `2550007c` *(accepted)* |
| `dim-4` | `BKZ-3` | `dim-128` | 10 | `437045220518329356606` | `469813184` | `351/250` (`1.404`) | `a930dddccc66` | `1e79a683` *(validating)* |
| `dim-8` | `BKZ-8` | `dim-128` | 1 | `112785970550026440668` | `470753344` | `1679/1000` (`1.679`) | `4b4c8df428d4` | `79cd32f1` *(accepted)* |
| `dim-8` | `BKZ-4` | `dim-128` | 32 | `3172102407037965178624` | `469968448` | `2019/1000` (`2.019`) | `489eeacfffd8` | `c5685d06` *(validating)* |
| `dim-12` | `BKZ-12` | `dim-128` | 1 | `4261051269352479046460` | `471800384` | `1953/1000` (`1.953`) | `a1cbd1706682` | `5bac28e2` *(accepted)* |
| `dim-12` | `BKZ-6` | `dim-128` | 56 | `8698609750552894938352` | `470328128` | `322/125` (`2.576`) | `312c3ec95642` | `e10ed2ee` *(validating)* |
| `dim-16` | `BKZ-16` | `dim-256-99` | 1 | `2863457567365459063617642` | `5859484480` | `219/100` (`2.190`) | `3292abd775a9` | `686ab0ab` *(accepted)* |
| `dim-16` | `BKZ-8` | `dim-128` | 81 | `17143512339017670924396` | `470792768` | `391/125` (`3.128`) | `ccd4340dc489` | `84e52104` *(validating)* |
| `dim-20` | `BKZ-20` | `dim-256-99` | 1 | `79228162514264337593543950336` | `5863300000` | `1201/500` (`2.402`) | `49d530d5bfee` | `5763171b` *(accepted)* |
| `dim-20` | `BKZ-16` | `dim-256-99` | 108 | `368019731670200170941143197` | `5860249280` | `2907/1000` (`2.907`) | `1741b99f0196` | `6a6f808f` *(validating)* |
| `dim-20` | `BKZ-12` | `dim-256-99` | 108 | `366442101518860065382325029` | `5857743296` | `3329/1000` (`3.329`) | `6d4f1e549368` | *(verified, queued)* |
| `dim-20` | `BKZ-8` | `dim-128` | 108 | `28943826773969126292384` | `470920896` | `4187/1000` (`4.187`) | `030772638b27` | *(verified, queued)* |
| `dim-20` | `BKZ-4` | `dim-128` | 195 | `52248051205501043281056` | `470018496` | `6523/1000` (`6.523`) | `27f34d9fff01` | *(verified, queued)* |
| `dim-24` | `BKZ-16` | `dim-256-99` | 135 | `557763047741684719961859052` | `5861016128` | `709/200` (`3.545`) | `3add9e9f9a14` | `cfc27b35` *(validating)* |
| `dim-24` | `BKZ-8` | `dim-256-99` | 135 | `554393136504396678511583332` | `5855951424` | `702/125` (`5.616`) | `42b46555900a` | *(verified, queued)* |
| `dim-28` | `BKZ-16` | `dim-256-99` | 164 | `796984772052862251873138101` | `5861785024` | `4333/1000` (`4.333`) | `e2fff7cde008` | `b730c798` *(accepted)* |
| `dim-28` | `BKZ-8` | `dim-256-99` | 170 | `819452314777550101523899487` | `5856171968` | `1507/200` (`7.535`) | `af12548652be` | `f94c324e` *(validating)* |
| `dim-32` | `BKZ-12` | `dim-256-99` | 192 | `1062557229111222377348048905` | `5859098432` | `6813/1000` (`6.813`) | `2b9d88bbab53` | `20e4a705` *(accepted)* |
| `dim-32` | `BKZ-8` | `dim-256-99` | 230 | `1272819528795066274508581887` | `5856394560` | `253/25` (`10.120`) | `748c57b13f6f` | `a2713748` *(validating)* |
| `dim-32` | `BKZ-4` | `dim-256-99` | 538 | `2977051874976924958025008683` | `5854444352` | `2113/100` (`21.130`) | `6c5d256e7fd7` | *(verified, queued)* |
| `dim-36` | `BKZ-20` | `dim-256-99` | 194 | `12636285833439405351592671182767` | `5867943360` | `669/125` (`5.352`) | `aaf19abf011c` | `86febdac` *(validating)* |
| `dim-36` | `BKZ-8` | `dim-256-99` | 299 | `1868087110982910796603001842` | `5856619200` | `1359/100` (`13.590`) | `fc1cdd5a47ee` | *(verified, queued)* |
| `dim-36` | `BKZ-4` | `dim-256-99` | 690 | `4310736844689010367327239807` | `5854523840` | `3127/100` (`31.270`) | `2ea885592ed4` | *(verified, queued)* |
| `dim-64` | `BKZ-24` | `dim-256-99` | 573 | `1680170924407485386061515006063139002854` | `5885112640` | `711/50` (`14.220`) | `18e332af549e` | `00154f15` *(accepted)* |
| `dim-64` | `BKZ-20` | `dim-256-99` | 387 | `139186764219719338077542251092616` | `5876234048` | `1901/100` (`19.010`) | `33dabc3d1110` | `cdacf72d` *(validating)* |
| `dim-64` | `BKZ-16` | `dim-256-99` | 628 | `7348500318273567924220472733` | `5868797248` | `686/25` (`27.440`) | `0b0aa5f194be` | *(verified, queued)* |
| `dim-64` | `BKZ-8` | `dim-256-99` | 905 | `10176844517854514945967644282` | `5858249024` | `215/2` (`107.500`) | `0241b2f34582` | *(verified, queued)* |
| `dim-128` | `BKZ-24` | `dim-512-99` | 1760 | `126493607631616907893906244544737788239211` | `81258260608` | `989/5` (`197.800`) | `d6334f12b721` | `65fd9ee6` *(validating)* |
| `dim-128` | `BKZ-20` | `dim-512-99` | 1485 | `13112345726641924555170020219644656` | `81228354176` | `358/1` (`358.000`) | `c10518554249` | *(verified, queued)* |
| `dim-128` | `BKZ-16` | `dim-512-99` | 2672 | `43121638802726313713641153109435` | `81203379328` | `769/1` (`769.000`) | `fc432adb9c18` | *(verified, queued)* |
| `dim-128` | `BKZ-8` | `dim-512-99` | 4023 | `64879500917788203940473507254634` | `81168224384` | `12227/1` (`12227.000`) | `7c35901cca29` | *(verified, queued)* |

*(Flagship gains over live native `LLL(99/100)`: **`8.09×`** tighter on `dim-64` (`115 → 14.220`, accepted) and **`71.73×`** tighter on `dim-128` (`14,188 → 197.800`), plus **`12,245×`** tighter on `dim-36` (`65,536 → 5.352`) and **`27,284×`** tighter on `dim-20` (`65,536 → 2.402`, accepted).)*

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
