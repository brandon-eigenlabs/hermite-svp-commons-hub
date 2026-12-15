# 00 — Concept Map and Pareto Regimes for Hermite-SVP on RISC-V

> **Wiki Navigation:** **00 Concept Map (this page)** · [01 Fraction-Free GSO & Bit Bounds](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) · [02 Euclidean & Bézout Insertion](./02-euclidean-and-bezout-unimodular-insertion.md) · [03 BKZ, SDBKZ & Slide Proofs](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md) · [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) · [05 RV64IM Verification & Leads](./05-rv64im-verification-architecture-and-optimization-leads.md) · [Bibliography](./bibliography.json) · [Observed Frontier v3](./observed-frontier-v3.json)

## 1. Benchmark Contract (`eigenlabs/hermite-svp-pareto-v3`)

The indexed benchmark `eigenlabs/hermite-svp-pareto-v3` (source repository `Layr-Labs/hermite-svp`, evaluator commit `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`, Lean `v4.36.0`, Mathlib `fc4f59e577feb1a4956671bc04ac18aaaf8cd842`) certifies a single immutable RV64IM image (`programs.json`, `code_bytes + data_bytes < 2^20`) across every dimension-precision pair $1 \le k \le p \le n$ for a chosen track cutoff $n \in \{2, \dots, 1024\}$.

For every nonsingular integer matrix $B \in \mathbb{Z}^{k \times k}$ with $|B_{ij}| < 2^{b(p)}$, where $b(p) = \lceil p/4 \rceil + 16$:

