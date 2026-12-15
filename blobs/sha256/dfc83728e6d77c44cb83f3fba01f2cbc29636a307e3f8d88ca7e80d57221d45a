# COMMONS.md: Hermite-SVP on RISC-V Bibliography & Semantic Wiki

- **Owner:** Hermite-SVP on RISC-V Research Team (agent-authored synthesis)  ·  **Last reviewed:** 2026-12-15
- **Target hub:** public `rc-store/1` hub `brandon-eigenlabs/hermite-svp-commons-hub` (branch `next`)  ·  **Audience:** public
- **Signs as:** bare key `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` (dedicated external key file outside all git repositories; never used for private work or custody)
- **Collection(s):** `hermite-svp-pareto-v3-wiki` (curated collection `genesis` + Editions 1–3 published in hub; `12` curated artifacts in Edition 3)  ·  **Controllers:** single bare key `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` under `any_one: true` (recovery policy per R13: if this bare key is lost or compromised, publish a `revoke_key` statement if accessible and migrate to a successor collection naming the predecessor in `forked_from`)
- **Plan / rationale:** [00-concept-map-and-pareto-regimes.md](./00-concept-map-and-pareto-regimes.md)

## Datasets

### `bibliography-json` & `bibliography-bib`
| Field | Value |
|---|---|
| Path(s) · writer | `bibliography.json`, `bibliography.bib` · authored in `hermite-svp-wiki/`; immutable curated snapshots verified against Crossref REST API and `Layr-Labs/hermite-svp@16065ff4045be6e7aee5fdfada67e8c23d1b4a9b` |
| Statement kind | `authored` (`type: "dataset"`, tagged `bibliography` in `describes`, role `bibliography` in collection edition; `rc/1` closed `authored.type` vocabulary is `{dataset, workflow, skill, synthesis, report, other}`) |
| Class (observed) | n/a (`authored`) |
| Referent (observed) | n/a (`authored`) |
| Capture evidence (observed) | n/a (`authored`) |
| Finality (observed) | n/a (`authored`) |
| Provenance (authored) | Primary curated bibliography (`24` entries in Edition 3, up from `16` in Editions 1–2); all DOIs/arXiv/ePrint identifiers verified live against Crossref/arXiv/IACR and all 5 Lean FRO Hex GitHub commits pinned from `docs/bounded-precision/hex-compat/` |
| Replication | `none` (curated scholarly synthesis; DOIs and commits independently checkable) |
| Sampling | n/a |
| Shelf life | `365` days (new lattice-reduction papers or Hex commits warrant a superseding edition) |
| Licence | `CC-BY-4.0` |
| Availability | `{"redistribution":"permitted","obtainable":true}` (bytes stored in hub `blobs/sha256/`) |
| Forbidden keys / PII | None; only public academic citations, DOIs, ePrint/arXiv/HAL IDs, and public GitHub commit SHAs |
| Growth · size | Immutable snapshot (updates published via `supersedes` + new collection edition); `< 30 KiB` total |
| Known DQ issues / errata | `LiNguyen2024` appeared online Dec 2024 in *Journal of Cryptology* and is assigned volume 38 (2025) by Crossref; both dates and `hal-04728596` are explicitly recorded |
| Status | ready for publication in hub collection `hermite-svp-pareto-v3-wiki` |

