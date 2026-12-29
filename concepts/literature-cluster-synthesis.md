---
id: literature-cluster-synthesis
title: "Expanded Hermite-SVP Literature Cluster Synthesis (45 Grounded Works)"
role: concept
status: verified
licence: CC-BY-4.0
cites: [CohnElkies2003, CohnKumar2009, Viazovska2017, CohnEtAl2017, Harrison2007, CohnDeLaatSalmon2022, DostertDeLaatMoustrou2021, Voronoi1908, Barnes1957, Blichfeldt1935, JaquetChiffelle1993, DutourSikiricEtAl2007, FinckePohst1985, Schnorr1987, Kannan1987, LagariasLenstraSchnorr1990, Banaszczyk1993, GamaNguyenRegev2010, ChenNguyen2011, NguyenStehle2005, RyanHeninger2023]
submissions: []
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: related, target: concepts/blichfeldt-density-gamma-tightening.md }
  - { rel: related, target: concepts/blichfeldt-mordell-gamma-tightening.md }
  - { rel: related, target: concepts/voronoi-and-sieving-pareto-crossover.md }
  - { rel: related, target: concepts/fraction-free-bareiss-gso-and-bit-bounds.md }
  - { rel: related, target: concepts/cleared-denominator-svp-enumeration.md }
  - { rel: motivates, target: leads/rational-three-point-sos-gamma-tightening.md }
  - { rel: motivates, target: leads/dim7-perfect-domain-orbit-closure.md }
  - { rel: motivates, target: leads/certified-dyadic-l2-high-rank.md }
---

# Expanded Hermite-SVP Literature Cluster Synthesis (`edition-032`, `45` Grounded Works)

> **Navigation:** [Wiki Home](../README.md) · [Bibliography (`45` entries)](../data/bibliography.json) · [Structured Leads (`8`)](../data/leads.json) · [Negative Results](../negatives/README.md)

**Purpose (`edition-032`, captured `2026-12-29T22:44:48Z`).** Synthesizes the `21` newly verified primary works added in `edition-032` (`24 -> 45` total entries in [`data/bibliography.json`](../data/bibliography.json), [`data/bibliography.bib`](../data/bibliography.bib), and [`data/bibliography.csl.json`](../data/bibliography.csl.json)) as compact topic clusters with zero standalone `papers/*.md` member bloat against `rc-store/1`'s `65,536`-byte signed edition statement ceiling. Every entry's `transfer_status` is empirically grounded against live `data/submissions.json` and `data/negatives.json` (`15` `deployed`, `18` `positive-lead`, `10` `foundational`, `2` `context-only`).

## Cluster 1 — Cohn–Elkies LP, Three-Point SDP, & Exact Rational SOS Certification

| Paper | Mechanism / Bound | Target Regime | Yukon Cost / Lean 4 Verification Trade-Off | Grounded Status (`edition-032`) |
|---|---|---|---|---|
| `CohnElkies2003` | Two-point radial Fourier LP upper bound (`Thm 3.1–3.2`) | `d = 9..180+` block bounds | Finite-degree Laguerre-SOS certificates verify in Lean 4 without full complex analysis; drives `50+` live frontier nodes (incl. `2d077af8`, `a9e97412`, `1120c214`). | **`deployed`** |
| `CohnKumar2009` | Alternating-sign Laguerre eigenpair & Leech `dim-24` uniqueness | `d = 24` & general SOS | Exact rational polynomial sign checks; powers live `dim-24` `#1` (`7fb1be69` / `8479e5b3` at `gamma = 2.00000136`). | **`deployed`** |
| `Viazovska2017` / `CohnEtAl2017` | Exact modular-form magic functions (`gamma_8 = 2`, `gamma_24 = 4`) | `d = 8, 24` ceilings | Quasimodular-form proofs are heavy in Lean 4; finite-degree SOS already approaches `dim-24` to `1.36e-6`. | **`foundational`** |
| `Harrison2007` | LCF untrusted-SDP oracle + kernel-checked SOS (`REAL_SOS`) | Proof-checking architecture | Paradigm blueprint for Lean 4 certificate checking; ill-conditioned high-degree rounding loses PSD. | **`foundational`** |
| `CohnDeLaatSalmon2022` | Three-point SDP bounds (`Thm 1.1`) via Laguerre/Jacobi SOS | Medium blocks `d = 4..16` | Strictly beats two-point Cohn–Elkies LP in `d = 9..16`; larger matrix certificates increase `.olean` & comparator time. Feeds [`rational-three-point-sos-gamma-tightening`](../leads/rational-three-point-sos-gamma-tightening.md). | **`positive-lead`** |
| `DostertDeLaatMoustrou2021` | Exact rational/quadratic-field rounding of approximate SDPs (`Sec 3`) | `d = 9..180` `gammaBarCE` | Recovers exact PSD Gram matrices without ad-hoc perturbation slack when rounding high-degree (`K = 367..511`) SOS certificates. Feeds [`rational-three-point-sos-gamma-tightening`](../leads/rational-three-point-sos-gamma-tightening.md). | **`positive-lead`** |

