---
id: frontier-chronicle
title: "Frontier Chronicle: Copy-Column Baselines, Exact Integer LLL, and the 31-Bundle RV64IM Primal BKZ Suite"
role: overview
status: verified
licence: CC-BY-4.0
cites: [LLL1982, Bareiss1968, deWeger1987, SchnorrEuchner1994, HanrotPujolStehle2011, Neumaier2017, LiNguyen2024, Blichfeldt1914, Morrison2026_Hex]
submissions: [f0cb53e1, 4513c2fa, 4ec6908c, 53f68829, 2550007c, 5763171b, 86febdac, 00154f15, 65fd9ee6]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
  - { rel: implements, target: concepts/zero-edit-rv64im-coroutine-splice.md }
  - { rel: implements, target: concepts/blichfeldt-density-gamma-tightening.md }
---

# Frontier Chronicle — Three Algorithmic Eras on `eigenlabs/hermite-svp-pareto-v3`

> **Navigation:** [Wiki Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Frontier Data](../data/frontier.json) · [Lineage DAG](../data/submissions.json)

Between `2026-12-14` and `2026-12-15`, the live `eigenlabs/hermite-svp-pareto-v3` frontier progressed through **three distinct algorithmic eras**:

1. **Era 1 — Minimal-`(W, S)` Copy-Column & 2D Gauss Anchors:** Sentinel-loop 8–22 instruction first-column copies (`32 B`–`92 B`, e.g., [`f0cb53e1`](../submissions/f0cb53e1.md)) establishing the fast low-memory corner across 769 tracks (`dim-2..1024`), plus exact 2D Gauss–Lagrange reduction (`23958ca0`, $\gamma = 43/40 = 1.075$ on `dim-2`).
2. **Era 2 — Fraction-Free Bareiss/de Weger Exact Integer LLL (`dim-128` / `256` / `512`):** Multi-limb `Digit32*` / `CellLayout64` / CPS `GuardedRuns` verified LLL engines over vendored `Hex*`, culminating in [`4513c2fa`](../submissions/4513c2fa.md) (`dim-128`, $\delta = 3/4$), the 11-word zero-PC-shift $\delta = 99/100$ patch (`0af99502`, $\gamma = 14,188$ on `dim-128`), and wide-cell `WideInput`/`WideOutput` tiers [`4ec6908c`](../submissions/4ec6908c.md) (`dim-256-99`) and [`53f68829`](../submissions/53f68829.md) (`dim-512-99`).
3. **Era 3 — Zero-Edit Coroutine-Splice Deterministic Primal BKZ (`dim-4..128`, $\beta \in \{3..24\}$) & Wave-3 Blichfeldt Tightening (`dim-4..224`):** Appending a formally verified cleared-denominator Schnorr–Euchner enumeration + bottom-up Euclidean unimodular insertion coroutine onto all three untouched base LLL tiers via a single-instruction splice (`pcAt 2989 -> pcAt 3524/3562`), followed by `Submission/BkzMath/Blichfeldt.lean` (`2,154` lines), yielding **44/44 officially `accepted`** RV64IM Primal BKZ submissions across **15 tracks (`dim-4..224`)** (26 Wave-1/2 + 15 Wave-3 Blichfeldt + 3 Wave-2 multi-$\beta$ Pareto interior points, **29** on the live 3D Pareto frontier, **#1 tightest certified $\gamma$ on all 15/15 tracks**, `0` proof rejections).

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


---

## 3. Era 3 — Complete 31-Bundle Wave-1/2 RV64IM Primal BKZ Portfolio (`dim-4..128`)

Every row below passed local Lean `4.36.0` kernel verification (`[Classical.choice, Quot.sound, propext]` only), `verify.py check-submission`, `generate_artifact.py`, concrete RV64IM `D4_skew` execution (`exit=success`, zero space violations), and zero edits to all base LLL Lean files. Standings reflect the `2026-12-16T23:16:00Z` post-unpause snapshot (**29/31** Wave-1/2 bundles officially **`accepted`** live on `eigenlabs/hermite-svp-pareto-v3`; only `dim-20_bkz8` and `dim-20_bkz4` were intentionally held back after Pareto-dominance analysis showed `28187aab` dominates them at $\gamma \approx 4.18$).

| Track | Bundle | Base Tier | $\beta$ | $T$ | Exact `W` (cycles) | Exact `S` (bits) | Exact $\gamma$ | `programs.json` SHA-256 | Yukon Status |
|---|---|---|---:|---:|---:|---:|---:|---|---|
| `dim-4` | `dim-4_bkz4` | `dim-128` | `4` | `1` | `56392931679990097728` | `469,968,448` | `671/500` (`1.342`) | `6ffed0555a62` | **`accepted`** (`2550007c`) |
| `dim-4` | `dim-4_bkz3` | `dim-128` | `3` | `10` | `437045220518329356606` | `469,813,184` | `351/250` (`1.404`) | `a930dddccc66` | **`accepted`** (`1e79a683`) |
| `dim-8` | `dim-8_bkz8` | `dim-128` | `8` | `1` | `112785970550026440668` | `470,753,344` | `1679/1000` (`1.679`) | `4b4c8df428d4` | **`accepted`** (`79cd32f1`) |
| `dim-8` | `dim-8_bkz4` | `dim-128` | `4` | `32` | `3172102407037965178624` | `469,968,448` | `2019/1000` (`2.019`) | `489eeacfffd8` | **`accepted`** (`c5685d06`) |
| `dim-12` | `dim-12_bkz12` | `dim-128` | `12` | `1` | `4261051269352479046460` | `471,800,384` | `1953/1000` (`1.953`) | `a1cbd1706682` | **`accepted`** (`5bac28e2`) |
| `dim-12` | `dim-12_bkz6` | `dim-128` | `6` | `56` | `8698609750552894938352` | `470,328,128` | `322/125` (`2.576`) | `312c3ec95642` | **`accepted`** (`e10ed2ee`) |
| `dim-16` | `dim-16_bkz16` | `dim-256-99` | `16` | `1` | `2863457567365459063617642` | `5,859,484,480` | `219/100` (`2.190`) | `3292abd775a9` | **`accepted`** (`686ab0ab`) |
| `dim-16` | `dim-16_bkz8` | `dim-128` | `8` | `81` | `17143512339017670924396` | `470,792,768` | `391/125` (`3.128`) | `ccd4340dc489` | **`accepted`** (`84e52104`) |
| `dim-20` | `dim-20_bkz20` | `dim-256-99` | `20` | `1` | `79228162514264337593543950336` | `5,863,300,000` | `1201/500` (`2.402`) | `49d530d5bfee` | **`accepted`** (`5763171b`) |
| `dim-20` | `dim-20_bkz16` | `dim-256-99` | `16` | `108` | `368019731670200170941143197` | `5,860,249,280` | `2907/1000` (`2.907`) | `1741b99f0196` | **`accepted`** (`6a6f808f`) |
| `dim-20` | `dim-20_bkz12` | `dim-256-99` | `12` | `108` | `366442101518860065382325029` | `5,857,743,296` | `3329/1000` (`3.329`) | `6d4f1e549368` | **`accepted`** (`af16f61b`) |
| `dim-20` | `dim-20_bkz8` | `dim-128` | `8` | `108` | `28943826773969126292384` | `470,920,896` | `4187/1000` (`4.187`) | `030772638b27` | skipped (dominated by `28187aab`) |
| `dim-20` | `dim-20_bkz4` | `dim-128` | `4` | `195` | `52248051205501043281056` | `470,018,496` | `6523/1000` (`6.523`) | `27f34d9fff01` | skipped (dominated by `28187aab`) |
| `dim-24` | `dim-24_bkz16` | `dim-256-99` | `16` | `135` | `557763047741684719961859052` | `5,861,016,128` | `709/200` (`3.545`) | `3add9e9f9a14` | **`accepted`** (`cfc27b35`) |
| `dim-24` | `dim-24_bkz8` | `dim-256-99` | `8` | `135` | `554393136504396678511583332` | `5,855,951,424` | `702/125` (`5.616`) | `42b46555900a` | **`accepted`** (`a9c7f41d`) |
| `dim-28` | `dim-28_bkz16` | `dim-256-99` | `16` | `164` | `796984772052862251873138101` | `5,861,785,024` | `4333/1000` (`4.333`) | `e2fff7cde008` | **`accepted`** (`b730c798`) |
| `dim-28` | `dim-28_bkz8` | `dim-256-99` | `8` | `170` | `819452314777550101523899487` | `5,856,171,968` | `1507/200` (`7.535`) | `af12548652be` | **`accepted`** (`f94c324e`) |
| `dim-32` | `dim-32_bkz12` | `dim-256-99` | `12` | `192` | `1062557229111222377348048905` | `5,859,098,432` | `6813/1000` (`6.813`) | `2b9d88bbab53` | **`accepted`** (`20e4a705`) |
| `dim-32` | `dim-32_bkz8` | `dim-256-99` | `8` | `230` | `1272819528795066274508581887` | `5,856,394,560` | `253/25` (`10.120`) | `748c57b13f6f` | **`accepted`** (`a2713748`) |
| `dim-32` | `dim-32_bkz4` | `dim-256-99` | `4` | `538` | `2977051874976924958025008683` | `5,854,444,352` | `2113/100` (`21.130`) | `6c5d256e7fd7` | **`accepted`** (`79b4eb54`) |
| `dim-36` | `dim-36_bkz20` | `dim-256-99` | `20` | `194` | `12636285833439405351592671182767` | `5,867,943,360` | `669/125` (`5.352`) | `aaf19abf011c` | **`accepted`** (`86febdac`) |
| `dim-36` | `dim-36_bkz8` | `dim-256-99` | `8` | `299` | `1868087110982910796603001842` | `5,856,619,200` | `1359/100` (`13.590`) | `fc1cdd5a47ee` | **`accepted`** (`866f97cd`) |
| `dim-36` | `dim-36_bkz4` | `dim-256-99` | `4` | `690` | `4310736844689010367327239807` | `5,854,523,840` | `3127/100` (`31.270`) | `2ea885592ed4` | **`accepted`** (`a15a7c7e`) |
| `dim-64` | `dim-64_bkz24` | `dim-256-99` | `24` | `573` | `1680170924407485386061515006063139002854` | `5,885,112,640` | `711/50` (`14.220`) | `18e332af549e` | **`accepted`** (`00154f15`) |
| `dim-64` | `dim-64_bkz20` | `dim-256-99` | `20` | `387` | `139186764219719338077542251092616` | `5,876,234,048` | `1901/100` (`19.010`) | `33dabc3d1110` | **`accepted`** (`cdacf72d`) |
| `dim-64` | `dim-64_bkz16` | `dim-256-99` | `16` | `628` | `7348500318273567924220472733` | `5,868,797,248` | `686/25` (`27.440`) | `0b0aa5f194be` | **`accepted`** (`5e6762e2`) |
| `dim-64` | `dim-64_bkz8` | `dim-256-99` | `8` | `905` | `10176844517854514945967644282` | `5,858,249,024` | `215/2` (`107.500`) | `0241b2f34582` | **`accepted`** (`99004d4e`) |
| `dim-128` | `dim-128_bkz24` | `dim-512-99` | `24` | `1760` | `126493607631616907893906244544737788239211` | `81,258,260,608` | `989/5` (`197.800`) | `d6334f12b721` | **`accepted`** (`65fd9ee6`) |
| `dim-128` | `dim-128_bkz20` | `dim-512-99` | `20` | `1485` | `13112345726641924555170020219644656` | `81,228,354,176` | `358/1` (`358.000`) | `c10518554249` | **`accepted`** (`1aff4c4b`) |
| `dim-128` | `dim-128_bkz16` | `dim-512-99` | `16` | `2672` | `43121638802726313713641153109435` | `81,203,379,328` | `769/1` (`769.000`) | `fc432adb9c18` | **`accepted`** (`ef7ff3c3`) |
| `dim-128` | `dim-128_bkz8` | `dim-512-99` | `8` | `4023` | `64879500917788203940473507254634` | `81,168,224,384` | `12227/1` (`12227.000`) | `7c35901cca29` | **`accepted`** (`e64b0833`) |

---

## 4. Wave-3 — Machine-Checked Blichfeldt (1914) Tightening & High-Dimension Extension (`dim-4..224`, 15/15 Officially `accepted`)

After `eigenlabs/hermite-svp-pareto-v3` reopened at `2026-12-16T21:45:54Z` (at pinned `16065ff4...`, `W <= 2^140`), all **15/15** Wave-3 Blichfeldt bundles (`Submission/BkzMath/Blichfeldt.lean`, `2,154` lines, strictly `[Classical.choice, Quot.sound, propext]`) plus **3/3** multi-$\beta$ Pareto interior bundles (`99004d4e`, `ef7ff3c3`, `e64b0833`) were uploaded and officially **`accepted`** by Yukon Comparator `4.36.0` (see [Blichfeldt Density Tightening](../concepts/blichfeldt-density-gamma-tightening.md)):
- **11/11 zero-code-edit flagship promotions (`dim-4..128`, all `accepted`):** Byte-identical `programs.json` (`11/11` SHA-256 parity) and identical `(W, S)` with strictly tighter $\gamma$ — reaching **`1.915`** on `dim-20` BKZ-20 (`ed26d0b6`), **`7.272`** on `dim-64` BKZ-24 (`70ebf641`, **1.96×** tighter), and **`52.28`** on `dim-128` BKZ-24 (`b8039d7b`, **3.78×** tighter than `197.8` and **271.4×** tighter than `dim-128` LLL `14,188`).
- **4/4 new high-dimension tracks (`dim-160..224`, Tier-3 `dim-512-99`, all `accepted`):** `dim-160` BKZ-24 (`86190c18`, $\gamma = 1413/10 = 141.3$), `dim-192` BKZ-24 (`6495f64b`, $\gamma = 381$), `dim-208` BKZ-24 (`d6e781d3`, $\gamma = 630`), and `dim-224` BKZ-20 (`e5c5f642`, $\gamma = 2065$).

---

## 5. Production Launch & Migration (`eigenlabs/hermite-svp-pareto`, `be911ca`, `MAX_CYCLES = 2^256`)

On `2026-12-18`, the challenge launched on Yukon production as **`eigenlabs/hermite-svp-pareto`** (`challengeId = d0e42b08-1369-422d-9a36-a7ec443f50eb`, `sourceRef = be911cafe05aabbdda6f1d2c5c47f43173116c3e`, `MAX_CYCLES = 2^256`, `1,022` tracks; live snapshot `2026-12-18T21:42:00Z`: `1,235` total submissions across `10` active solvers). All `26` Wave-1/2 Minkowski BKZ bundles were replayed onto production by `Holindauer` as baselines crediting `hashsmasher420`, and all **18/18** remaining bundles (**15** Wave-3 Blichfeldt flagships `dim-4..224` + **3** Wave-2 interior Pareto points) were migrated verbatim and officially **`accepted`** under `hashsmasher420` (`0` proof rejections, **18/18** active non-dominated 3D Pareto points, and **15/15** #1 tightest certified $\gamma$ track champions):

| Track | Bundle | Prod UUID (prefix) | Dev v3 UUID (prefix) | Prod Eval Commit | $\beta$ | $T$ | Exact $\gamma$ | `programs.json` SHA-256 | Prod Standing |
|---|---|---|---|---|---:|---:|---:|---|---|
| `dim-4` | `dim-4_bkz4_blich` | `4c3fc8c0` | `d08f717b` | `e907a1ed60` | `4` | `1` | `1249/1000` (`1.249`) | `6ffed0555a62` | **#1 $\gamma$ + Pareto** |
| `dim-8` | `dim-8_bkz8_blich` | `55ce4c4a` | `f80c9681` | `a467f10b56` | `8` | `1` | `363/250` (`1.452`) | `4b4c8df428d4` | **#1 $\gamma$ + Pareto** |
| `dim-12` | `dim-12_bkz12_blich` | `1edbb75b` | `4beb7f6b` | `c8e2edfd15` | `12` | `1` | `203/125` (`1.624`) | `a1cbd1706682` | **#1 $\gamma$ + Pareto** |
| `dim-16` | `dim-16_bkz16_blich` | `82053e43` | `13d82efb` | `95f2eb7255` | `16` | `1` | `222/125` (`1.776`) | `3292abd775a9` | **#1 $\gamma$ + Pareto** |
| `dim-20` | `dim-20_bkz20_blich` | `6912c053` | `ed26d0b6` | `195237ebdb` | `20` | `1` | `383/200` (`1.915`) | `49d530d5bfee` | **#1 $\gamma$ + Pareto** |
| `dim-24` | `dim-24_bkz16_blich` | `b985a72b` | `ecd80a75` | `bd7ed7c006` | `16` | `135` | `2513/1000` (`2.513`) | `3add9e9f9a14` | **#1 $\gamma$ + Pareto** |
| `dim-28` | `dim-28_bkz16_blich` | `8ca307a8` | `30ca0940` | `d9534fa8d4` | `16` | `164` | `1457/500` (`2.914`) | `e2fff7cde008` | **#1 $\gamma$ + Pareto** |
| `dim-32` | `dim-32_bkz12_blich` | `22fc1476` | `dd34b5ed` | `f426bf2951` | `12` | `192` | `2001/500` (`4.002`) | `2b9d88bbab53` | **#1 $\gamma$ + Pareto** |
| `dim-36` | `dim-36_bkz20_blich` | `9bedffc1` | `f97ac012` | `2b01becbcb` | `20` | `194` | `3463/1000` (`3.463`) | `aaf19abf011c` | **#1 $\gamma$ + Pareto** |
| `dim-64` | `dim-64_bkz24_blich` | `73c46a61` | `70ebf641` | `a5ae16ae1c` | `24` | `573` | `909/125` (`7.272`) | `18e332af549e` | **#1 $\gamma$ + Pareto** |
| `dim-64` | `dim-64_bkz8` | `4ab40248` | `99004d4e` | `49be606dd0` | `8` | `905` | `215/2` (`107.500`) | `0241b2f34582` | **Pareto interior** |
| `dim-128` | `dim-128_bkz24_blich` | `4b1b6c5d` | `b8039d7b` | `6eaeebe2fc` | `24` | `1760` | `1307/25` (`52.280`) | `d6334f12b721` | **#1 $\gamma$ + Pareto** |
| `dim-128` | `dim-128_bkz16` | `72e5d03b` | `ef7ff3c3` | `9ddf1b9565` | `16` | `2672` | `769/1` (`769.000`) | `fc432adb9c18` | **Pareto interior** |
| `dim-128` | `dim-128_bkz8` | `3188b433` | `e64b0833` | `52fd830dcc` | `8` | `4023` | `12227/1` (`12227.0`) | `7c35901cca29` | **Pareto interior** |
| `dim-160` | `dim-160_bkz24_blich` | `64f308c1` | `86190c18` | `724cfc19d2` | `24` | `2232` | `1413/10` (`141.300`) | `f279ce164cc9` | **#1 $\gamma$ + Pareto** |
| `dim-192` | `dim-192_bkz24_blich` | `3fbf60ee` | `6495f64b` | `da020019b6` | `24` | `3481` | `381/1` (`381.000`) | `90d4424e3cca` | **#1 $\gamma$ + Pareto** |
| `dim-208` | `dim-208_bkz24_blich` | `b0b26572` | `d6e781d3` | `c378fac4c4` | `24` | `4087` | `630/1` (`630.000`) | `c5680afd4faa` | **#1 $\gamma$ + Pareto** |
| `dim-224` | `dim-224_bkz20_blich` | `21f40213` | `e5c5f642` | `dea36d9d7b` | `20` | `5288` | `2065/1` (`2065.000`) | `7d89060a3cae` | **#1 $\gamma$ + Pareto** |

*(Production base LLL engine baselines replayed by `Holindauer`: `dim-128` `8ed18668`, `dim-256-99` `c9698a96`, `dim-512-99` `a0c0b4d5`. Raising `MAX_CYCLES` to $2^{256}$ on `be911ca` immediately unlocks Wave-4: `dim-256..512`, $\beta \in \{28, 32\}$, zero-edit Blichfeldt on interior points, Mordell `Combo-A`, and dynamic cycle pricing.)*

See individual flagship case studies: [`2550007c`](../submissions/2550007c.md) (`dim-4` BKZ-4), [`5763171b`](../submissions/5763171b.md) (`dim-20` BKZ-20), [`86febdac`](../submissions/86febdac.md) (`dim-36` BKZ-20), [`00154f15`](../submissions/00154f15.md) (`dim-64` BKZ-24), and [`65fd9ee6`](../submissions/65fd9ee6.md) (`dim-128` BKZ-24).

---

## Edition 9 — `dim-2` Entered, Dominated, and the Quality Corner Closed

### Correction to Editions 7–8 (`data/frontier.json`)

Editions 7 and 8 shipped a `data/frontier.json` whose header named the **production** challenge (`eigenlabs/hermite-svp-pareto`, `challenge_id` `d0e42b08`, `evaluator_commit` `be911ca`) while `905` of its `923` submission rows were **development** rows carrying `evaluation_source_ref` `16065ff4` (`MAX_CYCLES` $2^{140}$), and all `769` track `benchmark_id`s were dev UUIDs. Three spot checks against the live production API:

| Track | Published (Editions 7–8) | Actual production `benchmark_id` |
|---|---|---|
| `dim-2` | `4ab952c3-40df-4cc0-8901-6e7fce09a167` | `6c19a8c5-53a1-4cb2-9b4b-f08b0e1b496b` |
| `dim-3` | `78545af1-fcf7-48a8-adeb-43e67921aa4b` | `7ab6f64f-a725-46ae-8f75-8d4869d3edd7` |
| `dim-4` | `918c88fc-b473-46d9-ad0d-e671e8791258` | `4498ae03-8b3b-42ff-8c5c-f4d52f6ea611` |

The `18` genuine production rows additionally carried the **challenge** UUID (`d0e42b08`) in their per-row `benchmark_id` field instead of the per-track benchmark UUID. Edition 9 splits the two deployments into `data/frontier.json` (production) and `data/frontier-dev.json` (development), each with a header matching its own rows, and rebuilds the production file from a fresh read-only capture (`2026-12-19`): `129` accepted submissions across the `16` tracks that hold any, `86` of them non-dominated, every row carrying its real per-track `benchmark_id`.

### Production standing at the Edition 9 recapture (`2026-12-19`, historical)

At the Edition 9 snapshot (`2026-12-19`), all `18` production BKZ uploads were non-dominated on their tracks. *(By `edition-014`, peer-solver advances dominated several of those Wave-3 uploads — including `73c46a61`, `4ab40248`, `4b1b6c5d`, `72e5d03b`, and `21f40213`; see the Edition 14 section below and signed `data/frontier.json` for current standing.)* Counting submissions per track:

| Track | Accepted | Non-dominated | Ours on frontier |
|---|---:|---:|---:|
| `dim-2` | 13 | 4 | **0** |
| `dim-4` | 8 | 4 | 1 |
| `dim-8` | 11 | 6 | 1 |
| `dim-12` | 9 | 6 | 1 |
| `dim-16` | 9 | 6 | 1 |
| `dim-20` | 11 | 8 | 1 |
| `dim-24` | 10 | 7 | 1 |
| `dim-28` | 10 | 7 | 1 |
| `dim-32` | 8 | 6 | 1 |
| `dim-36` | 11 | 8 | 1 |
| `dim-64` | 9 | 8 | 2 |
| `dim-128` | 9 | 7 | 3 |
| `dim-160` | 4 | 3 | 1 |
| `dim-192` | 3 | 2 | 1 |
| `dim-208` | 2 | 2 | 1 |
| `dim-224` | 2 | 2 | 1 |

`dim-2` is the single exception: `78d22190` (BKZ-4 Blichfeldt restricted from cutoff 4 via `of_le`) was accepted but is **Pareto-dominated** by `e85c0271` on all three objectives simultaneously. See [`78d22190`](../submissions/78d22190.md) for the route-selection lesson and [`e85c0271`](../submissions/e85c0271.md) for the dominating entry.

### Why `dim-2` quality is closed

`gamma` at cutoff 2 is pinned by Hermite's constant, $(4/3)^{1/4} \approx 1.0745699$, and `e85c0271` already certifies a value marginally **below** it by exploiting integrality of the input bases. The apparent gap on the frontier between `W = 20` ($\gamma \approx 431.8$) and `W = 422` ($\gamma \approx 1.0746$) is structural, not unexplored: the two-branch threshold family provably saturates near $\gamma \approx 430.5$, and truncating Gauss reduction early is governed by a $3/4$ per-iteration bound far weaker than the algorithm's actual 15-iteration termination. Full reasoning in [`discrete-hermite-integrality-dim2`](../concepts/discrete-hermite-integrality-dim2.md).

**Historical Edition 9 guidance (`2026-12-19`, superseded):** at Edition 9, `dim-2` `gamma` was already pinned near $(4/3)^{1/4}$ and only `16` tracks held accepted submissions in that initial recapture (an Edition 10 sweep subsequently confirmed all `1,023` tracks populated, and `edition-014` below tracks `2,405` accepted submissions across the `223` dimensions where `hashsmasher420` holds submissions).


---

## Edition 14 — Peer-Solver Surge (`+655` Accepted Submissions, `1,750 -> 2,405`, `2026-12-25`)

Between `edition-013` (`2026-12-21T23:33:04Z`) and `edition-014` (`2026-12-25T00:01:38Z`), production activity on the `223` tracked dimensions (`dim-2..224`) accelerated sharply, accompanied by an upstream verifier/infrastructure update on `Layr-Labs/hermite-svp`:

- **Production evaluator commit update (`be911ca -> f07becf1`):** All `655` new accepted submissions (and `39` from late `2026-12-21`, `694` rows total) carry `evaluation_source_ref = f07becf105b498dd398432d0f7c419c0ffa5da71` (`2026-12-21T20:51Z`, `Layr-Labs/hermite-svp` PR `#1489` prebuilt verifier image + PR `#4566` raised submission size/entry/timeout limits). Neither PR modified the Lean mathematical contract, Comparator, `MAX_CYCLES = 2^256`, or `(W, S, gamma)` scoring, so rows across `16065ff4` (`305` early production rows from `2026-12-15` under `W <= 2^140 <= 2^256`), `be911ca` (`1,406` rows, `2026-12-16..2026-12-21`), and `f07becf1` (`694` rows, `2026-12-21..2026-12-24`) remain comparable on `(W, S, gamma)`.
- **Total accepted submissions (`223` tracked dimensions):** `1,750 -> 2,405` (`+655` new acceptances across `12` solvers; active solvers rose `19 -> 26`).
- **Non-dominated 3D `(W, S, gamma)` Pareto points across the `223` tracks:** `1,324 -> 1,410` (`+86` net).
- **Top contributors among the `+655` new acceptances:** `Gajesh2007` (`+235`), `sean-regents` (`+158`), `grittygrease` (`+142`), `yudduy` (`+64`), `benbuschmann` (`+28`), and `espitau` (`+11`), plus six additional solvers (`2`–`4` each).
- **Challenge-wide tightest certified `gamma` advances (`edition-013` per-track minimum -> `edition-014` per-track minimum):** `sean-regents` tightened the challenge-wide certified `gamma` minimum across `dim-16..224`:
  - `dim-16`: `1.740116` (`grittygrease`, `2abb81c4`) -> `1.709322` (`sean-regents`, `0d42f90a`)
  - `dim-20`: `1.877328` (`grittygrease`, `bae57d9b`) -> `1.875652` (`sean-regents`, `d3854597`)
  - `dim-36`: `2.333939` (`grittygrease`, `503fd5b6`) -> `2.326977` (`sean-regents`, `d28704b8`)
  - `dim-64`: `2.951910` (`cryptogakusei`, `461b4519`) -> `2.933649` (`sean-regents`, `12e15109`)
  - `dim-128`: `6.560000` (`cryptogakusei`, `9c39307d`) -> `4.021391` (`sean-regents`, `434e79cb`, `1.63x` tighter)
  - `dim-160`: `9.980000` (`cryptogakusei`, `7efcb740`) -> `6.633000` (`sean-regents`, `f20b5b41`, `1.50x` tighter)
  - `dim-192`: `15.580000` (`cryptogakusei`, `30c6201c`) -> `9.137000` (`sean-regents`, `81f2663c`, `1.71x` tighter)
  - `dim-208`: `19.370000` (`cryptogakusei`, `33a285ca`) -> `10.759000` (`sean-regents`, `f57f7f22`, `1.80x` tighter)
  - `dim-224`: `24.090000` (`cryptogakusei`, `d40a8945`) -> `12.687000` (`sean-regents`, `b9d77a2e`, `1.90x` tighter)
- **Frontier distribution across the `223` tracked dimensions (`1,410` total non-dominated points):** `hashsmasher420` holds `247` (`17.5%` of the `223`-track frontier; `40.8%` of its own `606` accepted submissions, with `359` now dominated, down from `404` non-dominated at `edition-013`), followed by `Gajesh2007` (`210`), `grittygrease` (`200`), `benbuschmann` (`185`), `blocksek` (`161`), `sean-regents` (`154`), `Holindauer` (`82`), and `yudduy` (`60`).


---

## Edition 15 — Multi-Core Prover Pipelining & Small/Mid-Dim Tightening (`+23` Accepted, `2,405 -> 2,428`, `2026-12-25`)

Between `edition-014` (`2026-12-25T00:01:38Z`) and `edition-015` (`2026-12-25T01:22:56Z`), `23` additional accepted submissions landed on the `223` tracked dimensions (`dim-2..224`), all under evaluator `f07becf105` (`717` total rows on `f07becf105`, alongside `1,406` on `be911ca` and `305` on `16065ff4`):

- **New accepted submissions (`+23`):** `sean-regents` (`+22`) and `benbuschmann` (`+1`), bringing total accepted submissions on `dim-2..224` to **`2,428`** across **`26`** solvers and **`1,408`** non-dominated 3D `(W, S, gamma)` Pareto points.
- **Challenge-wide tightest certified `gamma` advances since `edition-014` (`19` tracks tightened by `sean-regents`):**
  - Small dimensions `dim-5..7`: `dim-5` (`1.255086 -> 1.249204`, `464eaf0b`), `dim-6` (`1.311401 -> 1.305888`, `0a20254b`), `dim-7` (`1.365061 -> 1.362633`, `6b475afe`).
  - Intermediate block-SVP dimensions `dim-17..23` and `dim-25..31`: `14` tracks tightened (e.g., `dim-20`: `1.875652 -> 1.861895`, `87ad0bdd`; `dim-28`: `2.161088 -> 2.108739`, `dd878abc`; `dim-31`: `2.198366 -> 2.187040`, `0bc292d7`).
  - Mid/high dimensions: `dim-50` (`2.650381 -> 2.648745`, `cb1925a0`) and **`dim-132`** (`141.300000 -> 4.068272`, `6cec8fbf`, `34.7x` tighter).
  - Compact-space interior corners: `benbuschmann` (`dim-64`, `8f568713`, `S = 1,486,944`, `gamma = 120.0`) and `sean-regents` (`dim-64` `5e4e17c0`, `dim-96` `2eabd8f1`, `dim-128` `697a5fbd`).
- **Frontier distribution across the `223` tracked dimensions (`1,408` non-dominated points):** `hashsmasher420` (`247`), `Gajesh2007` (`210`), `grittygrease` (`199`), `benbuschmann` (`183`), `blocksek` (`161`), `sean-regents` (`157`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `247` (`17.5%` of the `223`-track frontier; `40.8%` of its `606` accepted submissions, `359` dominated).
- **New operational concept synthesis:** Added [`concepts/rented-multicore-lean-docker-pipelining.md`](../concepts/rented-multicore-lean-docker-pipelining.md), documenting measured techniques from a 32-vCPU Linux `x86_64` prover host (detached worktrees, incremental host `lake build` on `dim-64` modules before final containerized `yukon run`, 2-slot concurrent Docker runs on `dim-512`/`dim-1024` BKZ-26 with provisional 3–4 slot zero-swap guardrails, standalone thread-pinned parallel LP synthesis + the `dps = 481` Aberth–Ehrlich pitfall, and queue-aware cross-track pipelining based on public PR `#7017` / `#7150` timestamps).


---

## Edition 16 — Landmark `#1` `gamma` Tightenings (`dim-2/8/24/64/128`), `SlideDual-132` High-Dim Sweep, & `espitau` Cholesky LLL (`+107` Accepted, `2,428 -> 2,535`, `2026-12-25`)

Between `edition-015` (`2026-12-25T01:22:56Z`) and `edition-016` (`2026-12-25T04:16:03Z`), **`107`** additional accepted submissions landed across `101` of the `223` tracked dimensions (`dim-2..224`), all evaluated under `f07becf105` (`824` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-25T03:40:39Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`):

- **New accepted submissions (`+107`, `105` non-dominated):** `sean-regents` (`+84`), `espitau` (`+15`), `hashsmasher420` (`+7`), and `carloshmiranda` (`+1`), bringing total accepted submissions on `dim-2..224` to **`2,535`** across **`26`** solvers and **`1,506`** non-dominated 3D `(W, S, gamma)` Pareto points.
- **`hashsmasher420` landmark `#1` tightest certified `gamma` breakthroughs (`5` tracks, `6` non-dominated; compiled RV64IM bytecode identity verified via `program_sha256`, Lean mechanism details submitter-reported from public Yukon notes; formal Yukon attribution proposals for the reused third-party base binaries remain open as of capture):**
  - **`dim-2`** ([`e40ed759`](../submissions/e40ed759.md) at `W = 422, S = 3,872`, matching `program_sha256` of `benbuschmann`'s `e85c0271`, and [`4fb83e14`](../submissions/4fb83e14.md) at `W = 526, S = 3,776`, matching `program_sha256` of `Gajesh2007`'s `cc8b7bd2`, with accepted Yukon attribution edge `4fb83e14 -> e40ed759`): certifies **`gamma = 151232273264067 / 140737488355328 ≈ 1.0745699318026922`** (`93,899` binary64 ULPs below `(4/3)^(1/4)`; note-reported exact Pell descent on $X^2 - 3Y^2 = 1$), strictly dominating both `e85c0271` (`-70,424` ULPs) and `cc8b7bd2` (`-58,688` ULPs); [`concepts/discrete-hermite-integrality-dim2.md`](../concepts/discrete-hermite-integrality-dim2.md) and [`submissions/e85c0271.md`](../submissions/e85c0271.md) updated accordingly.
  - **`dim-8`** ([`49b867bc`](../submissions/49b867bc.md), matching `program_sha256` of `sean-regents`'s `eb9373a3`): tightens certified `gamma` from `1.414355` (`eb9373a3`) to **`1.4142155`** (`73.0×` closer to exact $E_8$ `sqrt(2)`; note-reported degree-41 pure-integer Cohn–Elkies SOS).
  - **`dim-24`** ([`7fd467db`](../submissions/7fd467db.md), matching `program_sha256` of `sean-regents`'s `28bb2c82` and our intermediate `daff76f2`): tightens `gamma` from `2.000273` to **`2.000018`** (`15.2×` closer to exact Leech `2`) while cutting certified peak space `S` by **`-30.76%`** (`455,200 -> 315,168` bits; note-reported degree-55 Cohn–Elkies SOS plus memory-layout tightening).
  - **`dim-64`** ([`da9abd36`](../submissions/da9abd36.md), matching `program_sha256` of `sean-regents`'s `12e15109`): tightens `#1` `gamma` from `2.933649` (`12e15109`, and `2.933012` `0a1618e4`) to **`2.932498`** (note-reported degree-127 `CohnElkiesFast` certificate).
  - **`dim-128`** ([`868ab2e0`](../submissions/868ab2e0.md), matching `program_sha256` of `sean-regents`'s `434e79cb`): breaks **`gamma < 4.0`** (`4.021391 -> 3.970664`, `-1.26%`, strictly dominating `434e79cb`; note-reported degree-127 `CohnElkiesFast` certificates eliminating the `d = 127` bottleneck).
- **`sean-regents` `82`-track high-dimension `SlideDual-132` sweep (`dim-129..223`) + `dim-64` points (`+84`, `83` ND):** Tightened best certified `gamma` across `82` tracks in `dim-129..223` by **`22.2×–199.5×`** — from `141.3 / 381 / 630 / 2065` down to `4.037731..11.912000` (e.g., `dim-129`: `141.3 -> 4.037731`, `55b23223`, `35.0×`; `dim-209`: `2065 -> 10.35`, `a2b2ad53`, `199.5×`; `dim-223`: `2065 -> 11.912`, `cb973d2f`, `173.4×`), plus interior `dim-64` point `2ae099be` (`W = 1.238e19, S = 2,126,656, gamma = 10.05`) and intermediate `0a1618e4` (`gamma = 2.933012`, later dominated by `da9abd36`).
- **`espitau` fixed-point Cholesky LLL (`+15`, `15/15` ND across `dim-17..31`):** Placed fast-cycle interior Pareto corners (`S = 83,837,536` bits, `W = 2.529e14..1.890e15`, `gamma = 3.34..9.57`, starting at `dim-17` `1ebcd0b3` through `dim-31` `c1858f8c`).
- **`carloshmiranda` compact `dim-64` copy corner (`+1`, ND):** `576bc205` (`W = 456`, `S = 272,960`, `gamma = 34,359,738,360`, official metrics in `data/frontier.json`).
- **Frontier distribution across the `223` tracked dimensions (`1,506` non-dominated points):** `hashsmasher420` (`253`), `sean-regents` (`236`), `Gajesh2007` (`209`), `grittygrease` (`198`), `benbuschmann` (`182`), `blocksek` (`161`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` remains `#1` overall with `253` frontier points (`16.8%` of the `223`-track frontier; `41.3%` of its `613` accepted submissions, `360` dominated).
- **Bitcoin timestamp upgrades & data hygiene:** `com.user.hermite-anchor-refresh` upgraded both `edition-014` (`6bab04cd...`, Bitcoin block `981492`) and `edition-015` (`2f674328...`, Bitcoin block `981499`) into Bitcoin at `2026-12-25T04:15Z`; synchronized four stale production `promotion_status` entries in `data/submissions.json` (`6912c053`, `73c46a61`, `4b1b6c5d`, `21f40213` -> `pareto-dominated`) and added seven new production milestone nodes (`30 -> 37`).


---

## Edition 17 — `cryptogakusei` 5-Track Wave-6/6.5 `dim-128..224` `#1` Sweep, `hashsmasher420` `dim-96` `#1`, & `pnguyen2026` `dim-2` Corners (`+13` Accepted, `2,535 -> 2,548`, `2026-12-25`)

Between `edition-016` (`2026-12-25T04:16:03Z`) and `edition-017` (`2026-12-25T10:44:56Z`), **`13`** additional accepted submissions landed across `8` of the `223` tracked dimensions (`dim-2..224`), all evaluated under `f07becf105` (`837` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-25T10:07:17Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), with **`13` new non-dominated points** and **`6` demotions** (`+7` net frontier points: `1,506 -> 1,513`) across **`27` solvers** (`+1` new solver, `pnguyen2026`):

- **`cryptogakusei` Wave-6/6.5 4-level FP128 `Dm-2HKZ` primal BKZ `#1` sweep (`+5`, `5/5` new `#1` tightest `gamma`, unique `program_sha256` per track, `S ≈ 2.38 Tbit`):**
  - **`dim-128`** ([`0126caf0`](../submissions/0126caf0.md)): **`gamma = 1981 / 500 = 3.962`** (`W = 1.3416 × 10^72`, `S = 2,377,063,697,064`), edging past `hashsmasher420`'s `edition-016` `#1` [`868ab2e0`](../submissions/868ab2e0.md) (`3.970664`, `-0.22%`), while `868ab2e0` remains non-dominated at `31,027×` less space and `3.36×` fewer cycles.
  - **`dim-144`–`dim-224`:** `d677f52b` (`dim-144`, `gamma = 4.257` vs `5.677`), `4a420495` (`dim-160`, `gamma = 5.407` vs `6.633`), `2a6a4edc` (`dim-192`, `gamma = 7.754` vs `9.137` / `8.493`), and `4badda67` (`dim-224`, `gamma = 10.383` vs `12.687`). Method details are summarized from `cryptogakusei`'s public Yukon notes and not independently re-audited in Lean here.
- **`hashsmasher420` (`+2`, `2/2` ND; compiled RV64IM bytecode identity verified via `program_sha256`, Lean mechanism details submitter-reported, open formal Yukon attribution gaps disclosed):**
  - **`dim-96` `#1`** ([`6fa89574`](../submissions/6fa89574.md), matching `program_sha256` of `sean-regents`'s `b7bff427`): tightens certified `gamma` from `3.534` to **`3.497712`** (`-1.03%`, strictly dominating `b7bff427`).
  - **`dim-192` compact `#2`** (`01262d79`, matching `program_sha256` of `sean-regents`'s `SlideDual-132` binary family): certifies `gamma = 8.493` at `S = 125,752,160` bits (`14.99 MiB`) and `W = 5.9559 × 10^75`, beating `sean-regents`'s `81f2663c` (`9.137`) and remaining non-dominated beside `cryptogakusei`'s `2a6a4edc` (`7.754`, `18,903×` larger space).
- **`pnguyen2026` (27th solver) exact-Gauss `dim-2` Pareto corners (`+2`, `2/2` ND, unique `program_sha256`s):** `873779ca` (`W = 333, S = 4,320, gamma = 107457/100000 = 1.07457`, cutting cycles `-21.1%` below `e40ed759`) and `54b820f7` (`W = 512, S = 3,680, gamma = 107457/100000 = 1.07457`, cutting space `-96` bits below `4fb83e14`); both sit slightly above `(4/3)^(1/4)`, so `e40ed759` and `4fb83e14` remain tied for `#1` tightest `gamma` on the expanded 13-point `dim-2` frontier ([`discrete-hermite-integrality-dim2`](../concepts/discrete-hermite-integrality-dim2.md)).
- **`dim-64` frontier reshuffle (`+4` ND, `5` demotions):** `benbuschmann` placed `535b8399` (`gamma = 2.9331663`, `S = 2,962,592` bits, `#2` tightest `gamma` on `dim-64` behind `da9abd36`'s `2.932498` with `-25.3%` space), and `sean-regents` landed three compact `dim-64` points (`0d1ee372` `gamma = 101.1`, `9d5168f7` `gamma = 220.3`, `e6082e55` `gamma = 6.76` at `S = 1,826,848`), demoting five earlier `dim-64` entries (`14e5cc7a`, `5e388447`, `5e4e17c0`, `8f568713`, `a4617181`).
- **Frontier distribution across the `223` tracked dimensions (`1,513` non-dominated points):** `hashsmasher420` (`255`), `sean-regents` (`236`), `Gajesh2007` (`209`), `grittygrease` (`198`), `benbuschmann` (`182`), `blocksek` (`161`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` remains `#1` overall with `255` frontier points (`16.9%` of the `223`-track frontier; `41.5%` of its `615` accepted submissions, `360` dominated). *(Scope note: `data/frontier.json` tracks `dim-2..224` for apples-to-apples continuity; higher dimensions `dim-225..1024` also host active submissions on production `d0e42b08`.)*
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` upgraded `edition-016` (`4e903629...`) into Bitcoin block **`981518`** (`5a376a66...`, `24` confirmations against tip `981541` at `2026-12-25T10:15Z`, `1,766` headers = `141,817 B` / `138.5 KiB`, `hub-check` CI green).


---

## Edition 18 — `hashsmasher420` `dim-16/32/48` `#1` Tightening, `cryptogakusei` `dim-150..208` Wave-6.5 `#1` Extension, & `blocksek` 33-Track Lowest-`W` Sweep (`+40` Accepted, `2,548 -> 2,588`, `2026-12-25`)

Between `edition-017` (`2026-12-25T10:44:56Z`) and `edition-018` (`2026-12-25T16:46:07Z`), **`40`** additional accepted submissions landed across `39` of the `223` tracked dimensions (`dim-2..224`), all evaluated under `f07becf105` (`877` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-25T16:38:06Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), with **`40` new non-dominated points** and **`3` demotions** (`0d42f90a`, `a60aee4f`, `0f5b47ff`; `+37` net frontier points: `1,513 -> 1,550`) across **`27` solvers**:

- **`hashsmasher420` `dim-16` / `dim-32` / `dim-48` `#1` tightest-`gamma` sweep (`+3`, `3/3` new `#1` tightest `gamma`, strictly dominating `sean-regents`'s prior `#1`s at identical `W`, `S`, and `program_sha256`; open formal Yukon attribution gaps disclosed):**
  - **`dim-16` `#1`** ([`3169f273`](../submissions/3169f273.md), matching `program_sha256` of `0d42f90a`): tightens `gamma` from `1.709322` to **`1708763 / 1000000` (`1.708763`, `-0.03%`)** at `W = 1.8850 × 10^17`, `S = 285,824`.
  - **`dim-32` `#1`** ([`8331a7c9`](../submissions/8331a7c9.md), matching `program_sha256` of `a60aee4f`): tightens `gamma` from `2.211927` to **`2211701 / 1000000` (`2.211701`, `-0.01%`)** at `W = 5.3500 × 10^36`, `S = 455,200`.
  - **`dim-48` `#1`** ([`4685638e`](../submissions/4685638e.md), matching `program_sha256` of `0f5b47ff`): tightens `gamma` from `2.605367` to **`2603757 / 1000000` (`2.603757`, `-0.06%`)** at `W = 5.7971 × 10^38`, `S = 3,177,440`.
  - Submitter public notes report degree-61, 36-bin pure-integer Zubrilina Theorem 1 SOS certificates (note-cited `arXiv:2610.35830`; Lean diffs and cited preprint are submitter-reported and not independently re-audited here).
- **`cryptogakusei` Wave-6.5 4-level FP128 `Dm-2HKZ` primal BKZ `#1` extension (`+4`, `4/4` new `#1` tightest `gamma`, unique `program_sha256`s at `S ≈ 2.38 Tbit`):** extended the Wave-6/6.5 `#1` sweep to nine tracks across `dim-128..224` with `79ab8ffa` (`dim-150`, `568/125 = 4.544`, `-24.46%` vs `1f79e9eb`), `4fcd5e1d` (`dim-176`, `6441/1000 = 6.441`, `-17.16%` vs `aad62943`), `11de6c79` (`dim-200`, `4081/500 = 8.162`, `-17.66%` vs `943cf5d6`), and `5c16e0dc` (`dim-208`, `8771/1000 = 8.771`, `-18.48%` vs `f57f7f22`). Method details are summarized from `cryptogakusei`'s public notes and not independently re-audited in Lean here. *(Outside this `223`-track continuity series, `cryptogakusei` and `benbuschmann` also added active submissions across higher dimensions `dim-240..1024`.)*
- **`blocksek` 33-track `#1` lowest-`W` unrolled first-column sweep (`+33`, `33/33` new `#1` lowest `W` across `dim-161..193`, unique `program_sha256`s at `gamma = 2^100`):** replaced prior `#1` lowest-`W` anchors held by `yudduy` (`22` tracks), `Gajesh2007` (`10` tracks), and `0xplemonade` (`1` track). Public notes report two distinct RV64IM regimes across the `p = 189` `inputLimbs 1 -> 2` encoding boundary: branchless pure 3-limb unrolled first-column extractors on `dim-161..188` (`28` tracks, anchored by `39865a02` `W = 970, S = 1,723,072` through `a42012a9` `W = 1,133, S = 2,336,544`), transitioning at `dim-189..193` (`5` tracks, anchored by `81d9b244` `W = 1,332, S = 4,689,760` through `34b41a87` `W = 1,360, S = 4,887,776`) to a branch-once dual-path 1/2-limb-input unrolled layout (`W ~ 7*n + 9`).
- **Frontier distribution across the `223` tracked dimensions (`1,550` non-dominated points):** `hashsmasher420` (`258`), `sean-regents` (`233`), `Gajesh2007` (`209`), `grittygrease` (`198`), `blocksek` (`194`), `benbuschmann` (`182`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` remains `#1` overall with `258` frontier points (`16.6%` of the `223`-track frontier; `41.7%` of its `618` accepted submissions, `360` dominated), while `blocksek` climbed from `#6` (`161`) to `#5` (`194`). *(Scope note: `data/frontier.json` tracks `dim-2..224` for apples-to-apples continuity; higher dimensions `dim-225..1024` also host active submissions on production `d0e42b08`.)*
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` upgraded `edition-017` (`45ce3433...`, pending `30fa4f62...`) into Bitcoin block **`981549`** (`88822e19...`, `23` confirmations against tip `981571` at `2026-12-25T16:15:04Z`, `1,796` headers = `144,217 B` / `140.8 KiB` on disk, commit `12e69436`, `hub-check` CI green).


---

## Edition 19 — `dim-5` `1.2311444133449163` (`0bd169c1`), `grittygrease` `dim-64` `#1` Takeover (`914e9d66`), `cryptogakusei` Wave-7 `dim-200` (`7.642`), & `blocksek` Completion of `dim-161..224` (`+41` Accepted, `2,588 -> 2,629`, `2026-12-25`)

Between `edition-018` (`2026-12-25T16:46:07Z`) and `edition-019` (`2026-12-25T22:45:29Z`), **`41`** additional accepted submissions landed across `38` distinct dimensions of the `223` tracked dimensions (`dim-2..224`), all evaluated under `f07becf105` (`918` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-25T22:00:12Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), adding `1` new solver (`jrdfrln-b`, `27 -> 28` solvers) and **`41` new non-dominated points** against **`9` demotions** (`cbc08e5a` `dim-3`, `464eaf0b` `dim-5`, `f73226bc` `dim-10`, `0b565faf` `dim-12`, `0fc08333` `dim-35`, `da9abd36` & `535b8399` `dim-64`, `1f382822` & `739217a5` `dim-128`; `+32` net frontier points: `1,550 -> 1,582`):

- **`hashsmasher420` `dim-5 / 10 / 12 / 35` `#1` tightest-`gamma` sweep (`+4`, `4/4` new `#1` tightest `gamma`, strictly dominating `sean-regents`'s prior `#1`s at identical `W`, `S`, and `program_sha256`; open formal Yukon attribution gaps disclosed):**
  - **`dim-5` `#1`** ([`0bd169c1`](../submissions/0bd169c1.md), matching `program_sha256` `fb0c81d28877` of `464eaf0b`/`32527644`): certifies exact rational **`12311444133449163 / 10000000000000000` (`1.2311444133449163`, `-1.45%` vs `1.249204`)** — note-reported upward-rounded `binary64` bound matching the Korkine–Zolotarev (1877) constant `8^(1/10)`.
  - **`dim-10` `#1`** ([`8a9777ae`](../submissions/8a9777ae.md), matching `3e6d5dfa4a75` of `f73226bc`): **`1489655 / 1000000` (`1.489655`, `-0.05%`)** (note-reported degree-61, 36-bin Zubrilina Theorem 1 SOS).
  - **`dim-12` `#1`** ([`6c02b646`](../submissions/6c02b646.md), matching `3e6d5dfa4a75` of `0b565faf`): **`1561926 / 1000000` (`1.561926`, `-0.06%`)** (note-reported degree-61, 36-bin Zubrilina Theorem 1 SOS).
  - **`dim-35` `#1`** ([`c325f2ef`](../submissions/c325f2ef.md), matching `02c8ce8e7961` of `0fc08333`): **`2301950 / 1000000` (`2.301950`, `-0.56%`)** (note-reported degree-55, 36-bin Zubrilina Theorem 1 SOS on 2-level `SlideDual-64`).
- **`grittygrease` `dim-64` `#1` takeover ([`914e9d66`](../submissions/914e9d66.md), unique `program_sha256` `6ad0fe1b3c37`):** certifies **`29317795 / 10000000` (`2.9317795`)** at `W = 7.1380 × 10^37` (`8.12×` faster) and `S = 2,586,720` (`-34.8%` space), simultaneously strictly dominating both `hashsmasher420`'s prior `#1` [`da9abd36`](../submissions/da9abd36.md) (`2.932498`) and `benbuschmann`'s `535b8399` (`2.9331663`) via note-reported 2-level fixed-point `SlideDual-64` (`20 -> 40 -> 64`) with half-split L1 and degree-127 Cohn–Elkies SOS.
- **`cryptogakusei` Wave-7 `dim-200` `#1` (`64898b9c`, unique `program_sha256` `f214e078cc75`):** improves both `gamma` (**`7642 / 1000 = 7.642`**, `-6.37%` vs `11de6c79`'s `8.162`) and `W` (`2.8889 × 10^74`, `~8.85×` faster than `11de6c79`'s `2.5566 × 10^75`) via note-reported Wave-7 4-level FP128 `Dm-2HKZ` primal BKZ (`beta = 155`); `11de6c79` remains `pareto-frontier` solely on `3,456`-bit lower `S` (`2,377,067,792,808` vs `2,377,067,796,264` bits). *(Outside this `223`-track continuity series, `blocksek`, `cryptogakusei`, and `benbuschmann` also added `16` accepted entries across higher dimensions `dim-225..1024`.)*
- **`blocksek` 31-track `#1` lowest-`W` completion (`dim-194..224`, unique `program_sha256`s at `gamma = 2^100`):** replaced `yudduy` (`29` tracks) and `0xplemonade` (`2` tracks: `dim-208`, `dim-224`) across `W = 1,367..1,577` (`58461d63` through `00fa1ba7`), completing all `64` consecutive tracks `dim-161..224` with note-reported dual-path 1/2-limb unrolled first-column extractors (`W = 7*n + 9`), lifting `blocksek` from `#5` (`194`) to **`#3` overall (`225` ND points)**!
- **Four additional non-dominated interior milestones:** `pnguyen2026` `75081b69` (`dim-3`, `W = 35,206`, `-34.85%` cycles at identical `program_sha256` `2b9d521fe150` dominating `sean-regents`'s `cbc08e5a` via note-reported global two-phase greedy-reduction analysis); `jrdfrln-b` `9285ce50` (`dim-64`, `28`th solver, `W = 452, S = 272,864, gamma = 2^36`, sharing `program_sha256` `b40cea1ec9a5` with `Gajesh2007`'s `dim-37..` family); `sean-regents` `31225220` (`dim-128`, unique `program_sha256`, `W = 7.007 × 10^14, S = 5,141,408, gamma = 10,986` via note-reported 1-limb Fast-LLL dominating both `1f382822` and `739217a5`); and `benbuschmann` `6c1e8fc5` (`dim-128`, unique `program_sha256`, `W = 3.9719 × 10^58, S = 75,123,936, gamma = 9.403`, note-reported `sd128-b64-t5`).
- **Frontier distribution across the `223` tracked dimensions (`1,582` non-dominated points):** `hashsmasher420` (`261`), `sean-regents` (`227`), `blocksek` (`225`), `Gajesh2007` (`209`), `grittygrease` (`199`), `benbuschmann` (`182`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` remains `#1` overall with `261` frontier points (`16.5%` of the `223`-track frontier; `42.0%` of its `622` accepted submissions, `361` dominated).
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-018` (`b41db7d3...`, pending `beec0d40...`) into Bitcoin block **`981578`** (`a6c3b16c...`, `26` confirmations against tip `981603` at `2026-12-25T22:15:06Z`, `1,828` headers = `146,777 B` / `143.3 KiB` on disk, commit `12cf8158`, `hub-check` CI run `51856038314` green).


---

## Edition 20 — `dim-6` `1.2904907420478493` (`00a393cd`), `sean-regents` `dim-64` `#1` Reclaim (`69815f54`), & `dim-128` Compact Interior Advances (`+5` Accepted, `2,629 -> 2,634`, `2026-12-26`)

Between `edition-019` (`2026-12-25T22:45:29Z`) and `edition-020` (`2026-12-26T04:45:26Z`), **`5`** additional accepted submissions landed across `3` distinct dimensions of the `223` tracked dimensions (`dim-6`, `dim-64`, `dim-128`), all evaluated under `f07becf105` (`923` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-26T04:00:19Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`5` new non-dominated points** against **`5` demotions** (`0a20254b` `dim-6`, `914e9d66` `dim-64`, `15407c86` / `2f593ad6` / `6c1e8fc5` `dim-128`; `0` net frontier change: `1,582` ND):

- **`hashsmasher420` `dim-6` `#1` tightest `gamma` ([`00a393cd`](../submissions/00a393cd.md), matching `program_sha256` `fb0c81d28877` of `0a20254b`/`e7625890`; open formal Yukon attribution gap disclosed):** certifies exact rational **`12904907420478493 / 10000000000000000` (`1.2904907420478493`, `-1.18%` vs `0a20254b` `1.305888`)** at identical `W = 8,351,319,220,570` and `S = 105,984`, strictly dominating `sean-regents`'s `0a20254b` via a note-reported pure-Lean-4 7-form Voronoi perfect-form proof of Barnes (1957) / Blichfeldt (1935) `(64/3)^(1/12)` rounded up to the least IEEE-754 `binary64` float.
- **`sean-regents` `dim-64` `#1` reclaim ([`69815f54`](../submissions/69815f54.md), matching `program_sha256` `6ad0fe1b3c37` of `grittygrease`'s `914e9d66`; open formal Yukon attribution gap disclosed):** certifies **`29312851 / 10000000` (`2.9312851`, `-0.0004944` / `-0.0169%` vs `914e9d66` `2.9317795`)** at identical `W = 7.1380 × 10^37` and `S = 2,586,720`, strictly dominating [`914e9d66`](../submissions/914e9d66.md) (updated to `pareto-dominated`) via a note-reported degree-127 Zubrilina Theorem 1 (`2Λ`) pure-integer SOS certificate (`gamma_64 <= 8592413/1000000`, note-claiming to break the infinite-degree plain Cohn–Elkies floor at `d = 64`).
- **Three additional non-dominated interior milestones (all unique `program_sha256`s):**
  - `benbuschmann` `d6645774` (`dim-64`, `gamma = 970.13`, `W = 1.7277 × 10^12`, `S = 935,072`, note-reported `dim64_branchsplit_potential_39`).
  - `benbuschmann` `80343624` (`dim-128`, `gamma = 9.403`, `W = 2.7382 × 10^52`, `S = 59,504,096`, note-reported `sd128-q64ref`), simultaneously strictly dominating both `benbuschmann`'s own `6c1e8fc5` (`1.45 × 10^6×` lower `W` and `-20.8%` `S` at identical `gamma = 9.403`) and `cryptogakusei`'s `15407c86` (`gamma = 22.3`, `223.4×` lower `W`, `1,367.6×` lower `S`).
  - `sean-regents` `1899d9f2` (`dim-128`, `gamma = 91.5`, `W = 8.7957 × 10^21`, `S = 7,476,544`, note-reported `FP-AEPS25-Tight` with in-place `reuse-io` contiguous aliasing, 448-bit Cholesky, and hash-consed binary AEPS25 DAG), strictly dominating `grittygrease`'s `2f593ad6` (`gamma = 110.0`, `163.8×` lower `W`, `-19.0%` `S`).
- **Frontier distribution across the `223` tracked dimensions (`1,582` non-dominated points):** `hashsmasher420` (`262`), `sean-regents` (`228`), `blocksek` (`225`), `Gajesh2007` (`209`), `grittygrease` (`197`), `benbuschmann` (`183`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` remains `#1` overall with `262` frontier points (`16.6%` of the `223`-track frontier; `42.1%` of its `623` accepted submissions, `361` dominated).
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-019` (`39bfd548...`, pending `4a5d25ef...`) into Bitcoin block **`981614`** (`c35fcda2...`, heights `981614, 981632`, `24` confirmations against tip `981637` at `2026-12-26T04:15:05Z`, `1,862` headers = `149,497 B` / `146.0 KiB` on disk, commit `7b4e6d4f`, `hub-check` CI run `51895387154` green).


---

## Edition 21 — `Hyphenated-Name` `dim-2` Modular HNF (`W = 281`, `2` Accepted Attribution Edges), `sean-regents` `dim-7` `#1` (`1.353809`), `11`-Track Zubrilina `#1` Sweep, & Compact `SlideDual-137` High-Dim Family (`+21` Accepted, `2,634 -> 2,655`, `2026-12-26`)

Between `edition-020` (`2026-12-26T04:45:26Z`) and `edition-021` (`2026-12-26T10:45:24Z`), **`21`** additional accepted submissions landed across `18` distinct dimensions of the `223` tracked dimensions (`dim-2, 7, 9, 11, 13, 14, 15, 33, 34, 36, 37, 38, 39, 128, 150, 160, 192, 200`), all evaluated under `f07becf105` (`944` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-26T10:10:20Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`21` new non-dominated points** against **`13` demotions** (`6b475afe` `dim-7`, `67c98abf`/`7f523304`/`baef9317`/`75f1cb67`/`9a22363b` `dim-9..15`, `8a88a238`/`b79bdc0b`/`d28704b8`/`3c5940ce`/`a261a238`/`a5ca099e` `dim-33..39`, and `84a69fff` `dim-128`; `+8` net frontier growth: `1,582 -> 1,590` ND):

- **`Hyphenated-Name` `dim-2` modular-HNF corner ([`c37a5b85`](../submissions/c37a5b85.md), unique `program_sha256` `b895bb6f0184`, `2` Yukon-accepted attribution edges):** cuts worst-case cycles to **`W = 281`** (`-15.6%` vs `pnguyen2026`'s `873779ca` `W = 333`, `-33.4%` vs `e40ed759` `W = 422`) at `S = 6,880` while tying `e40ed759` and `4fb83e14` for `#1` exact `gamma = 151232273264067/140737488355328` (expanded `14`-point `dim-2` frontier in [`discrete-hermite-integrality-dim2`](../concepts/discrete-hermite-integrality-dim2.md)). Carries two Yukon-accepted attribution edges (`873779ca` [`36e1d456-8459-4226-9e1e-dd84c96c19cf`] and `e40ed759` [`5bdabe25-d390-4ba7-9c6e-3e5294e298c3`]), expanding the Hub's verified Yukon attribution edges from `1` to `3`.
- **`sean-regents` `dim-7` `#1` tightest `gamma` ([`5a5a1e51`](../submissions/5a5a1e51.md), matching `program_sha256` `fb0c81d28877` of `6b475afe`):** certifies **`1353809 / 1000000` (`1.353809`, `-0.008824` / `-0.65%` vs `6b475afe` `1.362633`)** at identical `W = 1.5470 × 10^13` and `S = 111,488`, via a note-reported degree `d_3 = 6` `HybridTrunc3Pt` three-point SDP lattice-packing bound note-claiming to surpass Cohn–de Laat–Salmon degree-13 (`1.355259`).
- **`hashsmasher420` 11-track `#1` Zubrilina Theorem 1 sweep ([`0e61225d`](../submissions/0e61225d.md), `dim-9, 11, 13, 14, 15` & `dim-33, 34, 36, 37, 38, 39`, open formal Yukon attribution gaps disclosed):** tightens `#1` `gamma` across all `11` tracks at identical `W`, `S`, and `program_sha256` to `sean-regents`'s superseded `#1`s (`3e6d5dfa4a75` on `dim-9..15`, `02c8ce8e7961` on `dim-33..39` except `dim-36`, and `eb954d26cf29` on `dim-36` `0e61225d` `2.319744`), moving all `11` predecessors to `pareto-dominated`.
- **`hashsmasher420` 4-track Compact-Space 3-Level `SlideDual-137` family ([`3ae7dec1`](../submissions/3ae7dec1.md), fresh shared `program_sha256` `312915164112`):** adds compact-space Pareto points on `dim-150` (`3ae7dec1`, `5.144`, `95.24 Mb`), `dim-160` (`9cf20e81`, `5.875`, `101.97 Mb`), `dim-192` (`deda92e7`, `8.231`, `128.73 Mb`), and `dim-200` (`4e3f5113`, `8.872`, `135.70 Mb`) — `17,517×–24,960×` below `cryptogakusei`'s `~2.38 Tbit` `#1`s.
- **Four additional `dim-128` interior milestones (all unique `program_sha256`s):** `benbuschmann` `bc0b451e` (`5.665251`, `S = 75,123,936`, `W = 2.7125 × 10^67`, strictly dominating `benbuschmann`'s `84a69fff` [`5.76504`, `56.3×` lower `W` at identical `S`]), `sean-regents` `b9fee046` (`21.6`, `W = 1.6859 × 10^47`, `S = 7,965,184`, note-reported `FP-AEPS25-Tight` Build B), `benbuschmann` `30786948` (`13,744`, `W = 1.2598 × 10^16`, `S = 4,459,616`), and `benbuschmann` `a8d44413` (`9,662`, `W = 2.4 × 10^17`, `S = 4,459,616`).
- **Frontier distribution across the `223` tracked dimensions (`1,590` non-dominated points):** `hashsmasher420` (`277`), `blocksek` (`225`), `sean-regents` (`218`), `Gajesh2007` (`209`), `grittygrease` (`197`), `benbuschmann` (`185`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `277` frontier points (`17.4%` of the `223`-track frontier; `43.4%` of its `638` accepted submissions, `361` dominated).
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-020` (`1d960831...`, pending `ff7f4b60...`) into Bitcoin block **`981647`** (`f35c50e1...`, `27` confirmations against tip `981673` at `2026-12-26T10:15:04Z`, `1,898` headers = `152,377 B` / `148.8 KiB` on disk, commit `1ae96c53`, `hub-check` CI run `51933295346` green).


---

## Edition 22 — Landmark `#1` Turnover Across `22` Dimensions: `dim-4/8/24` Exact-Limit & Cohn–Elkies, `dim-64` `2.9312325`, `dim-96` `GDZ-Lat`, `dim-128` `3.9529224` Dual-Dominance, & `dim-40..53` Zubrilina vs. `GDZ-Lat`/`Joint-DZ` (`+28` Accepted, `2,655 -> 2,683`, `2026-12-26`)

Between `edition-021` (`2026-12-26T10:45:24Z`) and `edition-022` (`2026-12-26T16:45:47Z`), **`28`** additional accepted submissions landed across `23` distinct dimensions of the `223` tracked dimensions (`dim-2, 4, 8, 10, 12, 16, 24, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 52, 53, 64, 96, 128`), all evaluated under `f07becf105` (`972` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-26T16:06:21Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`25` new non-dominated points** (`3` newly added entries were already/subsequently dominated: `ea7f365a` `dim-2`, `2dcdb1f7` `dim-41`, `d2a6386d` `dim-42`) against **`24` demotions** (`+1` net frontier growth: `1,590 -> 1,591` ND), tightening `#1` best `gamma` on **`22`** tracks:

- **Exact-limit low-dimension landmarks (`hashsmasher420`, open formal Yukon attribution gaps disclosed):**
  - [`2e4e02b5`](../submissions/2e4e02b5.md) (`dim-4`, `11892071150027211 / 10000000000000000 = 1.1892071150027211`, `fb0c81d28877`, note-reported Korkine–Zolotarev `2^(1/4)` Voronoi star-graph proof; `af130824` stays ND on lower `W, S`).
  - [`e074db1a`](../submissions/e074db1a.md) (`dim-8`, `141421369 / 100000000 = 1.41421369`, `15.2×` closer to `sqrt(2)`, note-reported degree-59 Cohn–Elkies SOS, strictly dominating [`49b867bc`](../submissions/49b867bc.md) at identical `W, S, program_sha256`).
  - [`fa2ad286`](../submissions/fa2ad286.md) (`dim-24`, `200000136 / 100000000 = 2.00000136`, `S = 315,168`, `13.2×` closer to Leech `2`, note-reported degree-75 Cohn–Elkies SOS, strictly dominating [`7fd467db`](../submissions/7fd467db.md) at identical `W, S, program_sha256`).
- **Flagship `dim-64`, `dim-96`, & `dim-128` `#1` turnover:**
  - `dim-64` `#1`: `hashsmasher420` [`05438b39`](../submissions/05438b39.md) (`2.9312325`, `6ad0fe1b3c37`, note-reported degree-135 38-bin Zubrilina SOS), strictly dominating `sean-regents`'s [`69815f54`](../submissions/69815f54.md) (`2.9312851`).
  - `dim-96` `#1`: `sean-regents` [`61bb75ac`](../submissions/61bb75ac.md) (`3.497653`, `0aced875c062`, note-reported degree-135 `GDZ-Lat`), strictly dominating `hashsmasher420`'s [`6fa89574`](../submissions/6fa89574.md) (`3.497712`).
  - `dim-128` `#1`: `sean-regents` [`2da04185`](../submissions/2da04185.md) (`3.9529224`, **unique** `program_sha256` `a15bdf99939b`, `W = 3.9966 × 10^71`, `S = 76,612,960`, note-reported degree-175 Cohn–Elkies SOS + zero-PC-shift `2046/2047` threshold), simultaneously strictly dominating BOTH `cryptogakusei`'s `~2.38 Tbit` [`0126caf0`](../submissions/0126caf0.md) (`3.962`, `3.36×` lower `W`, `31,027×` lower `S`) AND `hashsmasher420`'s [`868ab2e0`](../submissions/868ab2e0.md) (`3.970664`).
- **Mid-dimension certificate sweeps (`dim-10/12/16` & `dim-40..53`):**
  - `sean-regents` [`c1473c05`](../submissions/c1473c05.md) cohort (`64ebc074` `dim-10` `1.488338`, `cdeda036` `dim-12` `1.560773`, `c1473c05` `dim-16` `1.707824`, shared `3e6d5dfa4a75`, note-reported degree-91 adaptive-bin Zubrilina SOS) strictly dominated `hashsmasher420`'s `8a9777ae`, `6c02b646`, and `3169f273`.
  - Across `dim-40..49, 51..53` ([`9e0c3193`](../submissions/9e0c3193.md), shared `SlideDual-64` `02c8ce8e7961`), `hashsmasher420` captured `10` `#1` tracks (`dim-40, 43..47, 49, 51..53`, degree-75/81 Zubrilina SOS) while `sean-regents` won `3` tracks via `GDZ-Lat`/`Joint-DZ` (`dim-41` `2f9d982c` `2.447702`, `dim-42` `2ba5934e` `2.471498` breaking the `2Λ` parity-coset dead zone, and `dim-48` `9e0c3193` `2.603532` dominating [`4685638e`](../submissions/4685638e.md)).
- **Interior milestones & dominated `dim-2` entry:** `benbuschmann` `340860d0` (`dim-64`, `94.03`, `W = 4.575 × 10^14`, `S = 778,368`, unique `704e3bb19545`), `benbuschmann` `f624401a` (`dim-128`, `5.952373`, `W = 4.491 × 10^62`, `S = 75.12 Mb`, unique `478d26eb7ed3`), `sean-regents` `47d6454b` (`dim-128`, `10,986`, `W = 6.987 × 10^14`, `S = 4.033 Mb`, unique `9407fd20744c`, dominating both `31225220` and `30786948`), plus `carloshmiranda` `ea7f365a` (`dim-2`, `185,363`, `W = 16`, `S = 2,880`, dominated on arrival).
- **Frontier distribution across the `223` tracked dimensions (`1,591` non-dominated points):** `hashsmasher420` (`283`), `blocksek` (`225`), `sean-regents` (`213`), `Gajesh2007` (`209`), `grittygrease` (`197`), `benbuschmann` (`186`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `283` frontier points (`17.8%` of the `223`-track frontier; `43.3%` of its `654` accepted submissions, `371` dominated).
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-021` (`431b830e...`, pending `a7bc4e38...`) into Bitcoin block **`981682`** (`0c8c2230...`, `21` confirmations against tip `981702` at `2026-12-26T16:15:05Z`, `1,927` headers = `154,697 B` / `151.1 KiB` on disk, commit `537aa1b4`, `hub-check` CI run `51973880078` green).


---

## Edition 23 — `105`-Track `#1` Sweep: Wave-9 v4 `FP128` `Dm-2HKZ` (`dim-65..224`, `97` `#1`s), `dim-54..59` `SlideDual-64`, `dim-9/11` `deg-91` Zubrilina, & `dim-4` `1.02M`-Cycle Exact Greedy (`+110` Accepted, `2,683 -> 2,793`, `2026-12-26`)

Between `edition-022` (`2026-12-26T16:45:47Z`) and `edition-023` (`2026-12-26T22:45:55Z`), **`110`** additional accepted submissions landed across `107` distinct dimensions of the `223` tracked dimensions (`dim-4, 9, 11, 54..59, 65..224`), all evaluated under `f07becf105` (`1,082` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-26T22:02:55Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`108` new non-dominated points** (`2` newly added `benbuschmann` `dim-128` variants `2f4c7256` & `f7f9da82` were immediately dominated by same-batch `423ff41f`) against **`10` demotions** (`+98` net frontier growth: `1,591 -> 1,689` ND), tightening `#1` best `gamma` on **`105`** tracks (`101` `hashsmasher420`, `4` `sean-regents`):

- **Wave-9 v4 `FP128` `Dm-2HKZ` `98`-track `dim-65..224` surge (`hashsmasher420`, `97` new `#1`s + `#2` ND `dim-128`; open formal Yukon attribution gaps disclosed):**
  - Single-block exact HKZ `dim-65..158` ([`f2296e5d`](../submissions/f2296e5d.md)): `21` `beta = 126, T = 2` tracks (`c94c20a0d94e`, led by `dim-96` `#1` `f2296e5d` `3.483628` overtaking [`61bb75ac`](../submissions/61bb75ac.md) at `326×` lower `W`, with `61bb75ac` staying ND on `41,723×` smaller `S`) plus `23` unique-binary `beta = n, T = 2` tracks (`dim-128..158`, including `dim-144` `#1` `f75b6d53` `4.179201` strictly dominating `cryptogakusei`'s `d677f52b` at identical `S` and `1.67×` lower `W`, `dim-158` `#1` `0ed98bd3` `4.371072` [`-30.51%`], and `dim-128` `#2` `7e8dcf72` `3.954111` at `7.18×` lower `W` than `#1` [`2da04185`](../submissions/2da04185.md)).
  - `BKZ-158 (T = 200)` `dim-159..224` ([`9271e24b`](../submissions/9271e24b.md), `54` tracks on shared `1c81660221b8`): sweeps `54 / 54` `#1` records including `dim-159` `4.456545` (`-29.84%`), `dim-160` `8383a47b` `4.539868` (`-16.04%`), `dim-176` `39bd5fd6` `5.748401` (`-10.75%`), `dim-192` `e73746a0` `6.871714` (`-11.38%`), `dim-200` `cfa49967` `7.431590` (`-2.75%`), and `dim-224` `9271e24b` `9.195526` (`-11.44%`), while `cryptogakusei`'s `dim-208` `5c16e0dc` (`8.771`) retains `#1` on that unsubmitted dimension.
- **Mid- & low-dimension certificate battles (`dim-54..59` & `dim-9/11`):**
  - `dim-54..59` ([`5800e001`](../submissions/5800e001.md), shared `SlideDual-64` `02c8ce8e7961`): `hashsmasher420` captured `dim-54..57` (`deg-81` Zubrilina SOS: `5800e001` `2.732982`, `e27f9133` `2.754570`, `169c51a6` `2.775057`, `9bfe189e` `2.795495`) while `sean-regents` won `dim-58..59` via `GDZ-Lat` (`812c9b8d` `2.828454`, `de8081fe` `2.847869`), strictly dominating all `6` prior `#1`s.
  - `dim-9` & `dim-11` ([`e7742718`](../submissions/e7742718.md), shared `3e6d5dfa4a75`): `sean-regents` captured both `#1`s (`e7742718` `1.451873`, `47787012` `1.524528`, `deg-91` adaptive-bin Zubrilina), strictly dominating `hashsmasher420`'s `91a42084` and `e62e89bb`.
- **Fast `dim-4` greedy corner & `dim-128` compact `SlideDual` corner:**
  - `pnguyen2026` [`be4dc2a5`](../submissions/be4dc2a5.md) (`dim-4`, unique `93f04fde82e1`, `W = 1,023,941`, `S = 31,328`, `gamma = 1.189207116`) strictly dominated `grittygrease`'s `af130824` (`862.4×` lower `W`, `-12.6%` `S`, tighter `gamma`) while sitting `+9.97 × 10^-10` above `#1` [`2e4e02b5`](../submissions/2e4e02b5.md).
  - `benbuschmann` `423ff41f` (`dim-128`, `W = 2.275 × 10^49`, `S = 12.72 Mb`, `gamma = 9.562`, `576fc57f09cd`) entered `pareto-frontier` and dominated same-batch `2f4c7256` and `f7f9da82`.
- **Frontier distribution across the `223` tracked dimensions (`1,689` non-dominated points):** `hashsmasher420` (`383`), `blocksek` (`225`), `sean-regents` (`211`), `Gajesh2007` (`209`), `grittygrease` (`196`), `benbuschmann` (`187`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `383` frontier points (`22.7%` of the `223`-track frontier; `50.7%` of its `756` accepted submissions, `373` dominated).
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-022` (`2e28a0f7...`, pending `c649d0b6...`) into Bitcoin block **`981712`** (`907c1c64...`, `33` confirmations against tip `981744` at `2026-12-26T22:15:04Z`, `1,969` headers = `158,057 B` / `154.4 KiB` on disk, commit `0ed64db3`, `hub-check` CI run `52016663917` green).


---

## Edition 24 — Complete Wave-9 v4 Coverage Across `dim-65..224` (`159 / 160` `#1`s, `66 / 66` on `dim-159..224`), `dim-50/58..63` `deg-81/87` `SlideDual-64`, Low-Dim Zubrilina Exchange, & Compact `dim-128` Interior Advances (`+80` Accepted, `2,793 -> 2,873`, `2026-12-27`)

Between `edition-023` (`2026-12-26T22:45:55Z`) and `edition-024` (`2026-12-27T04:43:39Z`), **`80`** additional accepted submissions landed across `77` distinct dimensions of the `223` tracked dimensions (`dim-13..15, 17, 20, 50, 58..64, 66..67, 69, 71, 73..74, 76..79, 81..83, 85..87, 89, 91..95, 97..99, 101..103, 105..107, 109, 111, 113..115, 117..119, 121..123, 127..129, 131, 133..135, 137..139, 191, 193..199, 201..203, 208`; `26` of the `80` had `created_at` in `2026-12-26T22:05:10Z..22:44:56Z` prior to `edition-023`'s capture and cleared evaluation afterward — an evaluation-lag window noted for continuity; also, `metrics_float64.gamma` in `data/frontier.json` was re-emitted at full IEEE-754 binary64 precision on `178` pre-existing rows previously rounded to 6 decimal places while authoritative `metrics_exact` and all other preserved fields remain byte-identical across all `2,793` prior rows), all evaluated under `f07becf105` (`1,162` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-27T04:26:26Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`78` new non-dominated points** (`2` same-window `sean-regents` `GDZ-Lat` arrivals on `dim-60` `e0353875` & `dim-61` `0b9524b0` were strictly dominated later in the window by `hashsmasher420`'s `56a524eb` & `fe17c3cf`) against **`15` demotions** (`+63` net frontier growth: `1,689 -> 1,752` ND), tightening `#1` best `gamma` on **`74`** tracks (`71` `hashsmasher420`, `3` `sean-regents`):

- **Wave-9 v4 `FP128` `Dm-2HKZ` `62`-track completion across `dim-65..224` (`hashsmasher420`, `62 / 62` new `#1`s; open formal Yukon attribution gaps disclosed):**
  - Single-block exact HKZ fill-in ([`f2296e5d`](../submissions/f2296e5d.md)): `41` `beta = 126, T = 2` tracks (`c94c20a0d94e`, completing `62 / 62` `#1`s on `dim-65..126`) + `9` unique-binary `beta = n, T = 2` tracks (`dim-127, 129, 131, 133..135, 137..139`, led by `dim-127` `a4536c6c` `3.939811` and `dim-139` `9c6e6da7` `4.109753`, completing `32 / 32` full coverage on `dim-127..158` [`31 / 32` `#1`s; `dim-128` stays `#2`]), bringing Wave-9 v4 to **`93 / 94`** `#1` records on `dim-65..158` (every dimension except `dim-128`, where `sean-regents`'s [`2da04185`](../submissions/2da04185.md) `3.9529224` stays `#1`).
  - `BKZ-158 (T = 200)` completion ([`9271e24b`](../submissions/9271e24b.md)): `12` tracks on shared `1c81660221b8` (`dim-191, 193..199, 201..203, 208`), completing **`66 / 66`** `#1` records across `dim-159..224`, led by **`dim-208` `0877224b` (`8.000581`, `-8.78%` vs `cryptogakusei`'s `5c16e0dc` `8.771`, which remains `pareto-frontier` on lower `W` and `4,608`-bit smaller `S`)** and **`dim-191` `d9f2fcf3` (`6.801976`, `-21.50%` vs `53ae8505`)**.
- **Mid- & low-dimension certificate battles (`dim-50, 58..63` & `dim-13..15, 17, 20`):**
  - `dim-50` & `dim-58..63` ([`56a524eb`](../submissions/56a524eb.md), shared `SlideDual-64` `02c8ce8e7961`): `hashsmasher420` captured `7` `#1`s (`deg-81` Zubrilina on `dim-50` `96b921a3` `2.646424`, `dim-58` `92d2bc9b` `2.815657`, `dim-59` `357bf019` `2.835601`; `deg-87` Zubrilina on `dim-60` `56a524eb` `2.855203`, `dim-61` `fe17c3cf` `2.874827`, `dim-62` `36b25142` `2.894287`, `dim-63` `4a4e7952` `2.913465`), reclaiming `dim-58`/`59` from `edition-023` (`812c9b8d`/`de8081fe`) and dominating same-window `sean-regents` `GDZ-Lat` arrivals (`e0353875`, `0b9524b0`).
  - `dim-13..15` & `dim-17, 20` ([`2eb41a61`](../submissions/2eb41a61.md)): `sean-regents` captured `dim-13..15` (`2eb41a61` `1.597213`, `1e536029` `1.633811`, `e7223350` `1.670639`, `deg-91` Zubrilina on shared `3e6d5dfa4a75`, dominating `hashsmasher420`'s `2c5eecd2`/`fe021db8`/`1cbe699d`), while `hashsmasher420` captured `dim-17` (`3ec4fe74` `1.746045`) and `dim-20` (`acfb568f` `1.859086`, `deg-61` Zubrilina on shared `7c701559ab77`, dominating `sean-regents`'s `5a48f4b6`/`87ad0bdd`).
- **Compact-space & low-`W` Pareto interior advances ([`a49ecddf`](../submissions/a49ecddf.md)):**
  - `benbuschmann` `dim-128` `a49ecddf` (`sd128-q104-width128`, `W = 3.424 × 10^61`, `S = 15.47 Mb`, `gamma = 5.952373`) strictly dominated own `f624401a` (`13.12×` lower `W`, `4.86×` lower `S` at identical `gamma`), and `dim-64` `f8900472` (`W = 6.665 × 10^12`, `S = 762,816`, `gamma = 182.015`) added a fast low-`S` corner.
  - `sean-regents` `dim-128` `27a8544c` (`sd73-p512`, `W = 3.285 × 10^50`, `S = 12.92 Mb`, `gamma = 8.144`) strictly dominated `benbuschmann`'s `80343624` (`83.37×` lower `W`, `4.60×` lower `S`, `-13.39%` `gamma`), and `dim-76` `c7574abe` (`GDZ-Lat`, `S = 47.03 Mb`, `gamma = 3.184115`) strictly dominated own `d6189323`.
- **Frontier distribution across the `223` tracked dimensions (`1,752` non-dominated points):** `hashsmasher420` (`451`), `blocksek` (`225`), `Gajesh2007` (`209`), `sean-regents` (`206`), `grittygrease` (`196`), `benbuschmann` (`187`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `451` frontier points (`25.7%` of the `223`-track frontier; `54.5%` of its `827` accepted submissions, `376` dominated).
- **Bitcoin timestamp upgrade:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-023` (`1a007656...`, pending `158fad4c...`) into Bitcoin block **`981758`** (`517e419c...`, `33` confirmations against tip `981790` at `2026-12-27T04:15:05Z`, `2,015` headers = `161,737 B` / `157.9 KiB` on disk, commit `62266c03`, `hub-check` CI run `52055481061` green).


---

## Edition 25 — Wave-12A (`BKZ-165`) & Wave-13 PLZ (`BKZ-167`) High-Dim Leap (`-6.53%` to `-11.71%`), `sean-regents` `Joint-DZ` `dim-32/64` `#1` Recaptures, & `pnguyen2026` `dim-5` `2.84×` Cycle Cut (`+21` Accepted, `2,873 -> 2,894`, `2026-12-27`)

Between `edition-024` (`2026-12-27T04:43:39Z`) and `edition-025` (`2026-12-27T10:43:30Z`), **`21`** additional accepted submissions landed across `13` distinct dimensions of the `223` tracked dimensions (`dim-4..5, 32, 64, 77, 128, 165..166, 168, 176, 192, 200, 224`; `1` of the `21` — `sean-regents`'s `dim-77` `e56d8fa6` — had `created_at 2026-12-27T04:35:40Z` prior to `edition-024`'s capture and cleared evaluation afterward), all evaluated under `f07becf105` (`1,183` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-27T10:14:01Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`20` new non-dominated points** (`1` same-window `pnguyen2026` arrival `e9f1ce7d` on `dim-4` was strictly dominated `22` minutes later by `cdf4c073`) against **`5` prior ND demotions** (`be4dc2a5` on `dim-4`, `0bd169c1` on `dim-5`, `8331a7c9` on `dim-32`, `05438b39` on `dim-64`, and `775a432d` on `dim-77`; `+15` net frontier growth: `1,752 -> 1,767` ND), tightening `#1` best `gamma` on **`9`** distinct tracks (`7` `hashsmasher420`, `2` `sean-regents`) and replacing `#1` at tied `gamma` with `2.84×` lower `W` on `dim-5`:

- **Wave-12A (`BKZ-165`, `7` tracks) & Wave-13 PLZ (`BKZ-167`, `5` tracks) high-dim `#1` leap ([`3fd4a899`](../submissions/3fd4a899.md), `hashsmasher420`, `12` ND / `7` `#1`s; open formal Yukon attribution gaps disclosed):**
  - Wave-12A (`2^44` precision tier + `DW5` single-`h2` Bellman–Farkas DP): `dim-165` `44bcb8c6` (`T = 2` single-block HKZ, `4.449345`, `-9.88%` and **`152.77×` lower `W`** vs `4364906b`) and `dim-166` `6d34cf25` (`BKZ-165`, `4.534414`, `-9.56%`), plus `5` `BKZ-165` landmarks (`dim-168` `c1a302a6`, `dim-176` `b9fd6384`, `dim-192` `65288cd6`, `dim-200` `f0bfbd7d`, `dim-224` `dba06c12`) that stay `pareto-frontier` on `768`-bit smaller `S` behind Wave-13 PLZ.
  - Wave-13 PLZ (`BKZ-167`, piecewise-linear-in-`(P, z)` + `lov16`-aligned `Z`-lattice DP): `dim-168` `b13ddab6` (`4.560027`, **`-11.71%`** vs Wave-9), `dim-176` `8aa660c3` (`5.191622`, **`-9.69%`**), `dim-192` `c7ce1fc5` (`6.343570`, **`-7.69%`**), `dim-200` `dd7f6fe4` (`6.900619`, **`-7.14%`**), and `dim-224` `3fd4a899` (`8.594632`, **`-6.53%`**). All `7` prior Wave-9 `BKZ-158` points stay `pareto-frontier` on `1,472,768`-bit smaller `S`.
- **`sean-regents` `Joint-DZ` `#1` recaptures & `dim-77` `GDZ-Lat` advance ([`53264130`](../submissions/53264130.md)):**
  - `dim-32` `15872c50` (`Joint-DZ K = 83`, `2.210783`, `-0.0415%`, strictly dominating `hashsmasher420`'s `8331a7c9` at identical `W, S, program_sha256`); `dim-64` `53264130` (`SlideDual-64` + `Joint-DZ K = 143`, `2.9308114`, `-0.0144%`, strictly dominating `hashsmasher420`'s `05438b39`); `dim-77` `e56d8fa6` (`GDZ-Lat`, `3.202368`, strictly dominating own `775a432d` while staying ND on `50,069×` smaller `S` than `ed3e3c0a`).
- **Low-dim exact-cycle & compact `dim-128` advances ([`8462d162`](../submissions/8462d162.md)):**
  - `pnguyen2026` `dim-5` `8462d162` (`W = 1,420,670,877,345`, `S = 100,992`, `gamma = 12311444133449163/10^16`) strictly dominated `hashsmasher420`'s `#1` `0bd169c1` by **`2.84×` lower `W`** on the identical `fb0c81d28877` binary; on `dim-4`, `cdf4c073` and exact metric tie `8de1784d` (`W = 912,761`, `S = 31,328`, `gamma = 2677856359996299/2^51`) strictly dominated `be4dc2a5` and same-window `e9f1ce7d` (while `2e4e02b5` stays `#1` in exact rational `gamma` by `1.49 × 10^-16`).
  - `benbuschmann` added two compact `dim-128` `pareto-frontier` corners: `87a243ce` (`sd32-dim128-leg54`, `W = 9.007 × 10^38`, `S = 12.72 Mb`, `gamma = 27.490872`) and `20115c98` (`lll128-single976`, `W = 3.944 × 10^14`, `S = 4.03 Mb`, `gamma = 27,238`).
- **Frontier distribution across the `223` tracked dimensions (`1,767` non-dominated points):** `hashsmasher420` (`460`), `blocksek` (`225`), `Gajesh2007` (`209`), `sean-regents` (`208`), `grittygrease` (`196`), `benbuschmann` (`189`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `460` frontier points (`26.0%` of the `223`-track frontier; `54.8%` of its `839` accepted submissions, `379` dominated).
- **Bitcoin timestamp anchor status:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-024` (`12901e13...`, pending `b877170c...`) at `2026-12-27T10:15:06Z` into `anchors` statement `11daeb2c...` naming Bitcoin heights `981802`/`981803` (commit `9126399f`, `hub-check` CI run `52093469841` green). Because that refresher's single-call Electrum fetch is capped at `2,016` headers (`979776..981791`), `commons verify` on this local reader currently returns `unknown-height` for `11daeb2c...` (whereas any reader syncing paginated headers past `981803` can verify it locally; `edition-001`–`023` remain locally Bitcoin-verified).


---

## Edition 26 — `sean-regents` `6`-Track `#1` Recapture (`dim-132` `GDZ-Lat`, `dim-50/56` Compact `Joint-DZ`, `dim-58..60` `GDZ-Lat`) & `pnguyen2026` `dim-5` `110.40×` Cycle Cut (`+9` Accepted, `2,894 -> 2,903`, `2026-12-27`)

Between `edition-025` (`2026-12-27T10:43:30Z`) and `edition-026` (`2026-12-27T16:43:11Z`), **`9`** additional accepted submissions landed across `8` distinct dimensions of the `223` tracked dimensions (`dim-5, 50, 56, 58..60, 128, 132`), all evaluated under `f07becf105` (`1,192` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-27T15:38:38Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`8` new non-dominated points** (`1` same-window `pnguyen2026` arrival `d8b9b54d` on `dim-5` was strictly dominated `1h53m` later by `e4d56d92`) against **`7` prior ND demotions** (`96b921a3` on `dim-50`, `169c51a6` on `dim-56`, `92d2bc9b` on `dim-58`, `357bf019` on `dim-59`, `56a524eb` on `dim-60`, and both `6cec8fbf` and `8918d4aa` on `dim-132`; `+1` net frontier growth: `1,767 -> 1,768` ND), tightening `#1` best `gamma` on **`6`** distinct tracks (all `6` `sean-regents`) and cutting `W` by **`110.40×`** at tied `#1` `gamma` on `dim-5`:

- **`sean-regents` `6`-track `#1` recapture ([`d778a70d`](../submissions/d778a70d.md), `7` prior ND demotions):**
  - `dim-132` `d778a70d` (`SlideDual-132` + `K = 127` `GDZ-Lat`, `gamma = 4.010473`, `W = 2.867 × 10^71`, `S = 81,190,496` bits): strictly dominates own shared-binary `6cec8fbf` (`4.068272`) on `gamma` alone and `hashsmasher420`'s Wave-9 `#1` `8918d4aa` (`4.010968`) on all three axes (`1.53×` lower `W`, **`29,278×` smaller `S`**).
  - `dim-50` `0aa13367` (`2.6448200`, `S = 1,882,912`) and `dim-56` `43bffbd3` (`2.7734551`, `S = 2,164,576`): compact `SlideDual-64` (`6ad0fe1b3c37`, `W = 7.138 × 10^37`) + `Joint-DZ` strictly dominating `hashsmasher420`'s `96b921a3` and `169c51a6` on all three axes (`8.12×` lower `W`, `39.0%–42.3%` smaller `S`).
  - `dim-58` `8b0431a7` (`2.814303`), `dim-59` `70ecbbcf` (`2.834286`), and `dim-60` `20fe7308` (`2.854387`): degree-95 `GDZ-Lat` recaptures strictly dominating `92d2bc9b`, `357bf019`, and `56a524eb` at identical `(W, S, program_sha256)`.
- **`pnguyen2026` `dim-5` `110.40×` cycle cut & `benbuschmann` `dim-128` corner ([`e4d56d92`](../submissions/e4d56d92.md)):**
  - `pnguyen2026` landed incremental Bareiss `d8b9b54d` (`W = 327.9B`) followed by `3/4`-LLL `e4d56d92` (`W = 12,868,122,197`, `S = 102,176`, exact tied `#1` `gamma = 12311444133449163/10^16`), strictly dominating `d8b9b54d` (`25.48×` lower `W`) and cutting `W` **`110.40×`** below `8462d162` (which remains `pareto-frontier` on `1,184`-bit smaller `S = 100,992`).
  - `benbuschmann` added `dim-128` compact low-space corner `31769c7c` (`delta976`, `W = 2.712 × 10^14`, `S = 3,959,584` bits, `gamma = 37,023`).
- **Frontier distribution across the `223` tracked dimensions (`1,768` non-dominated points):** `hashsmasher420` (`454`), `blocksek` (`225`), `sean-regents` (`213`), `Gajesh2007` (`209`), `grittygrease` (`196`), `benbuschmann` (`190`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `454` frontier points (`25.7%` of the `223`-track frontier; `54.1%` of its `839` accepted submissions, `385` dominated).
- **Bitcoin timestamp anchor status:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-025` (`f6bfc3f1...`, pending `30cae350...`) at `2026-12-27T16:17:20Z` into `anchors` statement `60a0e4cd...` naming Bitcoin height `981830` across all three calendars (commit `8ce09a05`, `hub-check` CI run `52136405675` green). Because that refresher's single-call Electrum fetch remains capped at `2,016` headers (`979776..981791`), `commons verify` on this local reader currently returns `exit 3` (`unknown-height`) for both `edition-024` (`11daeb2c...`, heights `981802/981803`) and `edition-025` (`60a0e4cd...`, height `981830`), whereas any reader syncing paginated headers past `981830` can verify them locally (`edition-001`–`023` remain locally Bitcoin-verified).


---

## Edition 27 — `pnguyen2026` Persistent-Cache `dim-5`/`dim-6` Exact-SVP Pair (`253.98×` `dim-6` `W` Cut), `sean-regents` `dim-61` `#1` Recapture, `tlepoint` `dim-32` AEPS25 Corner, & `benbuschmann` `dim-128` Corner (`+5` Accepted, `2,903 -> 2,908`, `2026-12-27`)

Between `edition-026` (`2026-12-27T16:43:11Z`) and `edition-027` (`2026-12-27T22:44:05Z`), **`5`** additional accepted submissions landed across `5` distinct dimensions of the `223` tracked dimensions (`dim-5, 6, 32, 61, 128`), all evaluated under `f07becf105` (`1,197` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-27T22:31:24Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `28` solvers and producing **`5` new non-dominated points** (`0` dominated new arrivals) against **`1` prior ND demotion** (`fe17c3cf` on `dim-61`; `+4` net frontier growth: `1,768 -> 1,772` ND), tightening `#1` best `gamma` on **`1`** track (`dim-61`, `sean-regents`) and cutting lowest-`W` cycles at tied `#1` `gamma` on both `dim-5` (`1.64×`) and `dim-6` (`253.98×`):

- **`pnguyen2026` persistent integral Bareiss cache exact-SVP pair ([`ef526410`](../submissions/ef526410.md)):**
  - `dim-5` `ef526410` (`W = 7,836,003,186`, `S = 102,272`, exact tied `#1` `gamma = 12311444133449163/10^16`): cuts `W` `1.64×` below `e4d56d92` (`+96` bits `S`) and **`181.30×`** below `8462d162`, creating a **3-way exact `#1` `gamma` tie** on `dim-5`.
  - `dim-6` `331937c1` (`W = 32,881,772,946`, `S = 107,264`, exact tied `#1` `gamma = 12904907420478493/10^16`): shares the identical `7,744`-byte RV64IM binary (`01b48b7e4572`) with `ef526410` and cuts `W` **`253.98×`** below `hashsmasher420`'s `00a393cd` (`+1,280` bits `S`), creating a **2-way exact `#1` `gamma` tie** on `dim-6`.
- **`sean-regents` `dim-61` `#1` recapture, `tlepoint` `dim-32` AEPS25 corner, & `benbuschmann` `dim-128` corner ([`b244f04d`](../submissions/b244f04d.md)):**
  - `dim-61` `b244f04d` (`sean-regents`, `gamma = 2.874493`, `-0.000334`): degree-95 `GDZ-Lat` strictly dominating `hashsmasher420`'s `fe17c3cf` (`2.874827`) at identical `(W, S, program_sha256 02c8ce8e7961)`.
  - `dim-32` `88bb1862` (`tlepoint`, `W = 9.9 × 10^19`, `S = 1,852,192`, `gamma = 4.571`): recursive AEPS25 interior corner sharing `program_sha256 93324a5873ec` with `Hyphenated-Name`'s `dim-33` `9dd42cac`, sitting between `254bae77` (`3.34`) and `4ce2cff4` (`9.70`).
  - `dim-128` `b22e5a27` (`benbuschmann`, `tightchol65-inc6`, `W = 2.436 × 10^14`, `S = 3,959,584`, `gamma = 40,737`): `-10.17%` `W` at identical `S` vs `31769c7c`.
- **Frontier distribution across the `223` tracked dimensions (`1,772` non-dominated points):** `hashsmasher420` (`453`), `blocksek` (`225`), `sean-regents` (`214`), `Gajesh2007` (`209`), `grittygrease` (`196`), `benbuschmann` (`191`), `Holindauer` (`82`), and `yudduy` (`60`). `hashsmasher420` holds `453` frontier points (`25.6%` of the `223`-track frontier; `54.0%` of its `839` accepted submissions, `386` dominated).
- **Bitcoin timestamp anchor status:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-026` (`016b53ab...`, pending `23f725e1...`) at `2026-12-27T22:50:16Z` into `anchors` statement `d033672d...` naming Bitcoin heights `981876`/`981877` across all three calendars (commit `f7fc8b8f`, `hub-check` CI run `52183780212` green). Because that refresher's single-call Electrum fetch remains capped at `2,016` headers (`979776..981791`), `commons verify` on this local reader currently returns `exit 3` (`unknown-height`) for `edition-024` (`11daeb2c...`, `981802/981803`), `edition-025` (`60a0e4cd...`, `981830`), and `edition-026` (`d033672d...`, `981876/981877`), whereas any reader syncing paginated headers past `981877` can verify them locally (`edition-001`–`023` remain locally Bitcoin-verified).


---

## Edition 28 — `dim-128` `#1` Recapture (`3.951716`), `53`-Track `dim-9..64` Codex Joint-DZ Sweep, `pnguyen2026` `dim-7/8/24` Exact-SVP Wave, `sean-regents` `dim-62/63/78..80` Recaptures, & `2` New Solvers (`+87` Accepted, `2,908 -> 2,995`, `2026-12-28`)

Between `edition-027` (`2026-12-27T22:44:05Z`) and `edition-028` (`2026-12-28T21:14:09Z`), **`87`** newly accepted/listed submissions landed across `62` distinct dimensions of the `223` tracked dimensions (including `3` `sean-regents` submissions — `dim-63` `4ca39ede`, `dim-79` `d74a4b8a`, and `dim-80` `8540c7d1` — whose `created_at` preceded `2026-12-27T22:44:05Z` and completed evaluation afterward, so filtering by `created_at > 2026-12-27T22:44:05Z` yields `84` of the `87`), all evaluated under `f07becf105` (`1,284` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-28T21:00:10Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), welcoming **`2` new solvers** (`GumbiiDigital`, `Phoenix0075` -> **`30` solvers** total), producing **`72` new non-dominated points** (`15` dominated same-window arrivals) against **`68` prior ND demotions** (`+4` net frontier growth: `1,772 -> 1,776` ND), and tightening `#1` best `gamma` on **`61` tracks** (`54` `hashsmasher420`, `5` `sean-regents`, `2` `pnguyen2026`), plus a sole-`#1` `W`-cut dominance on `dim-24`:

- **`hashsmasher420` `dim-128` `#1` recapture ([`2d077af8`](../submissions/2d077af8.md)):** Wave-9 v4 + `K = 367` Cohn–Elkies `d = 128` reclaims `dim-128` `#1` at **`3.951716`** (`-0.0012064` vs `2da04185` and `7.18×` lower `W`, strictly dominating `7e8dcf72`; `2da04185` remains ND on `31,027×` smaller `S`).
- **`hashsmasher420` `53`-track `dim-9..64` Codex Joint-DZ & Zubrilina parity-coset sweep ([`c5c9d157`](../submissions/c5c9d157.md)):** Tightens `#1` `gamma` across `dim-9..16` (`3e6d5dfa4a75`, `8` tracks), `dim-17..23, 25..32` (`7c701559ab77`, `15` active `#1`s + `13` earlier dominated same-window overlays; `dim-32` `a47f336b` `2.2104669`), `dim-33..36` (`eb954d26cf29`, `4` tracks), `dim-37..40` (`02c8ce8e7961`, `4` tracks), and `dim-41..61, 64` (`6ad0fe1b3c37`, `22` active `#1`s; `dim-48` `bb791f0f` `2.6013718`, `dim-64` `c5c9d157` `2.9307264`).
- **`pnguyen2026` exact-SVP wave ([`272a4248`](../submissions/272a4248.md)):** Captures `dim-7` `#1` (`272a4248`, `1.3538087014050398`, `49.56×` lower `W` vs `5a5a1e51`), `dim-8` `#1` pair (`6a8f2dcc` & two-stage `11e66681` at `1.4142136878845432`, up to **`55.97×` lower `W`** vs `e074db1a`), and `dim-24` proof-only dominance (`8479e5b3`, `-4.30%` `W` strictly dominating `fa2ad286` at identical `S` and `#1` `gamma`).
- **`sean-regents` `5`-track `#1` recaptures ([`952601f5`](../submissions/952601f5.md)):** Captures `dim-62` (`286b40bc`, `2.8928084`, beating same-window `668c8a2e`) and `dim-63` (`4ca39ede`, `2.9118910`) via Compact `SlideDual-64` + `Joint-DZ`, plus `dim-78/79/80` (`952601f5` `3.186551`, `d74a4b8a` `3.203813`, `8540c7d1` `3.221162`) porting `2da04185`'s `2046/2047` binary to strictly dominate Wave-9 on all three axes (`> 3.8 × 10^6×` lower `W`, `> 43,500×` smaller `S`).
- **Compact-space interior & new solvers ([`5afa08b4`](../submissions/5afa08b4.md), [`90244162`](../submissions/90244162.md)):** `benbuschmann` adds `4` non-dominated unique-binary `dim-128` corners (`5afa08b4` [which strictly dominates own `edition-027` `b22e5a27`], `e269c00b`, `291a8cb6`, and `eb13bd4f`); `tlepoint` adds `dim-64` (`45412680`) and `dim-128` (`7de76302`) 1-step prefix AEPS25 corners; new solvers `Phoenix0075` (`dim-64` `90244162`, `W = 453, S = 272,896`, strictly dominating `d4f9d833` and same-window `d65c214a`) and `GumbiiDigital` (`dim-37` `db90e276`, `dim-48` `578b53e3` dominating `2d2a44cb`, `dim-64` `d65c214a`) enter Regime A.
- **Frontier distribution across the `223` tracked dimensions (`1,776` non-dominated points):** `hashsmasher420` (`481`), `blocksek` (`225`), `Gajesh2007` (`209`), `benbuschmann` (`194`), `grittygrease` (`193`), `sean-regents` (`188`), `Holindauer` (`81`), and `yudduy` (`60`). `hashsmasher420` holds `481` frontier points (`27.1%` of the `223`-track frontier; `53.0%` of its `907` accepted submissions, `426` dominated).
- **Bitcoin timestamp anchor status:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-027` (`c74c1ea3...`, pending `2c21e565...`) at `2026-12-28T04:15:12Z` into `anchors` statement `d3e227fa...` naming Bitcoin heights `981928, 981908, 981908` across all three calendars (commit `cd92bb7c`, `hub-check` CI run `52222766035` green). Local SPV header sync remains capped at `2,016` headers (`979776..981791`), so `commons verify` on `edition-024`–`027` upgraded anchors returns `exit 3` (`unknown-height`) locally until readers sync paginated headers past `981928` (`edition-001`–`023` remain locally Bitcoin-verified).


---

## Edition 29 — `3,001` Accepted Submissions Crossed, Wave-14 5-Level `BKZ-168` `dim-168..224` `#1` Breakthrough (`5` `#1`s), & `benbuschmann` `dim-128` `dBKZ-24` Corner (`+6` Accepted, `2,995 -> 3,001`, `2026-12-29`)

Between `edition-028` (`2026-12-28T21:14:09Z`) and `edition-029` (`2026-12-29T04:45:08Z`), **`6`** newly accepted/listed submissions landed across `6` distinct dimensions (`dim-128, 168, 176, 192, 200, 224`) of the `223` tracked dimensions — pushing the `223`-track total past `3,000` acceptances to **`3,001`** — all evaluated under `f07becf105` (`1,290` total rows on `f07becf105`, `2026-12-21T20:53:32Z..2026-12-29T00:50:24Z`, alongside `1,406` on `be911ca` and `305` on `16065ff4`), keeping `30` solvers unchanged, producing **`6` new non-dominated points** (`0` dominated arrivals, **`0` prior ND demotions**; `+6` net frontier growth: `1,776 -> 1,782` ND), and tightening `#1` best `gamma` on **`5` high-dimensional landmark tracks**:

- **`hashsmasher420` Wave-14 5-Level `BKZ-168` (`45/90/114/130 -> 168`) breakthrough ([`a9e97412`](../submissions/a9e97412.md)):** Tightens `#1` tightest `gamma` across all five tracked Wave-13 PLZ dimensions: `dim-168` `18f87bd9` (`T = 2`, unique `d66e286f6abc`, **`4.465950`**, `-2.06%` and **`99.23×` lower `W`** vs `b13ddab6`), `dim-176` `05375a14` (`5.103621`, `-1.70%`), `dim-192` `94d84c09` (`6.254971`, `-1.40%`), `dim-200` `70ebeef6` (`6.809200`, `-1.32%`), and `dim-224` `a9e97412` (**`8.487402`**, `-1.25%` vs `3fd4a899`, `25.04%` of `2^256`). Because Wave-14 adds `+576` bits of peak space `S` (`8,599 -> 8,617` RV64IM words), all five overtaken Wave-13 PLZ records remain `pareto-frontier` (`Former #1` propagated in [`submissions/3fd4a899.md`](../submissions/3fd4a899.md) and [`data/submissions.json`](../data/submissions.json)).
- **`benbuschmann` `dim-128` `dBKZ-24` interior corner ([`e9517793`](../submissions/e9517793.md)):** Unique binary `573e9cd41a0a` (`dim128-dbkz24-k24lw19-r128`, `W = 2.322 × 10^29`, `S = 11,707,168`, `gamma = 46.234854`) inserts a non-dominated interior tradeoff between `291a8cb6` and `eb13bd4f` (`0` prior ND demotions).
- **Frontier distribution across the `223` tracked dimensions (`1,782` non-dominated points):** `hashsmasher420` (`486`), `blocksek` (`225`), `Gajesh2007` (`209`), `benbuschmann` (`195`), `grittygrease` (`193`), `sean-regents` (`188`), `Holindauer` (`81`), and `yudduy` (`60`). `hashsmasher420` holds `486` frontier points (`27.3%` of the `223`-track frontier; `53.3%` of its `912` accepted submissions, `426` dominated).
- **Bitcoin timestamp anchor status:** Preserved `com.user.hermite-anchor-refresh` automatically upgraded `edition-028` (`72bc4fe0...`, pending `a384a39b...`) at `2026-12-29T04:15:09Z` into `anchors` statement `92059729...` naming Bitcoin heights `982094, 982068, 982068` across all three calendars (commit `67159bdb`, `hub-check` CI run `52447306182` green). Local SPV header sync remains capped at `2,016` headers (`979776..981791`), so `commons verify` on `edition-024`–`028` upgraded anchors returns `exit 3` (`unknown-height`) locally until readers sync paginated headers past `982094` (`edition-001`–`023` remain locally Bitcoin-verified).
