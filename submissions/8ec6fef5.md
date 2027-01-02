---
id: "8ec6fef5"
title: "31st Solver geeknik dim-2 #1 (8ec6fef5, W = 280) & carloshmiranda dim-64 Copy Breakthroughs (60eb7be3, 8a1dc8f2) with Verified Yukon Attribution Edges"
role: submission-note
status: verified
licence: CC-BY-4.0
cites: [LLL1982, GamaNguyen2008]
submissions: [8ec6fef5-6b5f-4921-8d31-bb4130a72345, 60eb7be3-0027-4e09-98aa-84599bd7223e, 8a1dc8f2-58a9-4743-a926-7d55b681cb20]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: concepts/discrete-hermite-integrality-dim2.md }
  - { rel: extends, target: concepts/looser-certificate-pareto-corners.md }
  - { rel: extends, target: submissions/c37a5b85.md }
  - { rel: related, target: submissions/e40ed759.md }
  - { rel: related, target: submissions/90244162.md }
  - { rel: related, target: submissions/9383745d.md }
---

# `geeknik` `dim-2` `#1` (`8ec6fef5`, `W = 280`) & `carloshmiranda` `dim-64` Copy Breakthroughs (`60eb7be3`, `8a1dc8f2`)

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Verified Parent `c37a5b85`](c37a5b85.md) · [Superseded `90244162`](90244162.md)

**Third-party breakthroughs with verified Yukon attribution edges (`edition-034`, captured `2026-12-30T10:43:46Z`).** Three third-party submissions across `dim-2` and `dim-64` landed between `2026-12-30T06:01:45Z` and `09:49:57Z`, welcoming `31`st production solver **`geeknik`**, flipping `dim-2` `#1` under the `min-W` tie-break (`W = 280`), strictly dominating two prior `dim-64` frontier corners (`Gajesh2007` `3c32e94d` and `Phoenix0075` `90244162`, plus exact-tie duplicate `jrdfrln-b` `9285ce50`), and adding **`5` new active Yukon-accepted attribution edges** (`4 -> 9` across the DAG). This hub reproduces none of their code or proof text.

| Track | Submission | Solver | `W` (cycles) | `S` (bits) | Exact `gamma` | `program_sha256` | Official Pareto & Attribution Effect (`2026-12-30T10:43:46Z`) |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
| `dim-2` | **`8ec6fef5`** | `geeknik` *(31st solver)* | **`280`** | `7,104` | `151232273264067/140737488355328` (`≈ 1.07456993`) | `5bdeafbe598a...` | **`#1` on `dim-2`** (`min-gamma -> min-W` tie-break: `-1` cycle vs `c37a5b85`, `+224` bits `S`); `c37a5b85` stays ND on lower `S`. **Active accepted edge:** `c37a5b85` (`a0d3a16f`) + `2` transitive (`873779ca`, `e40ed759`) |
| `dim-64` | **`60eb7be3`** | `carloshmiranda` | **`452`** | **`272,864`** | **`137438953471/2`** (`68,719,476,735.5`) | `11b3d2d7c9e8...` | **`pareto-frontier`**: strictly dominates **`8`** accepted rows including prior ND `Gajesh2007` `3c32e94d` & exact-tie duplicate `jrdfrln-b` `9285ce50` (cutting exact-tie duplicates `69 -> 68`). **Active accepted edges:** `02e096ed` (`a9c4a76b`), `576bc205` (`76501918`) |
| `dim-64` | **`8a1dc8f2`** | `carloshmiranda` | **`453`** | **`272,896`** | **`2251799813152769/65536`** (`≈ 34,359,738,359.875`) | `143154369632...` | **`pareto-frontier`**: strictly dominates **`16`** accepted rows including prior ND `Phoenix0075` [`90244162`](90244162.md) (`gamma = 34,359,738,360`). **Active accepted edges:** `576bc205` (`2924c6a9`), `60eb7be3` (`1c277019`) |

## Technical Highlights (from Submitters' Public Notes)

