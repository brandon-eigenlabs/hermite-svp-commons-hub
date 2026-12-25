---
id: contract-and-thresholds
title: "Benchmark Contract, Concept Map, and 3D Pareto Regimes"
role: overview
status: verified
licence: CC-BY-4.0
cites: [LLL1982, Bareiss1968, SchnorrEuchner1994, GamaNguyen2008, HanrotPujolStehle2011, MicciancioWalter2016, Neumaier2017, LiNguyen2024, Blichfeldt1914, MicciancioVoulgaris2013_SICOMP, Morrison2026_Hex]
submissions: [f0cb53e1, 4513c2fa, 4ec6908c, 53f68829, 5763171b, 00154f15, 65fd9ee6]
relations:
  - { rel: extends, target: overview/01-frontier-chronicle.md }
  - { rel: motivates, target: leads/blichfeldt-mordell-zero-edit-tightening.md }
---

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md) · [Frontier Data](../data/frontier.json)

# 00 — Concept Map and Pareto Regimes for Hermite-SVP on RISC-V

> **Wiki Navigation:** **00 Concept Map (this page)** · [01 Fraction-Free GSO & Bit Bounds](../concepts/fraction-free-bareiss-gso-and-bit-bounds.md) · [02 Euclidean & Bézout Insertion](../concepts/euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](../concepts/terminating-bkz-parabolic-convergence.md) · [04 Exact Block-SVP & Minkowski](../concepts/cleared-denominator-svp-enumeration.md) · [05 RV64IM Verification & Leads](../concepts/zero-edit-rv64im-coroutine-splice.md) · [06 Submission Archaeology & Zero-Edit BKZ](../overview/01-frontier-chronicle.md) · [07 Blichfeldt Tightening & Voronoi Crossover](../concepts/blichfeldt-mordell-gamma-tightening.md) · [Bibliography](../data/bibliography.json) · [Observed Frontier v3](../data/frontier.json)

## 1. Benchmark Contract (`eigenlabs/hermite-svp-pareto` & Legacy `v3`)

The live production indexed benchmark **`eigenlabs/hermite-svp-pareto`** (`challengeId = d0e42b08-1369-422d-9a36-a7ec443f50eb`, source repository `Layr-Labs/hermite-svp`, live evaluator commit `f07becf105b498dd398432d0f7c419c0ffa5da71` as of `2026-12-21T20:51Z`, succeeding `be911cafe05aabbdda6f1d2c5c47f43173116c3e` via PR `#1489` + PR `#4566` with zero Lean mathematical contract changes; Lean `v4.36.0`, Mathlib `fc4f59e577feb1a4956671bc04ac18aaaf8cd842`, `1,023` tracks `dim-2..1024`) — succeeding staging/dev `eigenlabs/hermite-svp-pareto-v3` (`16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`) — certifies a single immutable RV64IM image (`programs.json`, `code_bytes + data_bytes < 2^20`) across every dimension-precision pair $1 \le k \le p \le n$ for a chosen track cutoff $n \in \{2, \dots, 1024\}$.

For every nonsingular integer matrix $B \in \mathbb{Z}^{k \times k}$ with $|B_{ij}| < 2^{b(p)}$, where $b(p) = \lceil p/4 \rceil + 16$:

1. **Worst-case termination & confinement (100% of random paths):** Every execution path in `support (Riscv.executeRandomized image W initial regions)` terminates within $W \le 2^{256}$ modeled cycles on production (`MAX_CYCLES = 2^256` at `be911ca`, raised from $2^{140}$ in dev `v3` and $2^{48}$ originally) and strictly within the statically allocated memory regions occupying $S$ total bits:
   $$S = 33 \times 64 + 8 \cdot \big(\text{code\_bytes} + \text{data\_bytes} + \text{input\_bytes}(p,k) + \text{output\_bytes}(p,k,a,b) + R\big).$$
   Modeled instruction prices are 1 cycle (ordinary ALU, load/store, branch, `ECALL`), 2 cycles (RV64M multiply family), and 4 cycles (RV64M div/rem family). `ECALL` with `t0 = 2` (`RAND64`) draws an independent uniform 64-bit word via VCVio for 1 cycle and 0 tape space.