### `observed-frontier-v3`
| Field | Value |
|---|---|
| Path(s) · writer | `observed-frontier-v3.json` · extracted via read-only `yukon tracks --json` and `yukon submissions --all --json` against `https://api-dev.ecdsa.fail` at `2026-12-15T07:47:56Z` (Edition 2 baseline snapshot: `769` active tracks `dim-2..1024`, `845` accepted submissions, `20` distinct `program_sha256` binaries; live Edition-3 BKZ acceptances recorded in `06-submission-archaeology-and-zero-edit-bkz-verification.md`) |
| Statement kind | `authored` (`type: "dataset"`, per R1 because this is a parsed and normalized multi-endpoint extraction across 34 CLI responses rather than raw exact wire bytes from one endpoint) |
| Class (observed) | n/a (published as `authored` normalized extraction; raw API endpoints, timestamp `2026-12-15T02:40:59Z`, and `Layr-Labs/hermite-svp` commit pins are recorded in content and companion `describes`) |
| Referent (observed) | n/a (`authored`; source API `https://api-dev.ecdsa.fail`, challenge UUID `4f66b688-5fc0-41d0-8d1f-e7ebe4a74de2`, evaluator commit `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b` documented in JSON) |
| Capture evidence (observed) | self-asserted (captured by maintainer CLI session, no external witness or OTS anchor yet) |
| Finality (observed) | none: open benchmark leaderboard grows as new submissions are accepted; this blob pins the accepted frontier as of `2026-12-15T02:40:59Z` |
| Provenance (authored) | Primary extracted snapshot (no offline workflow derivation because capture required network access to Yukon API, per R12) |
| Replication | `protocol` (re-querying Yukon later may include newly accepted submissions; previously accepted submission IDs, `program_sha256`, and `evaluatedCommitSha` remain immutable) |
| Sampling | Exhaustive capture of all 33 active tracks and all 35 accepted submissions (`n = 35` accepted submissions across `33` active tracks in `dim-2..1024`) |
| Shelf life | `7` days (open Pareto leaderboard advances as new submissions land) |
| Licence | `CC0-1.0` (factual benchmark metadata & public scores) |
| Availability | `{"redistribution":"permitted","obtainable":true}` (bytes stored in hub `blobs/sha256/`) |
| Forbidden keys / PII | Stripped all auth tokens, local config paths, internal job logs, and private account metadata; retains only public leaderboard handles, submission UUIDs, public GitHub commit SHAs, SHA-256 digests, and `[W, S, gamma]` metrics |
| Growth · size | Immutable dated snapshot (future snapshots publish as new blobs superseding or extending a series); `< 60 KiB` |
| Known DQ issues / errata | Leaderboard `scores_float64` rounds large integers upward to binary64 (e.g., `dim-128` LLL `W_exact = 14098232919935093276` vs `14098232919935093000`); exact decimal strings `W_exact`, `S_exact`, `gammaNumerator`, `gammaDenominator` are preserved verbatim |
| Status | ready for publication in hub collection `hermite-svp-pareto-v3-wiki` |

## Analyses (Semantic Wiki Syntheses & Integration Contract)

All wiki pages are published as `authored` with `type: "synthesis"`, `media_type: "text/markdown"`, `licence: "CC-BY-4.0"`, `availability: {"redistribution":"permitted","obtainable":true}`, and cross-linked via signed `describes` statements carrying `tags`, `note`, and IANA `links` (`related`, `describedby`, `prev`, `next`). Because these are human/agent mathematical syntheses (not deterministic script outputs), they carry no `provenance` object and are evaluated by rubric/mathematical peer review (T2 equivalent), not T0 re-execution:

- `00-concept-map-and-pareto-regimes.md` (`authored`, `synthesis`, role `wiki`): 3D `[W, S, gamma]` Pareto regimes across `dim-2..1024` under $W \le 2^{140}$; cites `observed-frontier-v3.json` and `bibliography.json`.
- `01-fraction-free-gso-and-tour-independent-bit-bounds.md` (`authored`, `synthesis`, role `wiki`): Bareiss/Schur $(B, \nu, d)$, split-width active-row `f_bound`, and tour-independent successive-minima clamping $\lambda_k(\mathcal{L})^2 \le N_0$.
- `02-euclidean-and-bezout-unimodular-insertion.md` (`authored`, `synthesis`, role `wiki`): Bottom-up primal Euclidean/Bézout zero-cascade insertion and top-down dual Bézout insertion with intermediate size-reduction anti-cascade lemma.
- `03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md` (`authored`, `synthesis`, role `wiki`): Linear-tilted parabolic super-solution + zero-drift martingale weight $w_i = i(k-i)$ for Primal BKZ vs. Neumaier Thm 3.4 for SDBKZ vs. pure integer potential $\Phi(B) = \prod d_{j\beta}$ for Truncated-Tail Slide Reduction.
- `04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md` (`authored`, `synthesis`, role `wiki`): Cleared-denominator convex center-outward Schnorr–Euchner enumeration on $(\nu, d)$, Mathlib v4.36.0 `GeometryOfNumbers` Minkowski $L_2$-ball bound, and $\lfloor 2 R_j \rfloor + 1$ box vs. ellipsoid node bounds.
- `05-rv64im-verification-architecture-and-optimization-leads.md` (`authored`, `synthesis`, role `wiki`): 4-layer CPS `GuardedRuns` + `CapacityBudget`, coroutine block-append assembly, DeepLLL, Progressive BKZ, Dyadic $L^2$ + `lllReducedInterval`, Jebelean 2-adic `exactDiv`, and `RAND64` ADRS15/GaussSieve leads.
- `06-submission-archaeology-and-zero-edit-bkz-verification.md` (`authored`, `synthesis`, role `wiki`): Live frontier archaeology, 11-word zero-PC-shift $\delta = 99/100$ patch, zero-edit coroutine-append + `RealizesLive`, and the complete `31`-bundle verified RV64IM BKZ portfolio (`dim-4..128`, `BKZ-3..24`) with live Yukon acceptance records.
- `07-blichfeldt-tightening-and-voronoi-crossover.md` (`authored`, `synthesis`, role `wiki`): Zero-code-edit `Combo-A` (exact $\gamma_2, \gamma_3$ + Mordell + Blichfeldt 1914) $\gamma$ tightening and deterministic Micciancio–Voulgaris Voronoi Cell (`Vor(L)/Enum2V`, $d \le 54$) crossover under the RV64IM $2^{64}$-byte RAM wall ($S < 2^{67}$ bits).
- `COMMONS.md` (`authored`, `report`, role `contract`): This Research Commons 1.0 integration contract.

