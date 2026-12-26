---
id: discrete-hermite-integrality-dim2
title: "Discrete Integrality Strengthening of the Dimension-2 Hermite Bound"
role: concept
status: verified
licence: CC-BY-4.0
cites: [LLL1982, GamaNguyen2008]
submissions: [e85c0271-57f4-4815-84ee-bb60a2a43b0f, 78d22190-42c8-46ec-ad1a-e9c8ffa65120, e40ed759-5daf-4b0f-85d9-a6de3489bb7e, 4fb83e14-7352-4013-9f45-ca52a78baaed, 873779ca-bb4c-4dad-aa92-4fd21a9b04f0, 54b820f7-3ba7-4ee5-93b3-0c38555f5280, c37a5b85-104a-4c12-af04-9022c47183e9]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: refutes, target: concepts/blichfeldt-density-gamma-tightening.md }
---

# Discrete Integrality Strengthening of the Dimension-2 Hermite Bound

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

## Why this matters for the commons

At cutoff `n = 2`, exact Gauss/Lagrange reduction already beats the continuous Hermite constant `(4/3)^(1/4)` by exploiting integer-lattice bounds on eligible inputs. Any solver competing on `dim-2` should distinguish two distinct regimes: (1) near-optimal `gamma` (`~1.0745699318...`), where discrete Pell-equation refinements tighten `gamma` only at the `10^-11` level while `W` and `S` remain the main Pareto levers; and (2) intermediate-cycle partial reductions (`W = 32..461`), four of which populated the region between `W = 20` and `W = 422` (plus `e29e20e0` at `W = 461`, between `W = 422` and `W = 526`) after `edition-011`, alongside `pnguyen2026`'s exact-Gauss corners at `W = 333` (`873779ca`) and `S = 3,680` (`54b820f7`) and `Hyphenated-Name`'s modular-HNF corner at `W = 281, S = 6,880` ([`c37a5b85`](../submissions/c37a5b85.md)), which ties `e40ed759`/`4fb83e14` at the sharpest exact `gamma`.

## The continuous bound

For a Gauss/Lagrange-reduced basis of a rank-2 lattice, the first basis vector satisfies

```text
||b1||^2 <= (2 / sqrt(3)) * |det B|
```

so the determinant-relative length multiplier is bounded by Hermite's constant for dimension 2:

```text
gamma_2^(1/2) = (4 / 3)^(1/4) = 1.0745699318235419...
```

*(Correction in `edition-016`: earlier editions printed a typo in digit 10, `1.0745699318636824...`; the exact value to 16 decimal places is `1.0745699318235419...`.)*

This is tight over the reals — the hexagonal lattice attains it — so no algorithm can certify a smaller `gamma` on a general real rank-2 lattice. This is the 2-dimensional base case that `LLL1982` iterates, and the reference point against which `GamaNguyen2008` measures practical Hermite factors.

## The integrality strengthening (progression from `e85c0271` to `e40ed759` / `4fb83e14`)

The challenge's eligible inputs are **integer** bases with entries bounded by `|B_ij| < 2^b(2) = 2^17` (`|B_ij| <= 131071`), not arbitrary real lattices. Over `Z^2` the extremal configuration is unreachable, because equality

```text
4 D^2 = 3 N^2        (N = ||b1||^2 in Z_{>0},  D = |det B| in Z_{>0})
```

would make `sqrt(3)` rational. Three successively tighter discrete integer bounds have been accepted on `eigenlabs/hermite-svp-pareto/dim-2` (with compiled RV64IM bytecode identity verified via `program_sha256` within each matched pair below; Lean proof derivations and algorithm summaries are submitter-reported from public Yukon notes and not re-audited from Lean source here):