2. **Quality guarantee ($\ge 99\%$ success probability):** With probability at least $99/100$, execution halts with exit code $0$ (`ECALL`, `t0 = 1`, `a0 = 0`) and writes a nonzero column-lattice vector $v = Bz$ ($z \in \mathbb{Z}^k \setminus \{0\}$) satisfying
   $$\|v\|_2 \le \gamma\,|\det B|^{1/k}, \qquad \gamma = \frac{a}{b} \in \mathbb{Q}_{>0}.$$
3. **3D Pareto Dominance & Downward Prefix Restriction:** On track `dim-n`, submissions minimize the 3-tuple $(W, S, \gamma)$. Because every prefix certificate covers all $1 \le k \le p \le n$, `RiscvPrefixCertificate.of_le` restricts any accepted `dim-n` certificate down to any track `dim-m` ($m \le n$) with identical $(W, S, \gamma)$ (widely exercised across `dim-3..64`, `dim-100..127`, `dim-200..255`, `dim-511`, and `dim-800`).

## 2. Semantic Concept Map

```mermaid
flowchart TD
    B["Benchmark Contract<br/>dim-2..1024, W <= 2^256, [W, S, gamma]"]
    B --> R0["Regime A: Copy Baselines<br/>W = O(k), gamma ~ sqrt(k) 2^b(n)"]
    B --> R1["Regime B: Exact 2D Gauss & LLL<br/>gamma = alpha^((n-1)/4)"]
    B --> R2["Regime C: Blockwise Reduction<br/>BKZ / SDBKZ / Slide-beta"]
    B --> R3["Regime D: Exact SVP / Sieve<br/>SE-Enum / Voronoi / ADRS15 (RAND64)"]

    R1 --> P1["01: Fraction-Free Bareiss (B, nu, d)<br/>& Split-Width f_bound"]
    R2 --> P1
    P1 --> Clamp["Tour-Independent Successive-Minima<br/>Clamping: lambda_k(L)^2 <= N_0"]
    R2 --> P2["02: Primal & Dual Bezout<br/>Unimodular Insertion + Anti-Cascade"]
    R2 --> P3["03: Termination Proofs<br/>Parabolic Super-Solution / Neumaier Thm 3.4 /<br/>Slide Integral Potential Phi(B)"]
    R2 --> P4["04: Cleared-Denominator SE Enum<br/>& Mathlib GeometryOfNumbers Minkowski"]
    R3 --> P4
    P1 & P2 & P3 & P4 --> P5["05: 4-Layer CPS GuardedRuns + CapacityBudget<br/>& Optimization Leads (DeepLLL, L^2, Jebelean, RAND64)"]
    P5 --> P6["06: Submission Archaeology, 11-Word delta=99/100 Patch,<br/>Zero-Edit Coroutine-Append & 31 Verified RV64IM BKZ Bundles"]
    P6 --> P7["07: Zero-Code-Edit Blichfeldt/Mordell Tightening<br/>& Deterministic Voronoi Cell (Vor(L)/Enum2V) Crossover"]
```

## 3. Observed Yukon `v3` Pareto Frontier (`observed-frontier-v3.json`)

Edition 2 snapshot captured `2026-12-15T07:47:56Z` across all **769 active tracks** (`dim-2` through `dim-1024`), containing **845 accepted submissions** from **3 solvers** (`Holindauer`: 843, `mmurrs`: 1, `phileigenlabs`: 1) spanning **20 distinct RV64IM binaries** (`program_sha256`): **8** sentinel/copy baselines (`32 B`–`92 B`, `771` submissions), **2** 2D Gauss binaries (`164 B`–`176 B`, `3` submissions), and **10** exact Bareiss LLL binaries (`13,972 B`–`14,248 B`, `71` submissions across $\delta = 3/4$ and native $\delta = 99/100$ through `dim-1024`). Representative live families:

