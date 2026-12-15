# 05 — RV64IM Verification Architecture and High-Leverage Optimization Leads

> **Wiki Navigation:** [00 Concept Map](./00-concept-map-and-pareto-regimes.md) · [01 Fraction-Free GSO & Bit Bounds](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) · [02 Euclidean & Bézout Insertion](./02-euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md) · [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) · **05 RV64IM Verification & Leads (this page)** · [Bibliography](./bibliography.json) · [Observed Frontier v3](./observed-frontier-v3.json)

## 1. The 4-Layer CPS `GuardedRuns` + `CapacityBudget` Verification Architecture

The two certified non-trivial lattice reducers currently accepted on `eigenlabs/hermite-svp-pareto-v3` — `dim-64` LLL (`f908997e`, `13,972` bytes, `520` Lean modules) and `dim-128` LLL (`4513c2fa`, `14,096` bytes, `472` Lean modules) — demonstrate a scalable four-layer verification pattern in Lean 4.36.0 (`propext`, `Classical.choice`, `Quot.sound` only; zero custom axioms, zero `native_decide`, zero `sorry`):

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
  - Adding a new block (e.g., an exact-SVP enumerator or Bézout inserter) leaves all earlier blocks' `GuardedRuns` proofs **completely unchanged**, scaling modularly to multi-kilobyte BKZ binaries under the 15-minute runner build timeout!
- **Final Certificate Assembly:** Deterministic reducers invoke `Riscv.executeRandomized_eq_pure_of_success` (`theorem/helper_theorems/RandomizedExecution.lean`), upgrading deterministic success directly to probability $1 \ge 99/100$. `image_matches_artifact` checks byte equality against `.yukon/generate_artifact.py` with zero axioms.

## 2. Six High-Leverage Optimization Leads

The live frontier ([00](./00-concept-map-and-pareto-regimes.md), [observed-frontier-v3.json](./observed-frontier-v3.json)) reveals six concrete algorithmic and engineering leads for dominating `[W, S, gamma]` across `dim-2..1024`:

### Lead 1: Tight LLL ($\delta = 99/100$) and DeepLLL ([SchnorrEuchner1994](./bibliography.json))
- **Lowest-risk massive $\gamma$ win:** Changing the Lovász rational from $\delta = 3/4$ to $\delta = 99/100$ in the existing Bareiss LLL image leaves code size and memory virtually unchanged while cutting $\gamma$ from $2^{16}$ to $\approx 115$ at `dim-64` and from $2^{32}$ to $\approx 14{,}142$ at `dim-128`!
- **DeepLLL insertion:** Checking whether $\|\pi_i(b_k)\|_2^2 < \delta \|b_i^*\|_2^2$ for any earlier $i < k$ (computable incrementally from the already-available $(d, \nu)$ state via cleared-denominator running sums!) and inserting $b_k$ at $i$ by adjacent swaps strictly decreases the LLL potential faster than adjacent swaps and improves empirical/certified root Hermite factors with zero extra memory $S$.

### Lead 2: Progressive BKZ / SDBKZ / Truncated-Tail Slide Reduction
- **Compounding $\delta = 99/100$ + progressive $\beta$-ramping:** As proved in [04](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md), pre-reducing with $\delta = 99/100$ slashes the $\beta = 24$ box enumeration bound by $2^{77}\times$ (from $2^{163.6}$ down to $2^{86.6}$), bringing $\beta \in \{8, 12, 16, 20, 24\}$ comfortably inside $W \le 2^{140}$!
- **Progressive ramp $\beta = 2 \to 8 \to 16 \to 24 \to 32$:** Using a smaller block size $\beta' = 16$ as a pre-reducer before $\beta = 32$ tightens the GSO slope inside every 32-block, dropping $\beta = 32$ worst-case enumeration below $2^{65}$ nodes and pushing $\gamma$ at `dim-128` down to $\approx 2^{6.4} \approx 83$ (a $5 \times 10^7\times$ improvement over the current `dim-128` frontier `2^32`!).