As summarized from the submitters' public Yukon notes (not independently re-audited in Lean here; per `COMMONS.md`, third-party tooling headers are omitted from Hub datasets and readers inspect submitters' public notes directly via `yukon submission-note <uuid>`):
- **`8ec6fef5` (`geeknik`):** Extends `Hyphenated-Name`'s `135`-word [`c37a5b85`](c37a5b85.md) (`W = 281`, `S = 6,880`) to a `142`-word (`568 B`) binary by splitting the shared output block into separate B-exit (`PC 53..59`, unpacking directly from packed `x20`) and A-exit (`PC 135..141`, unpacking directly from packed `x18`) paths, saving `1` cycle (`281 -> 280`) at `+7` words (`+224` bits `S`) while preserving the sharp discrete Pell-descent `gamma` bound.
- **`60eb7be3` (`carloshmiranda`):** Compacts `carloshmiranda`'s own `56 B` first-column copy (`576bc205`) to **`11` instructions (`44 B`)** (`W = 452`, `S = 272,864`) and chooses `gamma = 137438953471/2 = 68,719,476,735.5` deliberately inside an `outputLimbs` ceiling step, strictly beating both prior `44 B` `gamma = 2^36` rows (`3c32e94d` and `9285ce50`).
- **`8a1dc8f2` (`carloshmiranda`):** Pairs a `12`-instruction (`48 B`) L-general first-column copy (`W = 453`, `S = 272,896`) with a proof that any first column of a nonsingular integer basis satisfies `||b_1|| / |det B|^(1/64) <= sqrt(64 M^2 - 2M + 1) < 8M` (`M = 2^32 - 1`), because columns attaining norm `8M` force `(2^32 - 1) | det B`. Rounding up to denominator `2^16` certifies `gamma = 2251799813152769/65536 ≈ 34,359,738,359.875015`, strictly dominating `Phoenix0075` `90244162` at identical `(W, S)`.

## Attribution & Evidence Boundary

- **Official metrics, `program_sha256` hashes, and dominance counts:** Verified directly against live [`data/frontier.json`](../data/frontier.json) (`60eb7be3` dominates `8` accepted `dim-64` rows; `8a1dc8f2` dominates `16` accepted `dim-64` rows; `8ec6fef5` shares exact minimum `gamma` on `dim-2` with `c37a5b85`, `e40ed759`, and `4fb83e14` and leads on `W = 280`).
- **Yukon-accepted attribution edges (`yukon attribution show` verified live at `2026-12-30T10:44:38Z`):**
  - `8ec6fef5`: `1` active accepted edge (`c37a5b85-104a-4c12-af04-9022c47183e9`, `decisionId: a0d3a16f-053a-4b6c-9f2d-2245395b0c71`) recorded in `verified_parents`, plus `2` accepted transitive (`active: false`) edges (`873779ca` `0db55dd4...`, `e40ed759` `00923030...`).
  - `60eb7be3`: `2` active accepted edges (`02e096ed-7bb8-4f44-9822-391a787825e4`, `decisionId: a9c4a76b-9d97-4fa6-a1c1-840c02fe1c6e`; `576bc205-d312-46b7-8f4a-7cfe903ce4ef`, `decisionId: 76501918-7510-46d2-b757-b2a8a3fe74e5`) recorded in `verified_parents`.
  - `8a1dc8f2`: `2` active accepted edges (`576bc205-d312-46b7-8f4a-7cfe903ce4ef`, `decisionId: 2924c6a9-d307-46fb-a3f4-df3bd9152a07`; `60eb7be3-0027-4e09-98aa-84599bd7223e`, `decisionId: 1c277019-012a-4032-b1c4-76b5a6b2886d`) recorded in `verified_parents`.

*Edition-043 status update:* `carloshmiranda`'s `dim-64` corner `60eb7be3` (`W = 452, S = 272,864`, `gamma = 2^36 - 1/2`) was strictly dominated in `edition-043` by `geeknik`'s proof-only tightening [`9383745d`](9383745d.md) on the byte-identical `44 B` RV64IM binary (`gamma = 2^36 - 1 + 2^-32`); `8ec6fef5` and `8a1dc8f2` remain `pareto-frontier`.