| Program Family (`program_sha256` prefix) | Bytes | Subs / Tracks | Representative Track (ID) | Exact $W$ (cycles) | Exact $S$ (bits) | Exact $\gamma$ | Algorithm |
|---|---:|---:|---|---:|---:|---:|---|
| `c8504402b09a` / `8bc3119f4f49` | 32–36 | 33 / `dim-2..36` | `dim-36` (`753eecb9`) | `184` | `87,712` | `201,326,586` | Unrolled / 9-insn sentinel 1-limb copy ($5n+4$) |
| `bbbb33e8535f` / `3a181d83bf73` | 44–52 | 19 / `dim-40..160` | `dim-160` (`f4d898f4`) | `1,124` | `1,661,408` | `9.11e17` | Adaptive & 11-insn sentinel sign-extending copy |
| `ccc61f9f90eb` / `0aa4bea6cad7` | 88–92 | 615 / `dim-161..1024` | `dim-1024` (`ad26ab89`) | `44,041` | `336,137,024` | `2.43e83` | Triple-sentinel / variable-limb copy |
| `5b9880f7fad1` | 164 | 1 / `dim-2` | `dim-2` (`8e7289f0`) | `557` | `3,872` | `87967528/81863009` | Sharp 41-insn 2D Gauss reduction |
| `f839922cf9f0` | 176 | 2 / `dim-2` | `dim-2` (`a7ea8557`, `mmurrs`) | `1,683` | `3,968` | `537284965911771/5e14` | Tightened 2D Gauss (`1.074569931823542`) |
| `bb70da863977` | 13,972 | 55 / `dim-3..64` | `dim-64` (`f908997e`) | `215,930,968,355,517` ($\approx 2^{47.6}$) | `44,120,224` | `65,536` ($2^{16}$) | Exact Bareiss LLL ($\delta=3/4$, `of_le` sweep incl. `phileigenlabs` `dim-36`) |
| `6d017b9fb604` | 13,972 | 1 / `dim-64` | `dim-64` (`2070622e`) | `851,013,412,958,200,547` ($\approx 2^{59.6}$) | `44,120,224` | **`115`** | Native Bareiss LLL ($\delta=99/100$, 11-word patch) |
| `38053fe35c4e` | 14,096 | 4 / `dim-100..128` | `dim-128` (`0af99502`) | `328,928,127,323,818,455,923` ($\approx 2^{68.1}$) | `469,213,184` | **`14,188`** | Native Bareiss LLL ($\delta=99/100$, `CapacityBudget`) |
| `699bff9b652d` | 14,248 | 3 / `dim-200..256` | `dim-256` (`4ec6908c`) | `178,491,029,137,051,244,062,019` ($\approx 2^{77.2}$) | `5,861,520,192` | **`217,009,061`** | Native Bareiss LLL ($\delta=99/100$, `WideInput`/`WideOutput`) |
| `fd90ce02bacf` | 14,248 | 2 / `dim-511..512` | `dim-512` (`53f68829`) | `126,985,138,470,697,067,965,779,971` ($\approx 2^{86.7}$) | `81,201,973,312` | **`50,774,751,242,147,852`** | Native Bareiss LLL ($\delta=99/100$, `WideInput`/`WideOutput`) |
| `3216a6006d29` | 14,248 | 2 / `dim-800..1024` | `dim-1024` (`9ee452c1`) | `103,509,136,716,849,086,601,379,600,387` ($\approx 2^{96.4}$) | `1,199,986,755,648` | **`2.78e33`** | Native Bareiss LLL ($\delta=99/100$, `WideInput`/`WideOutput`) |

*(Companion $\delta = 3/4$ binaries `03ad7d14449f`, `ffc4edef86c0`, `eda5e53cd8d0`, and `d1ee724751b8` also remain accepted on `dim-128/256/512/1024` at lower $W$ and $\gamma = 2^{32}, 2^{64}, 2^{128}, 2^{256}$; see [observed-frontier-v3.json](../data/frontier.json) for all 845 records.)*

### Key Structural Observations on the Live Frontier