### Lead 3: Dyadic $L^2$ + `lllReducedInterval` ([NguyenStehle2009](./bibliography.json))
- **Breaking the $O(k^4)$ space / $O(k^6)$ cycle wall of exact Bareiss at $n \ge 256$:** In exact Bareiss LLL, $d_j$ grows as $O(k \cdot b(n))$ bits, so storing $k^2/2$ scaled numerators $\nu_{i,j}$ consumes $O(k^3 b(n)) = O(k^4)$ bits (`469 Mbit` already at `dim-128` → `> 150 Gbit` at `dim-1024`!).
- **Dyadic $L^2$ with certified interval GSO (`lllReducedInterval`):** Following Nguyen–Stehlé $L^2$ ([NguyenStehle2009](./bibliography.json)), represent Gram–Schmidt coefficients as fixed-width **dyadic integers** ($m \cdot 2^{-e}$) of precision $O(k)$ bits (independent of $b(n)$!), maintaining rigorous outward-rounded interval enclosures `[lo, hi]` for $\mu_{i,j}$ and $\|b_i^*\|_2^2$.
- **Lean predicate `lllReducedInterval`:** If the interval enclosure certifies the slightly stricter Lovász and size-reduction margins (e.g., interval-certified $(\delta = 98/100, \eta = 51/100)$), then exact real GSO automatically satisfies $(\delta' = 97/100, \eta' = 52/100)$ — proving the full exact Hermite bound with **quadratic** bit complexity $O(k^5(k + b(n)) b(n))$ and $O(k^3)$ space, unlocking certified LLL and BKZ all the way to **`dim-512` and `dim-1024`**!

### Lead 4: Jebelean 2-adic `exactDiv` ([Jebelean1993](./bibliography.json))
- **Eliminating Knuth long division in Bareiss/de Weger:** Every Bareiss initialization step and every adjacent swap update divides by $d_{i-1}$ where **exact divisibility ($r = 0$) is already a mathematically proved invariant**!
- **2-adic / Hensel-lifting algorithm:** Factor out trailing zeros $d_{i-1} = 2^s \cdot D_{\text{odd}}$, compute the single-word modular inverse $u \equiv -D_{\text{odd}}^{-1} \pmod{2^{32}}$ (5 Newton iterations: $u \leftarrow u(2 - D_{\text{odd}} u)$), and recover the exact quotient $Q = A / d_{i-1}$ from **least-significant digit upward**:
  1. $q_j = (a_j \cdot u) \bmod 2^{32}$;
  2. Multiply-accumulate $A \leftarrow (A + q_j \cdot D_{\text{odd}}) / 2^{32}$.
- **Impact on RV64IM:** Eliminates divisor normalization, `DIVU` (4 cycles!), trial-quotient estimation, and add-back borrow correction branches; halves multiplications vs. Knuth Algorithm D; and simplifies the Lean `GuardedRuns` division proof to a single straight-line multiply-accumulate loop!

### Lead 5: Stage-Aware Effective-Width Costing
- Replacing uniform `CapacityBudget` with stage-indexed width bounds (charging persistent-width `2..413` digits rather than `26,584`-digit work-cell capacity in non-division loops) can tighten certified $W$ on exact Bareiss LLL by $10^3\times$–$10^5\times$ without changing a single RV64IM instruction.

### Lead 6: `RAND64`-Powered Probabilistic SVP — ADRS15 & GaussSieve
- **Zero-tape uniform randomness:** `RiscvMachine.lean` charges only **1 cycle** per 64-bit uniform draw (`ECALL t0 = 2` via VCVio) and **0 bits** of tape space, while `RiscvPrefixCertificate` permits up to **1% failure probability** ($\ge 99\%$ success).
- **ADRS15 ([AggarwalEtAl2015_STOC](./bibliography.json)):** Randomized exact SVP via Discrete Gaussian Sampling achieves **$2^{k + o(k)}$ time and space** with failure probability $2^{-\Omega(k)} \ll 1/100$ (boostable to $< 1/100$ by independent repetition!). Under $W \le 2^{140}$, ADRS15 (or Micciancio–Voulgaris ListSieve/GaussSieve, [MicciancioVoulgaris2010_SODA](./bibliography.json)) becomes asymptotically superior to super-exponential $\beta^{\beta/(2e)}$ enumeration once block size $\beta \gtrsim 40$–$50$, opening a high-quality, larger-space Pareto corner for medium-dimension exact SVP and large-$\beta$ BKZ oracles!