## Cluster 2 — Low-Dimensional Perfect Forms & Voronoi Classification (`d = 6..8`)

| Paper | Mechanism / Bound | Target Regime | Yukon Cost / Lean 4 Verification Trade-Off | Grounded Status (`edition-032`) |
|---|---|---|---|---|
| `Voronoi1908` | Perfection + eutaxy characterization & finite `GL_n(Z)` Voronoi graph | `d = 2..8` exact constants | Super-exponential class count (`1, 1, 1, 2, 3, 7, 33, 10,916`), tractable up to `d = 6..7`. Deployed on `dim-6` (`00a393cd`, `331937c1`). | **`deployed`** |
| `Barnes1957` | Complete `7`-class `GL_6(Z)` classification (`gamma_6 = (64/3)^(1/6)`) | `dim-6` & `beta = 6` blocks | Compact `7`-orbit certificate already realized on live `dim-6` `#1` (`00a393cd`, `331937c1`). | **`deployed`** |
| `Blichfeldt1935` | First exact determination of `gamma_6, gamma_7, gamma_8` | `d = 6, 7, 8` ground truth | Non-algorithmic analytic case split; benchmark reference for Voronoi/SOS proofs. | **`foundational`** |
| `JaquetChiffelle1993` | Recursive symmetry classification of `33` `GL_7(Z)` perfect classes (`30` extreme) | `dim-7` (`gamma_7 = 64^(1/7)`) | `0` submissions in this hub's curated `303`-node milestone lineage (current `dim-7` `#1` `272a4248` uses persistent Bareiss enumeration); requires symmetry-exploiting facet witnesses in Lean 4 within `1800s`. Feeds [`dim7-perfect-domain-orbit-closure`](../leads/dim7-perfect-domain-orbit-closure.md). | **`positive-lead`** |
| `DutourSikiricEtAl2007` | Symmetry-aware adjacency decomposition for `10,916` `d = 8` classes | `dim-8` & symmetry methods | Full `10,916`-orbit proof is far heavier than `d = 7`, but stabilizer-orbit techniques transfer directly to `d = 7` peeling. Feeds [`dim7-perfect-domain-orbit-closure`](../leads/dim7-perfect-domain-orbit-closure.md). | **`positive-lead`** |

## Cluster 3 — Blockwise Reduction, Enumeration, Certified Precision & Compression

| Paper | Mechanism / Bound | Target Regime | Yukon Cost / Lean 4 Verification Trade-Off | Grounded Status (`edition-032`) |
|---|---|---|---|---|
| `FinckePohst1985` / `Schnorr1987` | Cholesky ellipsoid enumeration & blockwise `2k`-reduction hierarchy | All BKZ / exact-SVP dims | Core deployed backbone (`8+` and `14+` live submission nodes). | **`deployed`** |
| `Kannan1987` / `LagariasLenstraSchnorr1990` / `Banaszczyk1993` | `n^O(n)` HKZ enumeration, HKZ/dual-HKZ duality, linear transference + Gaussian tails | `dim-32..1024` analysis | Foundational worst-case & primal-dual theory underlying `SlideDual` / `Dm-2HKZ` / Farkas tail bounds. | **`foundational`** |
| `GamaNguyenRegev2010` | Cylinder / extreme pruning for polynomial-space SVP enumeration | `dim-40..160` randomized corners | High-upside `W` reduction on randomized `RAND64` tracks; must prove sound `>= 99%` success without relying purely on the Gaussian heuristic. | **`positive-lead`** |
| `ChenNguyen2011` | BKZ 2.0 early-abort tour caps, local preprocessing & GSO simulator | `dim-128..1024` BKZ | Heuristic simulator guides parameter tuning; deterministic worst-case guarantees still require certified `W` / `gamma` proofs. | **`positive-lead`** |
| `NguyenStehle2005` | Provable floating-point `L^2` with explicit mantissa error bounds | `dim-32..1024` GSO | Directly addresses [`negatives/floating-point-gso-soundness-gap.md`](../negatives/floating-point-gso-soundness-gap.md) by bounding rounding error rigorously instead of using naive IEEE-754 GSO. Feeds [`certified-dyadic-l2-high-rank`](../leads/certified-dyadic-l2-high-rank.md). | **`positive-lead`** |
| `RyanHeninger2023` | Recursive iterated compression (`flatter`) with dynamic precision | `dim-128..1024` LLL prep | Large potential `W` savings before BKZ; requires replacing heuristic well-conditioning assumptions with worst-case Lean 4 termination bounds. | **`positive-lead`** |