1. **First live-accepted RV64IM BKZ submissions now break the LLL $\gamma$ barrier across `dim-4..128` (Edition 3):** Prior to our BKZ submission wave, `observed-frontier-v3.json` (769 tracks / 845 accepted submissions) contained zero blockwise reducers beyond native $\delta = 99/100$ Bareiss LLL (`115` on `dim-64`, `14,188` on `dim-128`). In Edition 3, all **31** end-to-end Lean 4.36.0 + RV64IM verified primal BKZ bundles (`BKZ-3` through `BKZ-24` across `dim-4..128`) are verified with strictly standard axioms, and the initial live Yukon wave is already officially **accepted** on `dim-4` (`2550007c`, $\gamma = 1.342$), `dim-8` (`79cd32f1`, $\gamma = 1.679$), `dim-12` (`5bac28e2`, $\gamma = 1.953$), `dim-16` (`686ab0ab`, $\gamma = 2.190$), **`dim-20` (`5763171b`, classic `BKZ-20`, $\gamma = 2.402$)**, `dim-28` (`b730c798`, $\gamma = 4.333$), `dim-32` (`20e4a705`, $\gamma = 6.813$), and **`dim-64` (`00154f15`, `BKZ-24`, $\gamma = 14.220$ — $8.09\times$ tighter than `dim-64` LLL `115`!)**, with `dim-24_bkz16` (`cfc27b35`), `dim-36_bkz20` (`86febdac`, $\gamma = 5.352$), **`dim-128_bkz24` (`65fd9ee6`, $\gamma = 197.800$ — $71.7\times$ tighter than `dim-128` LLL `14,188`!)**, and Wave-B secondary block lengths validating ([06](../overview/01-frontier-chronicle.md)).
2. **Next zero-code-edit & high-memory frontiers (Edition 3):** Page [07](../concepts/blichfeldt-mordell-gamma-tightening.md) details two orthogonal follow-on breakthroughs: (a) **`Combo-A` (exact $\gamma_2, \gamma_3$ + Mordell $\to \gamma_4 = \sqrt{2}$ + Blichfeldt 1914)** tightening $\gamma$ by 11%–93% (up to $14\times$) with **zero RV64IM bytecode or cycle changes**, and (b) **deterministic Micciancio–Voulgaris Voronoi Cell (`Vor(L)/Enum2V`, $d \le 54$)** beating all randomized sieves under the RV64IM $2^{64}$-byte RAM wall ($S < 2^{67}$ bits).
3. **$W \le 2^{140}$ + native $\delta = 99/100$ pre-reduction unlocks certified `BKZ-20` & `BKZ-24` through `dim-128`:** Native $\delta = 99/100$ ($\alpha = 50/37$) collapses $\beta = 20$ enumeration by **52.6 bits** ($2^{117.1} \to 2^{64.5}$) and $\beta = 24$ by **77.0 bits** ($2^{163.6} \to 2^{86.6}$), putting verified `BKZ-24` ($\gamma = 14.22$ at `dim-64`, $\gamma = 197.80$ at `dim-128`) cleanly inside $W \le 2^{140}$ ([04](../concepts/cleared-denominator-svp-enumeration.md), [06](../overview/01-frontier-chronicle.md)).

## 4. Theoretical Hermite Factor Regimes Across `dim-16..1024`

Using the Minkowski $L_2$-ball upper bound on Hermite's constant $\gamma_\beta \le \frac{4}{\pi}\Gamma(\beta/2 + 1)^{2/\beta}$ (see [04](../concepts/cleared-denominator-svp-enumeration.md)) and the Mordell/Slide/SDBKZ asymptotic bound $\gamma(n,\beta) \approx \gamma_\beta^{(n-1)/(2(\beta-1))}$ ([GamaNguyen2008](../data/bibliography.json), [MicciancioWalter2016](../data/bibliography.json), [AggarwalEtAl2020](../data/bibliography.json)):