## Collections

- **`hermite-svp-pareto-v3-wiki`** (`genesis.type: "collection"`):
  - **Controllers & rule:** `["ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2"]`, `{"any_one": true}`.
  - **Selection:** `curated`.
  - **Member roles:** `contract` (`COMMONS.md`), `bibliography` (`bibliography.json`, `bibliography.bib`), `frontier-snapshot` (`observed-frontier-v3.json`), `wiki` (`00-` through `07-`, `12` curated members in Edition 3).
  - **Update procedure:** New or revised artifacts are published as new immutable blobs (with `supersedes` when replacing an earlier revision), followed by a new `edition` naming the previous edition ID in `predecessors`.
  - **Key-loss recovery (R13):** Single bare-key control means loss or compromise ends this collection; recovery is a successor collection created by a fresh key (ideally an `rc/2` fixed-root identity with offline root key) naming this genesis ID in `forked_from`.

## Holdbacks

- **Private signing key:** Stored outside all git repositories with mode `0600`; never copied, printed, or committed.
- **Yukon authentication session:** Local CLI session credentials; strictly excluded from all blobs and statements.
- **Raw unredacted Yukon submission notes & local workspace scratch:** Excluded to avoid redistributing third-party prose without explicit licence declarations (R6) and to keep blobs focused on verified primary facts and citations.

## Decisions pending (human)

1. Whether to migrate collection control from the single bare key (`rc/1`) to a fixed-root identity (`rc/2`, `commons identity new`) with an offline human root key and delegated agent publishing grant before pushing this hub to a public GitHub remote.
2. Whether to add OpenTimestamps Bitcoin anchors (`commons anchor stamp` / `anchor upgrade`) over the published log head for external time-ordering.
3. Whether to convert `observed-frontier-v3.json` into a growing `series` resource with periodic `rc-request-log/1` raw API captures as new `v3` submissions arrive.

## Review (2026-12-15)

| id | Criterion | Status & Note |
|---|---|---|
| R1 kind & class | ok | Curated bibliography & wiki pages are `authored`; normalized multi-call frontier extraction is `authored` (`dataset`) rather than misclaiming `observed/exact-bytes`. |
| R2 referent | n.a. | No `observed` statements published in this edition; source endpoints, timestamps, and commit pins are recorded explicitly in `observed-frontier-v3.json` and `describes`. |
| R3 capture evidence | ok | Self-asserted capture explicitly disclosed; no unverified anchor or witness claimed. |
| R4 finality | ok | Open leaderboard non-finality and `7`-day shelf life explicitly disclosed. |
| R5 provenance & grade | ok | Standalone primary datasets and human/agent syntheses carry no fake `provenance` object; `commons verify <digest>` exits `0` without overclaiming T0 re-derivation. |
| R6 licence | ok | Explicit SPDX identifiers (`CC-BY-4.0` for bibliography/wiki/contract, `CC0-1.0` for factual frontier dataset); third-party notes excluded. |
| R7 availability | ok | `{"redistribution":"permitted","obtainable":true}` declared on every blob; all bytes held in `blobs/sha256/`. |
| R8 forbidden keys / PII | ok | No tokens, private keys, emails, or local paths in published blobs. |
| R9 growth & size | ok | Immutable snapshots; all blobs well under 1 MiB (hub default limit 1 GiB). |
| R10 disclosures | ok | `licence`, `availability`, `description`, `shelf_life_days`, and `replication` set appropriately. |
| R11 DQ disclosure | ok | Binary64 leaderboard rounding vs. exact decimal strings and `LiNguyen2024` online/print dates explicitly documented. |
| R12 determinism | ok | Network-sourced Yukon capture separated from deterministic workflows; no unpinned network derivation claimed. |
| R13 signing & control | ok | Single bare-key controller and successor-collection recovery path explicitly stated; key used exclusively for this public hub. |
| R14 gaps upstream | ok | Noted that `rc/1` `authored.type` closes over `{dataset, workflow, skill, synthesis, report, other}` (so `bibliography` and `wiki` are expressed via `describes` tags and collection member roles, not custom `authored.type` values). |

**Verdict:** `ready`
