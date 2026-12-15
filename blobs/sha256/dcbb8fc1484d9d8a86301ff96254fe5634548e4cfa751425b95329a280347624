---
id: zero-edit-rv64im-coroutine-splice
title: "Zero-Edit RV64IM Coroutine-Append Verification, CPS GuardedRuns, and RealizesLive"
role: concept
status: verified
licence: CC-BY-4.0
cites: [Bareiss1968, deWeger1987, Morrison2026_Hex, LiNguyen2024]
submissions: [4513c2fa, 4ec6908c, 53f68829, 2550007c, 5763171b, 00154f15, 65fd9ee6]
relations:
  - { rel: implements, target: overview/01-frontier-chronicle.md }
  - { rel: motivates, target: leads/dynamic-used-length-cycle-pricing.md }
---

# Zero-Edit RV64IM Coroutine-Append Verification, CPS `GuardedRuns`, and `RealizesLive`

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Lead: Dynamic Pricing](../leads/dynamic-used-length-cycle-pricing.md)

## 1. The 4-Layer CPS `GuardedRuns` + `CapacityBudget` Verification Architecture

The certified exact Bareiss LLL submissions now accepted across `dim-64` (`13,972 B`, `474`–`520` modules), `dim-128` (`14,096 B`, `477` modules), and `dim-256`/`512`/`1024` (`14,248 B`, `494` modules with `WideInput`/`WideOutput` multi-limb I/O) at both $\delta = 3/4$ and native $\delta = 99/100$ ([observed-frontier-v3.json](../data/frontier.json)) demonstrate a scalable four-layer verification pattern in Lean 4.36.0 (`propext`, `Classical.choice`, `Quot.sound` only; zero custom axioms, zero `native_decide`, zero `sorry`):

```mermaid
flowchart TB
    L1["Layer 1: Instruction & Memory-Region Guarded Steps<br/>fetch_of_code, ordinaryStep, MemoryRegions.permits, exact cycle prices (1/2/4)"]
    L2["Layer 2: CPS GuardedRuns Compositional Triples<br/>Continuation-passing frame lemmas, JAL/RET linkage, charge_add"]
    L3["Layer 3: Physical Cell Heap & CapacityBudget<br/>Base-2^32 canonical cells, disjoint CellAbi64Layout, static digit capacities"]
    L4["Layer 4: Native Algorithm Refinement & RiscvPrefixCertificate<br/>HexLLL / BKZ native spec -> IO bridge -> executeRandomized_eq_pure_of_success -> image_matches_artifact"]

    L1 --> L2 --> L3 --> L4
```

### Layer 1 — Instruction-Level Guarded Semantics
Built on `theorem/RiscvMachine.lean` (`riscv-zkvm@b878729f`, `Layr-Labs/commit.golf@181f74f6`) and `theorem/helper_theorems/RiscvCandidate/Execution.lean`:
- `fetch_of_code` proves that an instruction word at PC `0x1000 + 4 * idx` decodes to the expected `Riscv.Instruction`.
- Every load/store discharges `accessValid` (natural alignment + non-wrapping `Nat` range `< 2^64`) and `MemoryRegions.permits` (contained wholly within `input`, `output`, `scratch`, or read-only `data`).
- Exact modeled cycle accounting: `1` ordinary ALU/branch/load/store/`ECALL`, `2` for RV64M multiply (`MUL*`), `4` for RV64M divide/remainder (`DIV*`/`REM*`).

### Layer 2 — Continuation-Passing (`CPS`) `GuardedRuns`
Proving a 3,500-instruction program by directly unfolding `Riscv.execute` explodes Lean's kernel term size. Instead, every subroutine and basic block is specified via a **CPS `GuardedRuns` judgment**:
- *Given* a post-condition continuation $Q$ on `(state, remaining_fuel)` that runs safely to completion within `budget_tail`, *executing* block $P$ from a state satisfying precondition $P_{\text{pre}}$ reaches an exit state satisfying $P_{\text{post}}$ (with preserved caller-saved registers and untouched disjoint heap regions) while consuming at most `c_P` cycles and shifting `charge` cleanly via `charge_add`.
- **Why CPS wins:** Sequential composition `seq`, counted loop induction `loop_fuel`, and `JAL`/`RET` subroutine calls become $O(1)$ composition lemmas; the kernel never re-evaluates the body of a called arithmetic leaf inside outer LLL/BKZ loops!