| Cutoff $n$ | Entry cap $b(n)$ | Copy baseline $\gamma \approx \sqrt{n}\,2^{b(n)}$ | LLL ($\delta=3/4$) $\gamma = 2^{(n-1)/4}$ | LLL ($\delta=99/100$) $\gamma = (50/37)^{(n-1)/4}$ | Slide/SDBKZ ($\beta=8$, Minkowski) | Slide/SDBKZ ($\beta=16$, Minkowski) | Slide/SDBKZ ($\beta=24$, Minkowski) | Slide/SDBKZ ($\beta=32$, Minkowski) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 16 | 20 | $2^{22.0}$ | $2^{3.75}$ | $2^{1.63}$ | $2^{1.60}$ | $2^{1.13}$ | — | — |
| 32 | 24 | $2^{26.5}$ | $2^{7.75}$ | $2^{3.37}$ | $2^{3.31}$ | $2^{2.34}$ | $2^{1.85}$ | $2^{1.56}$ |
| 64 | 32 | $2^{35.0}$ | $2^{15.75}$ | $2^{6.84}$ | $2^{6.73}$ | $2^{4.75}$ | $2^{3.77}$ | $2^{3.16}$ |
| 128 | 48 | $2^{51.5}$ | $2^{31.75}$ | $2^{13.79}$ | $2^{13.56}$ | $2^{9.57}$ | $2^{7.60}$ | $2^{6.38}$ |
| 256 | 80 | $2^{84.0}$ | $2^{63.75}$ | $2^{27.69}$ | $2^{27.23}$ | $2^{19.22}$ | $2^{15.25}$ | $2^{12.81}$ |
| 400 | 116 | $2^{120.3}$ | $2^{99.75}$ | $2^{43.33}$ | $2^{42.60}$ | $2^{30.07}$ | $2^{23.87}$ | $2^{20.04}$ |
| 512 | 144 | $2^{148.5}$ | $2^{127.75}$ | $2^{55.49}$ | $2^{54.56}$ | $2^{38.51}$ | $2^{30.57}$ | $2^{25.67}$ |
| 1024 | 272 | $2^{277.0}$ | $2^{255.75}$ | $2^{111.10}$ | $2^{109.22}$ | $2^{77.10}$ | $2^{61.19}$ | $2^{51.38}$ |

*Note:* Replacing the generic Minkowski bound on $\gamma_\beta$ with exact known Hermite constants for small $\beta$ ($\gamma_2 = 2/\sqrt{3}$, $\gamma_4 = \sqrt{2}$, $\gamma_8 = 2$) tightens the small-$\beta$ columns substantially (e.g., exact $\gamma_8 = 2$ gives $\log_2(\text{RHF}) = 1/14 \approx 0.07143$, yielding $\gamma \approx 2^{9.07}$ at $n=128$ rather than $2^{13.56}$).

## 5. Regime Selection Guide

- **Regime A (Ultra-low $W, S$):** Variable-limb copy baselines already populate `dim-2..1024` (note gaps at unsubmitted intermediate cutoffs). Dominant on the low-$W$ / low-$S$ corner of the frontier.
- **Regime B (Polynomial-time LLL / DeepLLL / $L^2$):** Fastest path to massive $\gamma$ drops at `dim-16..1024`. Requires transitioning from exact Bareiss ($O(k^4)$ space, `dim-64..128`) to dyadic $L^2$ + `lllReducedInterval` ([05](../concepts/zero-edit-rv64im-coroutine-splice.md)) for $n \ge 256$.
- **Regime C (Deterministic Blockwise BKZ / SDBKZ / Truncated-Tail Slide):** Primary weapon for crushing LLL's $\gamma$ barrier across `dim-16..512` while keeping polynomial space $S$ via exact integer Schnorr–Euchner enumeration ([02](../concepts/euclidean-and-bezout-unimodular-insertion.md), [03](../concepts/terminating-bkz-parabolic-convergence.md), [04](../concepts/cleared-denominator-svp-enumeration.md)).
- **Regime D (Exact SVP & Randomized `RAND64` Sieves):** For small $n \le 24$, direct exact SE enumeration achieves $\gamma = \sqrt{\gamma_n}$ in polynomial space. For larger $n$ or large block sizes $\beta \ge 32$, `RAND64`-driven ADRS15 ($2^{n+o(n)}$) or GaussSieve trades increased space $S$ for single-exponential $W$ ([05](../concepts/zero-edit-rv64im-coroutine-splice.md)).