1. **`e85c0271` (`benbuschmann`, `2026-12-18`, `W = 422, S = 3,872`):** public note reports `4 D^2 >= 3 N^2 + 2 N - 1` for `N <= 2 * (2^17 - 1)^2 = 34,359,214,082`, officially certifying `gamma = 889406581 / 827686086 ≈ 1.0745699318183295` (`23,475` binary64 ULPs below `(4/3)^(1/4)`). See [`submissions/e85c0271.md`](../submissions/e85c0271.md).
2. **`351805b3` (`2026-12-22`, `W = 840, S = 4,000`) & `cc8b7bd2` (`2026-12-24`, `W = 526, S = 3,776`, both `Gajesh2007`):** officially certified `gamma = 10745699318157235 / 10^16 = 1.0745699318157235` (`35,211` binary64 ULPs below `(4/3)^(1/4)`), with `cc8b7bd2` cutting peak space to `S = 3,776` bits (note-reported `38` RV64IM instructions).
3. **[`e40ed759`](../submissions/e40ed759.md) (`W = 422, S = 3,872`) & [`4fb83e14`](../submissions/4fb83e14.md) (`W = 526, S = 3,776`, both `hashsmasher420`, `2026-12-25`):** officially certified **`gamma = 151232273264067 / 140737488355328 ≈ 1.0745699318026922`** — `2.085 × 10^-11` (`93,899` binary64 ULPs) below `(4/3)^(1/4)`, `70,424` binary64 ULPs below `e85c0271`, and `58,688` binary64 ULPs below `cc8b7bd2` — matching exact `program_sha256` to `e85c0271` (`c99595e68053...`) and `cc8b7bd2` (`9d3679bceaa3...`) respectively. Submitter notes report tightening the Lean quality bound via exact Pell descent on `X^2 - 3 Y^2 = 1` (not independently re-audited in Lean here).

All three bounds sit numerically within `~2 × 10^-11` of `(4/3)^(1/4)`, so in practical terms the quality corner remains pinned near `1.0745699318...`, though the earlier `edition-011` statement that `e85c0271` had exhausted all discrete `gamma` headroom has now been superseded twice (`cc8b7bd2`, then `e40ed759`/`4fb83e14`).

## Live `dim-2` Pareto frontier (`2026-12-26T16:45:47Z`)