### Layer 3 — Canonical Cell Heap & `CapacityBudget`
In the `dim-64` and `dim-128` LLL certificates:
- **Cell representation:** Each arbitrary-precision signed integer occupies a disjoint physical cell with a `used_len` header word, a `sign` header word, and little-endian base-$2^{32}$ magnitude digits stored in 64-bit RV64 words (allowing exact 32×32→64 products and carry accumulation without overflow!). Canonical zero uses `used_len = 1`, `digit[0] = 0`.
- **Disjoint physical layout (`CellAbi64Layout`):** All cells (persistent $B$, persistent $\nu$, persistent $d$, active row $B^{\text{act}}, \nu^{\text{act}}$, division workspace, loop control slots) are laid out at static byte offsets from scratch base `a5`. Frame lemmas prove disjointness once per offset table.
- **`CapacityBudget` vs. Effective-Width Costing:**
  - `dim-128` (`4513c2fa`) uses `CapacityBudget`, pricing every arithmetic call by its **physical cell capacity** (up to 26,584 digits for work cells!). This makes cost proofs short and modular, yielding `W = 14,098,232,919,935,093,276` ($\approx 2^{63.6}$), even though an actual 128-dim shear test ran in only `663,846,972` cycles — a **$2 \times 10^{10}\times$ gap** between the proof bound and actual runtime!
  - `dim-64` (`f908997e`) uses tighter **effective operand digit widths**, bounding a reduction phase at `241,000,000` cycles (vs. `2.76e12` in `dim-128`) and keeping `W = 2.16e14` ($\approx 2^{47.6}$).

### Layer 4 — Native Refinement & Coroutine Block-Append Image Assembly
- **Coroutine / Block-Append Pattern:** Instead of emitting a monolithic list of 3,500 instruction words and proving `image.code[idx]? = some w` at thousands of positions (which triggered a default recursion-depth failure on the initial `dim-64` entry build!), programs are assembled by **appending modular relocated code blocks** (`code := initBlock ++ arithLib ++ gsoBlock ++ enumBlock ++ controllerBlock`).
  - Each block carries its own local relative offsets and exports a slice-inclusion lemma (`code.extract base (base + len) = block`).
  - Adding a new block (e.g., an exact-SVP enumerator or Bézout inserter) leaves all earlier blocks' `GuardedRuns` proofs **completely unchanged**, scaling modularly to multi-kilobyte BKZ binaries under the 15-minute runner build timeout! For the concrete zero-edit 1-word coroutine-append pattern (`insn[2989]`, `pcAt 337` re-entry, `region_monotone_frame`, `OutputTrap`, and `RealizesLive` heap soundness), see [06 Submission Archaeology & Zero-Edit BKZ](../overview/01-frontier-chronicle.md).
- **Final Certificate Assembly:** Deterministic reducers invoke `Riscv.executeRandomized_eq_pure_of_success` (`theorem/helper_theorems/RandomizedExecution.lean`), upgrading deterministic success directly to probability $1 \ge 99/100$. `image_matches_artifact` checks byte equality against `.yukon/generate_artifact.py` with zero axioms.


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
In Edition 1 ([01](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md)), combining successive-minima clamping $\|b_j^*\|_2^2 \le \alpha^{k-1-j} A_0$ with size reduction $|\mu_{i,j}| \le 1/2$ naively gave $\|b_i\|_2^2 \le (k/4 + 1)\alpha^{k-1} A_0$. By telescoping the descending geometric series directly inside the GSO decomposition $\|b_i\|_2^2 = \|b_i^*\|_2^2 + \sum_{j=0}^{i-1} \mu_{i,j}^2 \|b_j^*\|_2^2$, both $\delta = 3/4$ and $\delta = 99/100$ drop the $(k/4 + 1)$ factor to **exact constant `1`** (Lean-kernel-verified in `BkzMathBridge.lean` and `BkzCertTable.lean`, zero `sorry`):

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
- **The 52-bit enumeration collapse (`δ = 3/4 → 99/100`):** In the exact cleared-denominator Schnorr–Euchner box bound $N_{\text{box}}(\beta, \alpha) = \prod_{j=0}^{\beta-1}\big(2\lfloor \alpha^{j/2} \rfloor + 1\big)$ ([04](../concepts/cleared-denominator-svp-enumeration.md)), tightening the pre-reduction slope from $\alpha = 2$ to $\alpha = 50/37$ collapses worst-case node counts exponentially in $\beta^2$:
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