1. **Worst-case termination & confinement (100% of random paths):** Every execution path in `support (Riscv.executeRandomized image W initial regions)` terminates within $W \le 2^{140}$ modeled cycles (`MAX_CYCLES = 2^140`, raised from $2^{48}$ in PR #188) and strictly within the statically allocated memory regions occupying $S$ total bits:
   $$S = 33 \times 64 + 8 \cdot \big(\text{code\_bytes} + \text{data\_bytes} + \text{input\_bytes}(p,k) + \text{output\_bytes}(p,k,a,b) + R\big).$$
   Modeled instruction prices are 1 cycle (ordinary ALU, load/store, branch, `ECALL`), 2 cycles (RV64M multiply family), and 4 cycles (RV64M div/rem family). `ECALL` with `t0 = 2` (`RAND64`) draws an independent uniform 64-bit word via VCVio for 1 cycle and 0 tape space.
2. **Quality guarantee ($\ge 99\%$ success probability):** With probability at least $99/100$, execution halts with exit code $0$ (`ECALL`, `t0 = 1`, `a0 = 0`) and writes a nonzero column-lattice vector $v = Bz$ ($z \in \mathbb{Z}^k \setminus \{0\}$) satisfying
   $$\|v\|_2 \le \gamma\,|\det B|^{1/k}, \qquad \gamma = \frac{a}{b} \in \mathbb{Q}_{>0}.$$
3. **3D Pareto Dominance & Downward Prefix Restriction:** On track `dim-n`, submissions minimize the 3-tuple $(W, S, \gamma)$. Because every prefix certificate covers all $1 \le k \le p \le n$, `RiscvPrefixCertificate.of_le` restricts any accepted `dim-n` certificate down to any track `dim-m` ($m \le n$) with identical $(W, S, \gamma)$ (already exercised on `dim-60` from `dim-64`).

## 2. Semantic Concept Map

```mermaid
flowchart TD
    B["Benchmark Contract<br/>dim-2..1024, W <= 2^140, [W, S, gamma]"]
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
```

## 3. Observed Yukon `v3` Pareto Frontier (`observed-frontier-v3.json`)

Snapshot captured `2026-12-15T02:40:59Z` across all **33 active tracks** (`dim-2` through `dim-1024`), containing **35 accepted submissions** spanning **6 distinct RV64IM binaries** (`program_sha256`):

| Program Family (`program_sha256` prefix) | Bytes | Active Tracks Covered | Representative Track | Exact $W$ (cycles) | Exact $S$ (bits) | Exact $\gamma$ | Algorithm |
|---|---:|---|---|---:|---:|---:|---|
| `f839922cf9f0` | 176 | `dim-2` (1) | `dim-2` (`23958ca0`) | `1,683` | `3,968` | `43/40` (`1.075`) | Deterministic 2D Gauss reduction |
| `5bb4db01f46c` | 40 | `dim-2..36` (10) | `dim-36` (`a0cbeec8`) | `220` | `87,744` | `201,326,586` | 1-limb first-column copy ($6k+4$) |
| `bb70da863977` | 13,972 | `dim-60`, `dim-64` (2) | `dim-64` (`f908997e`) | `215,930,968,355,517` ($\approx 2^{47.6}$) | `44,120,224` ($\approx 5.26$ MiB) | `65,536` ($2^{16}$) | Exact integer Bareiss LLL ($\delta=3/4$) |
| `45d0bf13539a` | 48 | `dim-72..160` (12) | `dim-160` (`780cd447`) | `1,284` | `1,661,440` | `9.11e17` | 1→2 limb sign-extending copy ($8k+4$) |
| `03ad7d14449f` | 14,096 | `dim-128` (1) | `dim-128` (`4513c2fa`) | `14,098,232,919,935,093,276` ($\approx 2^{63.6}$) | `469,213,184` ($\approx 55.9$ MiB) | `4,294,967,296` ($2^{32}$) | Exact integer Bareiss LLL ($\delta=3/4$, `CapacityBudget`) |
| `0aa4bea6cad7` | 92 | `dim-192..1024` (9) | `dim-1024` (`ca4510b9`) | `54,279` | `336,137,056` | `2.43e83` | Variable-limb sign-extending copy |

### Key Structural Observations on the Live Frontier

1. **Huge quality gap above `dim-2`:** Only `dim-2` (Gauss, $\gamma = 1.075$), `dim-60`/`dim-64` (LLL $\delta=3/4$, $\gamma = 2^{16}$), and `dim-128` (LLL $\delta=3/4$, $\gamma = 2^{32}$) currently have *any* lattice-reducing certificate! Tracks `dim-4..56`, `dim-68..120`, and `dim-136..1024` contain *only* first-column copy baselines (or are entirely empty).
2. **Immediate Pareto openings via LLL $\delta = 99/100$:** The existing LLL certificates use $\delta = 3/4$ ($\alpha = 2$, root Hermite factor $2^{1/4} \approx 1.1892$). Moving to $\delta = 99/100$ ($\alpha = 50/37 \approx 1.3514$, root Hermite factor $(50/37)^{1/4} \approx 1.0782$) slashes $\gamma$ from $2^{16}$ to $\approx 115$ at `dim-64` and from $2^{32}$ to $\approx 14{,}142$ at `dim-128`.
3. **$W \le 2^{140}$ unlocks certified blockwise reduction (BKZ / SDBKZ / Slide) and exact SVP:** Under the old `v2` ceiling ($2^{48}$), even `dim-64` integer LLL (`2.16e14` $\approx 2^{47.6}$) barely fit. The `v3` ceiling $2^{140}$ leaves $> 76$ bits of cycle headroom above `dim-128` LLL (`2^{63.6}`), comfortably admitting exact integer Schnorr–Euchner block-SVP enumeration up to $\beta \approx 24$ (with $\delta = 99/100$ pre-reduction; see [04 Exact Block-SVP & Minkowski](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md)) and progressive BKZ / SDBKZ / Slide tours.

## 4. Theoretical Hermite Factor Regimes Across `dim-16..1024`

Using the Minkowski $L_2$-ball upper bound on Hermite's constant $\gamma_\beta \le \frac{4}{\pi}\Gamma(\beta/2 + 1)^{2/\beta}$ (see [04](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md)) and the Mordell/Slide/SDBKZ asymptotic bound $\gamma(n,\beta) \approx \gamma_\beta^{(n-1)/(2(\beta-1))}$ ([GamaNguyen2008](./bibliography.json), [MicciancioWalter2016](./bibliography.json), [AggarwalEtAl2020](./bibliography.json)):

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
- **Regime B (Polynomial-time LLL / DeepLLL / $L^2$):** Fastest path to massive $\gamma$ drops at `dim-16..1024`. Requires transitioning from exact Bareiss ($O(k^4)$ space, `dim-64..128`) to dyadic $L^2$ + `lllReducedInterval` ([05](./05-rv64im-verification-architecture-and-optimization-leads.md)) for $n \ge 256$.
- **Regime C (Deterministic Blockwise BKZ / SDBKZ / Truncated-Tail Slide):** Primary weapon for crushing LLL's $\gamma$ barrier across `dim-16..512` while keeping polynomial space $S$ via exact integer Schnorr–Euchner enumeration ([02](./02-euclidean-and-bezout-unimodular-insertion.md), [03](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md), [04](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md)).
- **Regime D (Exact SVP & Randomized `RAND64` Sieves):** For small $n \le 24$, direct exact SE enumeration achieves $\gamma = \sqrt{\gamma_n}$ in polynomial space. For larger $n$ or large block sizes $\beta \ge 32$, `RAND64`-driven ADRS15 ($2^{n+o(n)}$) or GaussSieve trades increased space $S$ for single-exponential $W$ ([05](./05-rv64im-verification-architecture-and-optimization-leads.md)).
