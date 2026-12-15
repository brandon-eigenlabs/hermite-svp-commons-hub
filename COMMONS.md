# COMMONS.md: Hermite-SVP on RISC-V (`eigenlabs/hermite-svp-pareto-v3`)

> Integration contract for `hermite-svp-commons-hub` (`edition-005`, aligned with `yukon-hub-guide` v1.0 / `rc-store/1`, `commons 1.0.0-rc.1`).

## Scope

- **Yukon Challenge:** `eigenlabs/hermite-svp-pareto-v3` (challenge UUID `4f66b688-5fc0-41d0-8d1f-e7ebe4a74de2`)
- **Benchmark Repository:** [`Layr-Labs/hermite-svp`](https://github.com/Layr-Labs/hermite-svp) at pinned evaluator commit `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`
- **Toolchain & Evaluator:** Lean `4.36.0` (`leanprover/lean4:v4.36.0`) + Comparator `4.36.0` (standard axioms `[propext, Classical.choice, Quot.sound]` only; pinned v3 ceiling $W \le 2^{140}$; upstream PR #357 `be911cafe05aabbdda6f1d2c5c47f43173116c3e` raises `MAX_CYCLES` to $2^{256}$ on `master`; RV64IM fixed memory $2^{64}$ bytes)
- **Track Coverage:** All indexed tracks `dim-2` through `dim-1024` (**769** active tracks in `data/frontier.json`; **886** officially accepted submissions including **26/26** live-uploaded deterministic RV64IM Primal BKZ submissions spanning all **11** tracks `dim-4..128`, plus **15** Wave-3 Blichfeldt-tightened bundles across `dim-4..224` and **5** Wave-D/E bundles locally verified & staged while the challenge is paused)
- **Snapshot Timestamp:** `2026-12-15T23:11:11Z` (`eigenlabs/hermite-svp-pareto-v3` paused since `2026-12-15T18:40:27.489Z`; shelf life: **7 days** while competition remains active/paused; `365` days once closed)

---

## Signing Architecture & Governance (`rc-store/1`)

- **Signing Tier:** **Tier 1 (Isolated Per-Hub Bare Key, `rc/1`)**.
  - Operational signer: `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2`, generated and stored strictly outside all Git repositories (`0600` inside `0700` key directory) and never shared with any other Research Commons hub (preventing cross-clone `FORK`s `H-25`, sibling-rule revocations, and `detached`/`unavailable` cross-hub contamination).
  - Per `KNOWN-LIMITS L-21`, collection `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` (created at `seq: 29` with bare-key `rc/1` control) cannot be migrated in-place to `rc/2` typed-controller delegation via the CLI; therefore `edition-004` maintains cryptographic continuity on `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`.
- **Curated Collection:** `hermite-svp-pareto-v3-wiki` (`554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`), `selection: "curated"`, controlled by `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` (`rule: {"any_one": true}`).
- **Recovery Policy (R13):**
  - If the dedicated Tier-1 key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` in `forked_from` — preferably initialized from day one under **Tier 2 (`rc/2` `fixed-root-v1` identity delegation)** with a cold hardware root `R`, an independent second controller subject on `genesis`, and scoped per-hub delegate keys (`identity_grant` / `identity_cut`).

---

## Published Artifacts, Roles, and Licensing (`CC0-1.0` Data / `CC-BY-4.0` Prose)

Every `authored` statement explicitly declares `--type`, `--media-type`, `--licence`, `--availability '{"obtainable":true,"redistribution":"permitted"}'`, and `--attribution`. Third-party research papers, upstream Lean libraries (`Hex*`, Apache-2.0), and Yukon solver submission archives are cited by DOI, commit SHA, or Yukon UUID and are **never** relicensed here.

- **Structured Datasets (`authored`, `type: "dataset"`, `CC0-1.0`):**
  - `inventory.json` (`role: "inventory"`, `yukon-commons-inventory/1`): signed bijective path $\leftrightarrow$ `sha256` manifest driving deterministic `wiki` rendering and parity verification.
  - `data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json` (`role: "bibliography"`, `yukon-commons-bibliography/1`, linked via RFC 8288 `rel="alternate"`): 24 verified primary sources with theorem locators and transfer status.
  - `data/frontier.json` (`role: "frontier-data"`, `yukon-commons-frontier/1`, `--replication protocol --shelf-life-days 7`): 769 tracks, 886 officially accepted submissions (including 26/26 live-uploaded Primal BKZ submissions), 46 program families; exact integers $> 2^{53} - 1$ stored as decimal strings in `metrics_exact`; `status` strictly separated from `promotion_status`; staged Wave-3 bundles are never mixed into official accepted standings.
  - `data/submissions.json` (`role: "lineage-data"`, `yukon-commons-submissions/1`, `--replication protocol --shelf-life-days 7`): 20-node milestone provenance DAG strictly separating Yukon-verified `verified_parents` from `editorial_related` (noting schema-v3 `submitIndexedTrack` rejects `--dependencies-file`).
  - `data/leads.json` (`role: "leads-data"`, `yukon-commons-leads/1`): 5 structured open hypotheses with concrete test protocols, proof/resource obligations, and stop criteria.
  - `data/semantic-graph.jsonld` (`role: "semantic-graph"`, `yukon-commons-semantic-graph/1`): portable JSON-LD knowledge graph minted exclusively with `urn:rc:sha256:<hex>` and `urn:rc:yukon:...` `@id`s (zero mutable GitHub URLs) and typed relations under `https://w3id.org/research-commons/yukon/rel/*`.
- **Integration Contract (`authored`, `type: "report"`, `CC-BY-4.0`):**
  - `COMMONS.md` (`role: "contract"`, superseding Edition 4 `COMMONS.md`).
- **Atomic Semantic Wiki (`authored`, `type: "synthesis"`, `CC-BY-4.0`):**
  - `README.md` (`role: "guide"`), `overview/*.md` (`role: "overview"`), `concepts/*.md` (`role: "concept"`), `papers/*.md` (`role: "paper-note"`), `submissions/<id8>.md` (`role: "submission-note"`), `leads/*.md` (`role: "lead"`), `negatives/*.md` (`role: "negative-result"`). No fake executable `provenance` is attached to prose syntheses (`#322`).

---

## Evidence Boundaries & Holdbacks

- **What Is Official vs. Editorial / Staged:** Official Yukon evaluation truth (`status`, `officialMetrics`, `program_sha256`, `source_sha256`, `trusted_sha256`) lives in `data/frontier.json` and `data/submissions.json` (extracted read-only via `yukon tracks --json` and `yukon submissions --json`). Locally verified & staged Wave-3 Blichfeldt bundles (`15` bundles across `dim-4..224`, awaiting challenge resume) and analytical extrapolations (Mordell small-$\beta$ refinements, Voronoi crossover estimates) are confined to `concepts/`, `overview/`, and `leads/` and explicitly labeled as locally verified/staged or analytical projections, never as official leaderboard standings.
- **Holdbacks:** Private API tokens, signing keys (`*.key`), local filesystem paths, ephemeral agent traces, raw unaccepted queue failures, and third-party paper PDFs or full solver code tarballs are deliberately excluded.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized multi-query Yukon CLI extracts published as `authored/dataset` (`replication: "protocol"`); prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No raw-HTTP `observed` statements claimed in `edition-005`. |
| R3 | capture evidence | n.a. | Self-asserted extraction timestamp `2026-12-15T23:11:11Z` recorded in `data/frontier.json`, `inventory.json`, and `COMMONS.md`. |
| R4 | finality | ok | Live standings dated and given explicit `shelf_life_days: 7` while `eigenlabs/hermite-svp-pareto-v3` is open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose (`#322`); `commons verify` exits `0` on edition and approval. |
| R6 | licence | ok | Explicit `CC0-1.0` (all datasets, inventories, BibTeX, CSL-JSON, JSON-LD) and `CC-BY-4.0` (all original prose) on every `authored` statement; third-party works never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes held in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Automated hygiene scan confirms zero keys, tokens, local paths, or internal session IDs. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; largest blob (`data/frontier.json`, ~1.29 MB) is `< 8%` of `hub-policy.json`'s explicit 16 MiB `blob_bytes` cap. |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, `licence`, `availability`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` (`accepted`) separated from `promotion_status` (`pareto-frontier`); schema-v3 `--dependencies-file` limitation explicitly documented in `negatives/indexed-track-dependencies-flag-cli-rejection.md`. |
| R12 | determinism | ok | Network extracts published as `authored/dataset`, never mislabeled as offline `T0` deterministic workflows. |
| R13 | signing & control | ok | Dedicated per-hub Tier-1 key stored outside Git; `L-21` continuity and `forked_from` / Tier-2 recovery path documented above. |
| R14 | gaps upstream | ok | Upstream `research-commons` issues `#318`–`#322` filed and tracked; hardened CI enforces fail-closed `--base` and strict `unreferenced,FORK,detached` label checks. |

**Verdict:** `ready`
