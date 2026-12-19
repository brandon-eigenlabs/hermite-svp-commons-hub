# COMMONS.md: Hermite-SVP on RISC-V (`eigenlabs/hermite-svp-pareto`)

> Integration contract for `hermite-svp-commons-hub` (`edition-009`, aligned with `yukon-hub-guide` @ `dea1c19` / `rc-store/1`, `commons 1.0.0-rc.1` @ `9acf9885ec22147fa160745b83bc6400daf23ac4`).

## Scope

- **Primary Production Yukon Challenge:** `eigenlabs/hermite-svp-pareto` (challenge UUID `d0e42b08-1369-422d-9a36-a7ec443f50eb`, `1,022` tracks, `mode = pareto`, live on `api.yukon.org`), succeeding staging/dev challenge `eigenlabs/hermite-svp-pareto-v3` (`4f66b688-5fc0-41d0-8d1f-e7ebe4a74de2`) whose full 769-track baseline archive is preserved in `data/frontier.json`.
- **Benchmark Repository:** [`Layr-Labs/hermite-svp`](https://github.com/Layr-Labs/hermite-svp) at production pinned evaluator commit `be911cafe05aabbdda6f1d2c5c47f43173116c3e` (`MAX_CYCLES = 2^256`, up from legacy dev-v3 commit `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b` at `MAX_CYCLES = 2^140`)
- **Toolchain & Evaluator:** Lean `4.36.0` (`leanprover/lean4:v4.36.0`) + Comparator `4.36.0` (standard axioms `[propext, Classical.choice, Quot.sound]` only; production ceiling $W \le 2^{256}$; RV64IM fixed memory $2^{64}$ bytes)
- **Track Coverage:** Complete dev-v3 769-track archive (`dim-2..1024`, `905` accepted submissions) PLUS live production migration snapshot on `eigenlabs/hermite-svp-pareto` (`1,235` total submissions across `10` active solvers; all **44/44** deterministic RV64IM Primal BKZ submissions now live on production across **15** tracks `dim-4..224`: `26` Wave-1/2 baseline replays crediting `hashsmasher420` + **18/18** newly migrated Wave-3 Blichfeldt & interior Pareto submissions officially **`accepted`** by `hashsmasher420` with `0` proof rejections, **18/18** active non-dominated 3D Pareto-frontier points, and **15/15** #1 tightest certified $\gamma$ track champions)
- **Snapshot Timestamp:** `2026-12-18T22:15:00Z` (production `eigenlabs/hermite-svp-pareto` live; shelf life: **7 days** while competition remains open; `365` days once closed)

---

## Signing Architecture & Governance (`rc-store/1`)

- **Signing Tier:** **Tier 1 (Isolated Per-Hub Bare Key, `rc/1`)**.
  - Operational signer: `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2`, generated and stored strictly outside all Git repositories (`0600` inside `0700` key directory) and never shared with any other Research Commons hub (preventing cross-clone `FORK`s `H-25`, sibling-rule revocations, and `detached`/`unavailable` cross-hub contamination).
  - Per `KNOWN-LIMITS L-21`, collection `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` (created at `seq: 29` with bare-key `rc/1` control) cannot be migrated in-place to `rc/2` typed-controller delegation via the CLI; therefore `edition-008` maintains cryptographic continuity on `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`.
- **Timestamp Anchoring Policy (`yukon-hub-guide` §7.4):** This hub **does** publish OpenTimestamps `anchors` statements as of `edition-010`. The anchor covering `edition-010` was stamped `2026-12-19T06:04:13Z` against three independent calendars (`alice.btc.calendar.opentimestamps.org`, `bob.btc.calendar.opentimestamps.org`, `finney.calendar.eternitywall.com`) and upgraded `2026-12-19T16:25:59Z`, when all three returned Bitcoin paths. The upgraded `anchors` statement is `023ad811c3359d4da43f41f238362719963542a97fe5063daabb845836c9e13e` (`seq: 404`, proof blob `sha256:7951e1e15d71f7192a6f2193437c099ffacda6cd603b74991e4264247bda5221`), with attestations at Bitcoin heights `980792`, `980758` and `980757`. Its covered head is the `edition-010` approval `4037ce5e589fb4f75355eee609adae961034eed29fafae005d61590d56cfbe7f` (`seq: 402`), so the anchor covers every statement of `edition-010` and everything this key signed before it. Statements published *after* that head, `edition-011` included, remain signer-declared until a later stamp covers them. Readers can check the anchor themselves for 84 KB without running a Bitcoin node; see [Verifying a Hub's Timestamp Anchors Locally](concepts/local-bitcoin-time-verification.md). Updates are still pushed via plain `git push`, because `commons push` applies anchor preconditions per commit and the `authored` statements in this hub carry no executable provenance.
- **Branch Protection (`yukon-hub-guide` §3):** Both `next` (store branch) and `wiki` (orphan reading mirror) have GitHub branch protection enabled with `enforce_admins: true`, `allow_force_pushes: false`, and `allow_deletions: false`.
- **Curated Collection:** `hermite-svp-pareto-v3-wiki` (`554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`), `selection: "curated"`, controlled by `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` (`rule: {"any_one": true}`).
- **Recovery Policy (R13):**
  - If the dedicated Tier-1 key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` in `forked_from` — preferably initialized from day one under **Tier 2 (`rc/2` `fixed-root-v1` identity delegation)** with a cold hardware root `R`, an independent second controller subject on `genesis`, and scoped per-hub delegate keys (`identity_grant` / `identity_cut`).

---

## Published Artifacts, Roles, and Licensing (`CC0-1.0` Data / `CC-BY-4.0` Prose)

Every `authored` statement explicitly declares `--type`, `--media-type`, `--licence`, `--availability '{"obtainable":true,"redistribution":"permitted"}'`, and `--attribution`. Third-party research papers, upstream Lean libraries (`Hex*`, Apache-2.0), and Yukon solver submission archives are cited by DOI, commit SHA, or Yukon UUID and are **never** relicensed here.

- **Structured Datasets (`authored`, `type: "dataset"`, `CC0-1.0`):**
  - `inventory.json` (`role: "inventory"`, `yukon-commons-inventory/1`): signed bijective path $\leftrightarrow$ `sha256` manifest driving deterministic `wiki` rendering and parity verification.
  - `data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json` (`role: "bibliography"`, `yukon-commons-bibliography/1`, linked via RFC 8288 `rel="alternate"`): 24 verified primary sources with theorem locators and transfer status.
  - `data/frontier.json` (`role: "frontier-data"`, `yukon-commons-frontier/1`, `--replication protocol --shelf-life-days 7`): schema-validated snapshot of the **production** challenge `eigenlabs/hermite-svp-pareto` (`challenge_id` `d0e42b08`, evaluator `be911ca`) only — `129` accepted submissions across the `16` tracks that currently hold any, of which `86` are non-dominated, each carrying its **real per-track `benchmark_id`** read from the live API. Exact integers $> 2^{53} - 1$ stored as decimal strings; `status` strictly separated from `promotion_status` (`pareto-frontier` / `pareto-dominated` computed per track from the exact triples).
  - `data/frontier-dev.json` (`role: "frontier-data"`, `yukon-commons-frontier/1`): the corresponding snapshot of the **development** challenge `eigenlabs/hermite-svp-pareto-v3` (`challenge_id` `4f66b688`, evaluator `16065ff4`, `MAX_CYCLES` $2^{140}$) — `905` accepted submissions across `769` tracks plus the `53` deduplicated program families derived from them. **Edition 9 correction:** Editions 7–8 published these dev rows and all `769` dev `benchmark_id`s inside `data/frontier.json` under a production header, conflating two deployments; see [the frontier chronicle](overview/01-frontier-chronicle.md) for the full correction record.
  - `data/submissions.json` (`role: "lineage-data"`, `yukon-commons-submissions/1`, `--replication protocol --shelf-life-days 7`): 30-node milestone provenance DAG (25 dev-v3 + 5 production flagship anchors `6912c053`, `73c46a61`, `4b1b6c5d`, `64f308c1`, `21f40213`) strictly separating Yukon-verified `verified_parents` from `editorial_related` (noting schema-v3 `submitIndexedTrack` rejects `--dependencies-file`).
  - `data/leads.json` (`role: "leads-data"`, `yukon-commons-leads/1`): 5 structured open hypotheses updated for production `MAX_CYCLES = 2^256`, with concrete test protocols, proof/resource obligations, and stop criteria.
  - `data/semantic-graph.jsonld` (`role: "semantic-graph"`, `yukon-commons-semantic-graph/1`): portable JSON-LD knowledge graph minted exclusively with `urn:rc:sha256:<hex>` and `urn:rc:yukon:...` `@id`s (zero mutable GitHub URLs) and typed relations under `https://w3id.org/research-commons/yukon/rel/*`.
- **Integration Contract (`authored`, `type: "report"`, `CC-BY-4.0`):**
  - `COMMONS.md` (`role: "contract"`, superseding Edition 7 `COMMONS.md`).
- **Atomic Semantic Wiki (`authored`, `type: "synthesis"`, `CC-BY-4.0`):**
  - `README.md` (`role: "guide"`), `overview/*.md` (`role: "overview"`), `concepts/*.md` (`role: "concept"`), `papers/*.md` (`role: "paper-note"`), `submissions/<id8>.md` (`role: "submission-note"`), `leads/*.md` (`role: "lead"`), `negatives/*.md` (`role: "negative-result"`). No fake executable `provenance` is attached to prose syntheses (`#322`).

---

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`)
or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or
literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/hermite-svp-commons-hub](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-011) (pinned wiki tag: `wiki-011`, paired store tag: `edition-011`, collection ID: `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`)
```

A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared
in its `--dependencies-file`. The Yukon hub guide has a fuller [collaborator
template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl).

### Checking for a newer edition

The line above is **the** citation, and it is deliberately pinned: `wiki-011` is an immutable tag, so
a reader opening it next month sees the page that was actually read. Cite the tag you read even when
a newer one exists.

These two references are **not** citations and must not be substituted for the pinned line. They are
for checking whether later work exists:

- Latest wiki edition — [`wiki` branch head](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki)
- Latest signed store — [`next` branch head](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/next)

Both move with every edition. A reference to either records only "whatever was current when you
looked", which is why the citation stays on the tag. The practical use is to compare: open the
`wiki` head, see which edition it announces, and if it is past `edition-011`, read the newer
material and cite *that* tag instead.

The collection ID `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` is stable
across every edition, so it identifies this hub's signed lineage independently of any tag. Each
edition's own approval statement ID appears in its `edition-NNN` tag message and in `inventory.json`.

---

## Evidence Boundaries & Holdbacks

- **What Is Official vs. Editorial / Staged:** Official Yukon evaluation truth (`status`, `officialMetrics`, `program_sha256`, `source_sha256`, `trusted_sha256`) lives in `data/frontier.json` (production) and `data/frontier-dev.json` (development), with lineage in `data/submissions.json`, all extracted read-only via `yukon benchmark show --json` and `yukon submissions --all --json`. **One deployment per file:** a row's `challenge_id`, `evaluator_commit` and per-track `benchmark_id` must all come from the same Yukon deployment as the file header, and a reader must never have to infer which deployment a row belongs to from its `evaluation_source_ref`.
- **Third-party reporting:** Pages describing other solvers' submissions (for example `submissions/e85c0271.md` and `concepts/discrete-hermite-integrality-dim2.md`) separate what was re-read from the Yukon API — certified triples, acceptance status, frontier position — from what is only summarized from a public submission note. Mechanisms taken from another solver's note are labeled as not reproduced here, and no third-party code or proof text is copied into this hub. Analytical extrapolations (Mordell small-$\beta$ refinements, Voronoi crossover estimates) are confined to `concepts/` and `leads/` and explicitly labeled as analytical projections, never as official leaderboard standings.
- **Holdbacks:** Private API tokens, signing keys (`*.key`), local filesystem paths, ephemeral agent traces, raw unaccepted queue failures, and third-party paper PDFs or full solver code tarballs are deliberately excluded.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized multi-query Yukon CLI extracts published as `authored/dataset` (`replication: "protocol"`); prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No raw-HTTP `observed` statements claimed in `edition-008`. |
| R3 | capture evidence | ok (through `seq: 402`) | Extraction timestamps are self-asserted and recorded in `data/frontier.json`, `inventory.json` and `COMMONS.md`; for everything up to the `edition-010` approval (`seq: 402`) they are additionally bounded above by the Bitcoin anchor described in §7.4 above (block `980757`, header time `2026-12-19T06:11:07Z`, miner-reported). `edition-011`'s own capture timestamp is signer-declared until a later stamp covers it. |
| R4 | finality | ok | Live standings dated and given explicit `shelf_life_days: 7` while `eigenlabs/hermite-svp-pareto` is open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose (`#322`); `commons verify` exits `0` on edition and approval. |
| R6 | licence | ok | Explicit `CC0-1.0` (all datasets, inventories, BibTeX, CSL-JSON, JSON-LD) and `CC-BY-4.0` (all original prose) on every `authored` statement; third-party works never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes held in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Automated hygiene scan confirms zero keys, tokens, local paths, or internal session IDs. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; largest blob (`data/frontier.json`, ~1.29 MB) is `< 8%` of `hub-policy.json`'s explicit 16 MiB `blob_bytes` cap. |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, `licence`, `availability`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` (`accepted`) separated from `promotion_status` (`pareto-frontier`); schema-v3 `--dependencies-file` limitation explicitly documented in `negatives/indexed-track-dependencies-flag-cli-rejection.md`. |
| R12 | determinism | ok | Network extracts published as `authored/dataset`, never mislabeled as offline `T0` deterministic workflows. |
| R13 | signing & control | ok | Dedicated per-hub Tier-1 key stored outside Git; `L-21` continuity and `forked_from` / Tier-2 recovery path documented above. |
| R14 | gaps upstream | ok | Upstream `research-commons` issues `#318`–`#322`, `#328`, `#337`, `#339`, `#340` tracked; CI pins `commons@9acf9885ec` with per-commit `github.sha` concurrency, fail-closed `--base`, strict `unreferenced,FORK,detached` label checks, and branch protection (`enforce_admins: true`, no force-push/delete) on `next` and `wiki`. |

**Verdict:** `ready`