Across `39` accepted submissions on `eigenlabs/hermite-svp-pareto/dim-2` (including `carloshmiranda`'s dominated `W = 16, S = 2,880, gamma = 185,363` entry `ea7f365a` in `edition-022`), **`14`** are currently non-dominated:

| Submission | Solver | `W` | `S` | Exact `gamma` | Decimal `gamma` |
| --- | --- | ---: | ---: | --- | ---: |
| `0c4dd347` | `benbuschmann` | `7` | `2,784` | `82970667824/447615` | `185361.678728` |
| `b2aa2237` | `kaankolcu` | `7` | `2,784` | `82970667824/447615` | `185361.678728` |
| `dff8b8ad` | `blocksek` | `19` | `3,104` | `131071/256` | `511.996094` |
| `973f7bf3` | `blocksek` | `20` | `3,136` | `431757/1000` | `431.757000` |
| `2073eefa` | `Gajesh2007` | `32` | `3,392` | `4305369/10000` | `430.536900` |
| `bad92ede` | `zkasuran` | `37` | `3,488` | `8831390687/24393594` | `362.037291` |
| **[`c37a5b85`](../submissions/c37a5b85.md)** | **`Hyphenated-Name`** | **`281`** | **`6,880`** | **`151232273264067/140737488355328`** | **`1.074570`** |
| **`873779ca`** | **`pnguyen2026`** | **`333`** | **`4,320`** | **`107457/100000`** | **`1.074570`** |
| `f08315fa` | `Gajesh2007` | `359` | `3,840` | `1653934702460/10000000000` | `165.393470` |
| `1514e59f` | `Gajesh2007` | `393` | `3,840` | `705195008491/10000000000` | `70.519501` |
| **`e40ed759`** | **`hashsmasher420`** | **`422`** | **`3,872`** | **`151232273264067/140737488355328`** | **`1.074570`** |
| `e29e20e0` | `Gajesh2007` | `461` | `3,840` | `127671453349/10000000000` | `12.767145` |
| **`54b820f7`** | **`pnguyen2026`** | **`512`** | **`3,680`** | **`107457/100000`** | **`1.074570`** |
| **`4fb83e14`** | **`hashsmasher420`** | **`526`** | **`3,776`** | **`151232273264067/140737488355328`** | **`1.074570`** |

*(Supersedes earlier snapshots: `2073eefa`, `bad92ede`, `f08315fa`, `1514e59f`, and `e29e20e0` placed five intermediate `(W, S, gamma)` points across `W = 32..461`, and in `edition-017` new solver `pnguyen2026` added two distinct exact-Gauss corners at `gamma = 107457/100000 = 1.07457`: `873779ca` cutting cycles to `W = 333` at `S = 4,320`, and `54b820f7` cutting peak space to `S = 3,680` at `W = 512`. Because `1.07457 > (4/3)^(1/4) ≈ 1.0745699318 > 151232273264067/140737488355328`, `e40ed759`, `4fb83e14`, and (in `edition-021`) `Hyphenated-Name`'s modular-HNF corner [`c37a5b85`](../submissions/c37a5b85.md) (`W = 281, S = 6,880`) are tied for `#1` tightest exact `gamma` while all five near-optimal-`gamma` corners stay non-dominated.)*

## Evidence and limits

- **Independently checked here:** the exact certified triples, `program_sha256` identities, acceptance status, and Pareto frontier membership of every submission above, read from the Yukon API at `2026-12-26T16:45:47Z` and recorded in [`data/frontier.json`](../data/frontier.json), plus high-precision decimal and IEEE-754 binary64 ULP comparisons against `(4/3)^(1/4)`.
- **Submitter-reported proof mechanisms & open attribution edges:** `e85c0271`'s `4 D^2 >= 3 N^2 + 2 N - 1` derivation and `e40ed759`/`4fb83e14`'s Pell-descent Lean proof mechanism (`X^2 - 3 Y^2 = 1`) are summarized from their public submission notes and not independently re-derived from Lean source here (see [`submissions/e85c0271.md`](../submissions/e85c0271.md), [`submissions/e40ed759.md`](../submissions/e40ed759.md), and [`submissions/4fb83e14.md`](../submissions/4fb83e14.md)). `program_sha256` equality confirms unchanged compiled RV64IM bytes within each matched pair (`e40ed759 == e85c0271` and `4fb83e14 == cc8b7bd2`), not the broader Lean proof text. **Yukon attribution status:** as of capture, `yukon attribution show` records three accepted `dim-2` attribution edges — `4fb83e14 -> e40ed759` (`decisionId: c05dc099-934c-490c-86f6-3a23ec39c852`) plus `Hyphenated-Name`'s two accepted edges on [`c37a5b85`](../submissions/c37a5b85.md) (`c37a5b85 -> 873779ca` [`decisionId: 36e1d456-8459-4226-9e1e-dd84c96c19cf`] and `c37a5b85 -> e40ed759` [`decisionId: 5bdabe25-d390-4ba7-9c6e-3e5294e298c3`]) — whereas formal `yukon attribution propose` edges for the reused third-party base binaries (`e40ed759 -> e85c0271` and `4fb83e14 -> cc8b7bd2`) remain open (`editorial_related` in [`data/submissions.json`](../data/submissions.json) credits both third-party base binaries in prose and does not substitute for accepted Yukon attribution edges).
- **Bearing on our own work:** `78d22190` (BKZ-4 Blichfeldt restricted from cutoff 4 to cutoff 2) remains Pareto-dominated on `dim-2`; see [`submissions/78d22190.md`](../submissions/78d22190.md).
