---
id: voronoi-and-sieving-pareto-crossover
title: "High-Memory Voronoi Cell vs. Provable Sieving Crossover Under RV64's 2^64-Byte RAM Wall"
role: concept
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioVoulgaris2013_SICOMP, MicciancioVoulgaris2010_STOC, MicciancioVoulgaris2010_SODA, AggarwalEtAl2015_STOC, AggarwalStephensDavidowitz2018, HanrotStehle2007]
submissions: [00154f15, 65fd9ee6]
relations:
  - { rel: motivates, target: leads/voronoi-and-provable-sieving-high-dim.md }
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
---

# High-Memory Voronoi Cell vs. Provable Sieving Crossover Under RV64's $2^{64}$-Byte RAM Wall

> **Navigation:** [Wiki Home](../README.md) · [Blichfeldt Tightening](blichfeldt-mordell-gamma-tightening.md) · [Lead: Voronoi & Sieving](../leads/voronoi-and-provable-sieving-high-dim.md)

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
| **AKS Sieve** ([MicciancioVoulgaris2010_SODA](../data/bibliography.json)) | $2^{3.397d + o(d)}$ | $2^{1.984d + o(d)}$ vecs | Continuous ball perturbation + Kabatyansky–Levenshtein packing | **$d_{\max} \approx 27$** (RAM-walled) | Yes | No | ~3,500+ LOC |
| **MV10 ListSieve** ([MicciancioVoulgaris2010_SODA](../data/bibliography.json)) | $2^{3.199d + o(d)}$ | $2^{1.325d + o(d)}$ vecs | Continuous perturbation + KL spherical-cap packing | **$d_{\max} \approx 39$** ($W$- & $S$-walled) | Yes | No | ~3,500+ LOC |
| **Birthday-ListSieve** ([PujolStehle2009](../data/bibliography.json)) | $2^{2.465d + o(d)}$ | $2^{1.233d + o(d)}$ vecs | KL packing + center-fixing iid partition + Chebyshev bound | **$d_{\max} \approx 44$** ($S \approx 2^{65.7}$ bits, $W \approx 2^{124.5}$) | Yes | No | ~4,200+ LOC |
| **Discrete-Gaussian Pair-and-Average** ([AggarwalEtAl2015_STOC](../data/bibliography.json), [AggarwalStephensDavidowitz2018](../data/bibliography.json)) | $2^{1.0d + \Theta(\log^2 d)}$ | $2^{1.0d + \Theta(\log^2 d)}$ vecs | **Fatal concrete $o(d)$ wall:** Thm D.1 requires $M \ge 2^d (32\kappa)^\ell$ ($\ell \ge 48$), so $(32\kappa)^\ell > 2^{400} \gg 2^{64}$ at $d \le 60$ | **Infeasible at $d \le 60$** under published proof | Yes | No | ~5,500+ LOC |
| **MV10/13 Voronoi Cell (`Vor(L)` / `Enum2V`)** ([MicciancioVoulgaris2013_SICOMP](../data/bibliography.json)) *(Winner)* | **$\operatorname{poly}(d) \cdot 2^{2.0d}$** | **$O(d \cdot 2^{1.0d})$ bytes** | **Zero exponential slack:** $\|L / 2L\| = 2^d$ is an exact finite-group cardinality ($\le 2^d$ coset reps, $\le 2^{d-1}$ pops) | **$d_{\max} = 54$** ($S \approx 2^{66.8}$ bits, $W \approx 2^{127.5}$) | **No (100% Det.)** | **Yes (Bareiss Int)** | **~750–1,000 LOC** |

**Why provable worst-case enumeration loses above $d \ge 21\text{--}29$:**
1. **Uncapped `LLL(99/100)` Fincke–Pohst (`BlockEnumeration.lean`):** Box bound $\approx 2^{0.1085 d^2 + 1.1 d}$ hits $W = 2^{140}$ at **$d = 29$** ($2^{143.8}$ at $d = 30$).
2. **Minkowski-capped `LLL(99/100)` Fincke–Pohst:** Capping $R^2 = \min(\|b_1\|_2^2,\ \overline{\gamma}_{\text{Blich}}(d)|\det B|^{2/d})$ cuts the quadratic exponent $4\times$ to $\approx 2^{0.0271 d^2 + 1.6 d}$ and extends low-memory enumeration to **$d = 40$** ($W \approx 2^{139.3}$), yet **loses to MV-Voronoi on $W$ for every $d \ge 21$**.
3. **Provable Kannan-HKZ enumeration ([HanrotStehle2007](../data/bibliography.json)):** Unlike heuristic Gaussian-volume estimates, the provable worst-case bound carries $(8e(1+\sqrt{\pi}))^d d^{d/(2e)} \approx 2^{5.914 d} d^{0.184 d}$ before recursive quasi-HKZ overhead, already exceeding $2^{140}$ at **$d = 21$**.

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
