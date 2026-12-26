# COMMONS.md: Hermite-SVP on RISC-V (`eigenlabs/hermite-svp-pareto`)

> Integration contract for `hermite-svp-commons-hub` (`edition-020`, aligned with `yukon-hub-guide` @ `79f5fe5a` / `rc-store/1`, `commons 1.0.0-rc.1` @ `9acf9885ec22147fa160745b83bc6400daf23ac4`).

## Scope

- **Primary Production Yukon Challenge:** `eigenlabs/hermite-svp-pareto` (challenge UUID `d0e42b08-1369-422d-9a36-a7ec443f50eb`, `mode = pareto`, live on `api.yukon.org`), succeeding legacy dev challenge `eigenlabs/hermite-svp-pareto-v3` (`4f66b688-5fc0-41d0-8d1f-e7ebe4a74de2`) whose full 769-track archive is preserved separately in `data/frontier-dev.json`.
- **Standings Format Selection (`yukon-hub-guide@79f5fe5a`):** Retained `yukon-commons-frontier/1` and `yukon-commons-submissions/1` because every track on `eigenlabs/hermite-svp-pareto` shares the same `pareto` scoring mode and live evaluator pin (`f07becf105b498dd398432d0f7c419c0ffa5da71`), and every accepted row carries `evaluated_commit` and `evaluation_source_ref`.
- **Benchmark Repository & Production Evaluator Revisions:** [`Layr-Labs/hermite-svp`](https://github.com/Layr-Labs/hermite-svp) at live production evaluator commit **`f07becf105b498dd398432d0f7c419c0ffa5da71`** (`2026-12-21T20:51Z`, `MAX_CYCLES = 2^256`). Across the `2,634` production rows in `data/frontier.json`, `evaluation_source_ref` records which commit of `Layr-Labs/hermite-svp` ran the verifier for that row (windows reflect exact min..max `created_at` timestamps of rows in each cohort):
  - `16065ff4045be6e7aee5fdfada67e8c23d1b4a9b` (`305` rows, `2026-12-15T01:04:21Z..08:58:39Z`): initial production rows evaluated before `be911ca` raised `MAX_CYCLES` from $2^{140}$ to $2^{256}$ (still strictly inside production challenge `d0e42b08` and backward-compatible on `(W, S, gamma)` because $W \le 2^{140} \le 2^{256}$).
  - `be911cafe05aabbdda6f1d2c5c47f43173116c3e` (`1,406` rows, `2026-12-16T19:25:07Z..2026-12-21T20:53:09Z`): production evaluator with `MAX_CYCLES = 2^256`.
  - `f07becf105b498dd398432d0f7c419c0ffa5da71` (`923` rows, `2026-12-21T20:53:32Z..2026-12-26T04:00:19Z`, including all `5` new submissions since `edition-019`): six commits ahead of `be911ca` (PR `#1489` prebuilt verifier image with digest-pinned Lean deps + PR `#4566` raised submission archive size, entry count, and verifier timeout limits); **zero changes to the Lean mathematical contract, Comparator, `MAX_CYCLES = 2^256`, or `(W, S, gamma)` scoring**, so metrics across all three production revisions remain directly comparable.
- **Toolchain & Evaluator:** Lean `4.36.0` (`leanprover/lean4:v4.36.0`) + Comparator `4.36.0` (standard axioms `[propext, Classical.choice, Quot.sound]` only; production ceiling $W \le 2^{256}$; RV64IM fixed memory $2^{64}$ bytes).
- **Track Coverage (`edition-020`):** Live production snapshot on the **`223` tracked dimensions** (`dim-2..224`) holding **`2,634` accepted submissions** from **`28` solvers** (`1,582` non-dominated 3D `(W, S, gamma)` Pareto points; `hashsmasher420` holds `623` accepted, `262` non-dominated = `42.1%` of its accepted submissions and `16.6%` of the `1,582` frontier points on these `223` tracks, `361` dominated), PLUS separate legacy dev-v3 archive (`905` submissions across `769` tracks + `53` deduplicated program families in `data/frontier-dev.json`). *(Scope boundary: higher production dimensions `dim-225..1024` also host active submissions on `d0e42b08` and are outside the `223`-track `dim-2..224` series in `data/frontier.json`.)*
- **Snapshot Timestamp:** `2026-12-26T04:45:26Z` (production `eigenlabs/hermite-svp-pareto` live; shelf life: **7 days** while competition remains open; `365` days once closed).
- **Licence decision:** prose `CC-BY-4.0`, data `CC0-1.0`, redistribution `permitted`, confirmed by hub owner.

---

## Signing Architecture & Governance (`rc-store/1`)

- **Signing Tier:** **Tier 1 (Isolated Per-Hub Bare Key, `rc/1`)**.
  - Operational signer: `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2`, generated and stored strictly outside all Git repositories (`0600` inside `0700` key directory) and never shared with any other Research Commons hub.
  - Per `KNOWN-LIMITS L-21`, collection `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` (created at `seq: 29` with bare-key `rc/1` control) cannot be migrated in-place to `rc/2` typed-controller delegation via the CLI; therefore `edition-020` maintains cryptographic continuity on `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`.
- **Timestamp Anchoring Policy (`yukon-hub-guide` §7.4):** This hub publishes OpenTimestamps `anchors` statements as of `edition-010`, and Bitcoin-verified anchors now cover every edition through **`edition-019`**. Each edition is stamped against three independent calendars (`alice.btc.calendar.opentimestamps.org`, `bob.btc.calendar.opentimestamps.org`, `finney.calendar.eternitywall.com`) and upgraded by the local scheduled anchor refresher once Bitcoin attestations settle. The Bitcoin-confirmed upgrades (with their original pending-stamp statement IDs preserved) are:
  - **`edition-019`** (`39bfd548...`): `anchors` statement `c35fcda28b50773b53295d7446e208a896d79da6aea596bf362be294e9b0772e` (upgrading pending `4a5d25ef...`), Bitcoin block **`981614`** (heights `981614, 981632`, `header_time_miner_reported: 2026-12-26T00:08:23Z`, **`24` confirmations** against tip `981637` as of `2026-12-26T04:15:05Z`, `quality: bitcoin`, `time_state: verified`).
  - **`edition-018`** (`b41db7d3...`): `anchors` statement `a6c3b16c5bb56584e7a49d3b5026b3653d745d284c04fc962f4549b3bab7bf32` (upgrading pending `beec0d40...`), Bitcoin block **`981578`** (`quality: bitcoin`, `time_state: verified`).
  - **`edition-017`** (`45ce3433...`): `anchors` statement `88822e19aa14d87e67709a0ae2d160635355264392170d626674f435705a8f37` (upgrading pending `30fa4f62...`), Bitcoin block **`981549`** (`quality: bitcoin`, `time_state: verified`).
  - **`edition-016`** (`4e903629...`): `anchors` statement `5a376a66a38aede096004bbcaff8d145efbfcce28a097ed2bc4e7147b5dfa49e` (upgrading pending `202c15f7...`), Bitcoin block **`981518`** (`quality: bitcoin`, `time_state: verified`).
  - **`edition-015`** (`a90e2d91...`): `anchors` statement `2f674328bbecae97a4bd0c05d221755109ed90d444991e861b203d54f2f730af` (upgrading pending `217ab688...`), Bitcoin block **`981499`** (`quality: bitcoin`, `time_state: verified`).
  - **`edition-014`** (`7e73c353...`): `anchors` statement `6bab04cdc3e8889be3b15b2caa608778e8f8939ac9c605306fc69799b6650b01` (upgrading pending `1fb410c6...`), Bitcoin block **`981492`** (`quality: bitcoin`, `time_state: verified`).
  - **`edition-013`** (`2bb1c50d...`): `anchors` statement `00e00d61090c7da2286a29e686fc4baed7204c38ff4a0e4dac88695ba9578c7e` (upgrading pending `8449afb0...`), Bitcoin block **`981114`** (`quality: bitcoin`, `time_state: verified`).
  - **`edition-012`** (`3e6996ef...`): `anchors` statement `e1c92de3a11edec739dc1c63758baf45669759c8c66db99b83fd8f6fb86c5845` (upgrading pending `f9271406...`, heights `980972`, `980974`, `981000`).
  - **`edition-011`** (`d7d1c04d...`): `anchors` statement `9d983b51420a124633c3e50c7beeada679c75a4cc14992e4bfc712c9659e64b1` (upgrading pending `82fa01c9...`, heights `980846`, `980827`, `980822`).
  - **`edition-001`–`010`**: covered by `023ad811c3359d4da43f41f238362719963542a97fe5063daabb845836c9e13e` (upgrading pending `4031dd5d...`, Bitcoin block `980757`).
  - **The check is `commons verify <approval-statement-id>`, not reading attestation heights by hand.** Statements published in **`edition-020`** (stamped after signing) remain signer-declared until upgraded into Bitcoin by the scheduled anchor refresher. See [Verifying a Hub's Timestamp Anchors Locally](concepts/local-bitcoin-time-verification.md) and [the anchor-reading dead end](negatives/anchor-time-read-from-the-shallowest-attestation.md). Updates are pushed via plain `git push`.
- **Branch Protection (`yukon-hub-guide` §3):** Both `next` (store branch) and `wiki` (orphan reading mirror) have GitHub branch protection enabled with `enforce_admins: true`, `allow_force_pushes: false`, and `allow_deletions: false`.
- **Curated Collection:** `hermite-svp-pareto-v3-wiki` (`554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`), `selection: "curated"`, controlled by `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` (`rule: {"any_one": true}`).
- **Edition size:** `102` members, well within the 65,536-byte signed edition statement limit.
- **Recovery Policy (R13):** If the dedicated Tier-1 key is lost or compromised, publish `revoke_key` if accessible and migrate to a successor collection naming `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` in `forked_from` — preferably under Tier 2 (`rc/2` `fixed-root-v1` identity delegation) with an independent second controller subject.

---

## Published Artifacts, Roles, and Licensing (`CC0-1.0` Data / `CC-BY-4.0` Prose)

Every `authored` statement signed by this hub explicitly declares `--type`, `--media-type`, `--licence`, `--availability '{"obtainable":true,"redistribution":"permitted"}'`, and `--attribution`. Third-party research papers, upstream Lean libraries (`Hex*`, Apache-2.0), and Yukon solver submission archives are cited by DOI, commit SHA, or Yukon UUID and are **never** relicensed here.

- **Structured Datasets (`authored`, `type: "dataset"`, `CC0-1.0`):**
  - `inventory.json` (`role: "inventory"`, `yukon-commons-inventory/1`): signed bijective path $\leftrightarrow$ `sha256` manifest driving deterministic `wiki` rendering and parity verification.
  - `data/bibliography.json`, `data/bibliography.bib`, `data/bibliography.csl.json` (`role: "bibliography"`, `yukon-commons-bibliography/1`): 24 verified primary sources with theorem locators and transfer status.
  - `data/frontier.json` (`role: "frontier-data"`, `yukon-commons-frontier/1`, `--replication protocol --shelf-life-days 7`): schema-validated snapshot of production `eigenlabs/hermite-svp-pareto` (`d0e42b08`, current evaluator `f07becf105`; per-row `evaluation_source_ref` spans `16065ff4` [`305`], `be911ca` [`1,406`], and `f07becf1` [`923`], all within production deployment `d0e42b08`) only — `2,634` accepted submissions across the `223` tracked dimensions (`dim-2..224`), `1,582` non-dominated, every row carrying its real per-track `benchmark_id` read from the live API. Exact integers $> 2^{53} - 1$ stored as decimal strings; `status` strictly separated from `promotion_status` (`pareto-frontier` / `pareto-dominated`).
  - `data/frontier-dev.json` (`role: "frontier-data"`, `yukon-commons-frontier/1`): preserved snapshot of legacy development challenge `eigenlabs/hermite-svp-pareto-v3` (`4f66b688`, evaluator `16065ff4`, `MAX_CYCLES` $2^{140}$) — `905` accepted submissions across `769` tracks plus `53` deduplicated program families.
  - `data/submissions.json` (`role: "lineage-data"`, `yukon-commons-submissions/1`, `--replication protocol --shelf-life-days 7`): `72`-node milestone provenance DAG strictly separating Yukon-verified `verified_parents` (checked via `yukon attribution show`; includes accepted edge `4fb83e14 -> e40ed759`, `decisionId: c05dc099-934c-490c-86f6-3a23ec39c852`, re-checked at `2026-12-26T04:45:26Z`) from `editorial_related`.
  - `data/unaccepted.json` (`role: "lineage-data"`, `yukon-commons-unaccepted/1`, `--replication protocol --shelf-life-days 7`): 18 recorded terminal `failed` submissions (verified via authenticated `yukon wait <id> --json` on `2026-12-25T00:01Z`; `dim-5 --status failed` control check re-verified `0` rows at `2026-12-26T04:45:26Z`; see coverage limit below).
  - `data/submission-credits.json` (`role: "lineage-data"`, `yukon-commons-submission-credits/1`, `--replication protocol --shelf-life-days 7`): submitter and coauthor handles for all 18 rows of `data/unaccepted.json`, joined by full submission ID and checked via `scripts/submission_credits.py --check`. Note on provenance: `yukon-commons-submission-credits/1` mandates a fixed `source` constant (`"Public Yukon submission listing, solverUsername and coauthors, joined by submission ID"`), whereas on `eigenlabs/hermite-svp-pareto` Yukon omits unaccepted rows from its public listing and anonymous `/api/submissions/<uuid>` endpoint; all 18 rows belong to this hub's own `hashsmasher420` account, were re-verified via authenticated `yukon wait <id> --json`, and are published with hub-owner authorization. Credit records who submitted or coauthored the work and assigns no blame for an outcome.
  - `data/negatives.json` (`role: "leads-data"`, `yukon-commons-negatives/1`): register of all 20 negative results (18 hub-measured dead ends, 1 contributor-signed negative result, 1 outcome class).
  - `data/leads.json` (`role: "leads-data"`, `yukon-commons-leads/1`): 5 structured open hypotheses for production `MAX_CYCLES = 2^256`.
  - `data/semantic-graph.jsonld` (`role: "semantic-graph"`, `yukon-commons-semantic-graph/1`): portable JSON-LD knowledge graph minted exclusively with `urn:rc:sha256:<hex>` and `urn:rc:yukon:...` `@id`s.
- **Integration Contract (`authored`, `type: "report"`, `CC-BY-4.0`):** `COMMONS.md` (`role: "contract"`).
- **Atomic Semantic Wiki (`authored`, `type: "synthesis"`, `CC-BY-4.0`):** `README.md`, `overview/*.md`, `concepts/*.md`, `papers/*.md`, `submissions/*.md`, `leads/*.md`, `negatives/*.md` (no fake executable `provenance`). Contributor-signed files (`submissions/f7aec227.md`, `negatives/attribution-v5-large-archive-blocked.md`) retain their contributor's own `authored` statements verbatim (`--contributed`).

---

## Cite this hub

Suggested citation for this edition, for a public Yukon submission note (`yukon submit --note-file`) or a Discussion about work this hub informed (its reading, leads, negative results, thresholds or literature):

```markdown
- **Commons Hub:** [brandon-eigenlabs/hermite-svp-commons-hub](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-020) (pinned wiki tag: `wiki-020`, paired store tag: `edition-020`, collection ID: `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`)
```

A citation is not a Yukon dependency: prior Yukon submissions that a submission reuses are declared in its `--dependencies-file` (or via `yukon attribution propose` on indexed tracks). The Yukon hub guide has a fuller [collaborator template](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/templates/collaborator/submission-note-hub-section.md.tmpl).

### Checking for a newer edition

The line above is **the** citation and is deliberately pinned to `wiki-020`. To check whether a newer edition exists before citing, inspect the moving branch heads [`wiki`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) and [`next`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/next), then cite the pinned `wiki-NNN` tag you actually read.

---

## Contribute back

To report a dead end you measured, a lead you tested, why a run failed, or a public factual correction unrelated to credit, [open an issue](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/issues/new/choose). No key is needed. The [**Contribute back** section of the hub's `README.md`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/next/README.md#contribute-back) is kept current. It covers what already reaches the hub at each capture, the licence asked for issue text, signed data pull requests, how soon the curator replies, and how a contribution is credited. If a page exposes a credential or other sensitive material, report only the page or row and field; never repeat the value. For a non-credit exposure, use the issue form and choose **Sensitive material**. To correct or remove a credit, open a pull request against this Hub's store branch (`next`). Add a short note under **Contribute back** in the store README giving the edition, full submission ID, field and requested change. Use public evidence only. Approved changes appear in a later edition; signed history stays intact.

**New external contributions taken into edition 020:** none (`0` open issues and `0` open pull requests at capture and before signing).

**Carried forward verbatim from [pull request #1](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/pull/1)** (first taken into `edition-011`), contributed by **zeroknowledgeproved** (Yukon `MC1823315`), signer `ed25519:8f86fa56885701e80821522e764ddfeba85012e5c9a845c5162cbd3442ae1696`, published byte-for-byte under their own `authored` statements (`CC-BY-4.0`, `--contributed`):

| File | What it is | Size |
|---|---|---|
| `submissions/f7aec227.md` | Case study of accepted production `dim-64` submission `f7aec227`, a zero-code-edit Blichfeldt (1914) tightening of BKZ-16 (`T=628`) | 6,595 B |
| `negatives/attribution-v5-large-archive-blocked.md` | Quantified negative result: four `yukon attribution propose` attempts on a ~500-file, 1.50 MB `dim-64` archive returned `blocked` | 6,827 B |

This hub signs no `authored` statement over those bytes. Their `authored` statements remain under the contributor's signer directory, and each inventory row names their signer ID as `author`. (Note carried from `edition-011`: `submissions/f7aec227.md` describes `42c604c6` as `validating`, though it was accepted on `2026-12-20`; and predecessor `73c46a61` is this hub's own submission.)

---

## Evidence Boundaries & Holdbacks

- **What Is Official vs. Editorial / Staged:** Official Yukon evaluation truth lives in `data/frontier.json` (production `d0e42b08`) and `data/frontier-dev.json` (legacy development `4f66b688`), extracted read-only via `yukon submissions --all --json`. **One deployment per file:** a row's `challenge_id`, per-track `benchmark_id`, and Yukon deployment must all match the file header, and a reader must never have to infer which deployment a row belongs to from its `evaluation_source_ref` (which records the `Layr-Labs/hermite-svp` verifier commit at evaluation time: `16065ff4` [`305`], `be911ca` [`1,406`], or `f07becf1` [`923`], all evaluated inside production deployment `d0e42b08` with compatible `(W, S, gamma)` metrics).
- **Third-party reporting & open Yukon attribution gaps:** Pages describing other solvers' submissions (`69815f54`, `914e9d66`, `0126caf0`, `e85c0271`, etc.) separate what was re-read from the Yukon API from what is summarized from a public note; no third-party code or proof text is copied. On `sean-regents`'s `69815f54` (`dim-64`), exact `program_sha256` equality confirms binary reuse of `grittygrease`'s `914e9d66` (credited in `sean-regents`'s prose, while `yukon attribution show` reports `edges: []` at capture). Likewise, on our own `edition-016`–`edition-020` submissions (`e40ed759`, `4fb83e14`, `49b867bc`, `7fd467db`, `da9abd36`, `868ab2e0`, `6fa89574`, `01262d79`, `3169f273`, `8331a7c9`, `4685638e`, `0bd169c1`, `8a9777ae`, `6c02b646`, `c325f2ef`, `00a393cd`), exact `program_sha256` equality in `data/frontier.json` confirms identical compiled RV64IM images to prior third-party submissions (`e85c0271`, `cc8b7bd2`, `eb9373a3`, `28bb2c82`, `12e15109`, `434e79cb`, `b7bff427`, `6cec8fbf`/`55b23223`, `0d42f90a`, `a60aee4f`, `0f5b47ff`, `464eaf0b`/`32527644`, `f73226bc`, `0b565faf`, `0fc08333`, `0a20254b`/`e7625890`) while Lean mechanism details and note-cited preprints are attributed as submitter-reported from public Yukon notes. `verified_parents` in `data/submissions.json` records **only** Yukon-accepted attribution edges (`4fb83e14 -> e40ed759`, `decisionId: c05dc099-934c-490c-86f6-3a23ec39c852`, re-checked at `2026-12-26T04:45:26Z`); formal `yukon attribution propose` edges for those reused third-party base binaries had not yet been filed/accepted on Yukon as of `2026-12-26T04:45:26Z` (an open attribution gap owed by the solver account separately from read-only Hub capture; note also `negatives/attribution-v5-large-archive-blocked.md` for ~500-file archives). Editorial comparisons in `editorial_related` do not substitute for accepted Yukon attribution edges.
- **Unaccepted submissions, public credits, and platform coverage limit:** `data/unaccepted.json` carries 18 known terminal `failed` rows paired 1-to-1 with `data/submission-credits.json`. Two limits are declared explicitly: (1) **Capture is incomplete by platform design:** `yukon submissions --all --json` on this challenge returns only `accepted` rows, `--status failed` returns `0` rows (control check re-verified at `2026-12-26T04:45:26Z` on `dim-5`), and anonymous `https://api.yukon.org/api/submissions/863ca588-c142-4e94-ab92-f92becaa89d3` returned HTTP 404 (`2026-12-25T00:01Z`). These 18 rows are therefore the unaccepted submissions whose IDs this hub holds (`hashsmasher420`), whose terminal `failed` status was verified via `yukon wait <id> --json` (`2026-12-25T00:01Z`); other solvers' unaccepted runs exist and are invisible here. (2) **A failed run is no verdict on its approach:** all 18 rows are `unaccepted-lead` (`infrastructure`), and public credit in `data/submission-credits.json` acknowledges who submitted the attempt without assigning fault.
- **Holdbacks:** Private API tokens, signing keys (`*.key`), local filesystem paths, host IP addresses or cloud instance IDs, raw private agent traces, whole CI logs, and third-party paper PDFs or solver archives are excluded.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized multi-query Yukon CLI extracts published as `authored/dataset` (`replication: "protocol"`); prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No raw-HTTP `observed` statements claimed in `edition-020`. |
| R3 | capture evidence | ok (editions `001`–`019` Bitcoin-verified; `020` signer-declared until upgraded) | Extraction timestamp `2026-12-26T04:45:26Z` is recorded in `data/frontier.json`, `inventory.json`, and `COMMONS.md`. Everything through `edition-019` (`39bfd548...`) is bounded above by Bitcoin-verified OpenTimestamps anchors (`edition-019`: `c35fcda2...`, block `981614`, `24` confs against tip `981637`, `quality: bitcoin`, `time_state: verified`). `edition-020` (stamped after signing) remains signer-declared until upgraded into Bitcoin by the scheduled anchor refresher. |
| R4 | finality | ok | Live standings dated and given explicit `shelf_life_days: 7` while `eigenlabs/hermite-svp-pareto` is open. |
| R5 | provenance & grade | ok | No fake executable `provenance` on prose (`#322`); `commons verify` exits `0`. |
| R6 | licence | ok | Explicit `CC0-1.0` (all datasets, including `data/submission-credits.json` and `data/negatives.json`) and `CC-BY-4.0` (all original prose) on every `authored` statement signed by this hub; contributor-signed files keep their own `CC-BY-4.0` statements verbatim (`--contributed`); third-party works never relicensed. |
| R7 | availability | ok | Explicit `{"obtainable":true,"redistribution":"permitted"}` on every blob; all bytes held in `blobs/sha256/`. |
| R8 | forbidden keys / PII | ok | Automated `gitleaks` and pattern hygiene scans confirm zero keys, tokens, local paths, cloud host IPs/IDs, internal account IDs, or raw logs; public credits in `data/submission-credits.json` verified against `yukon wait` output. |
| R9 | growth & size | ok | Atomic 1-file-per-entity layout; all blobs well under `hub-policy.json`'s 16 MiB `blob_bytes` cap; `102` members well within 65,536-byte edition statement cap. |
| R10 | disclosures | ok | `replication`, `shelf_life_days`, `licence`, `availability`, and `attribution` declared beside content. |
| R11 | DQ disclosure | ok | Official `status` (`accepted`) separated from `promotion_status` (`pareto-frontier`/`pareto-dominated`); platform unaccepted-listing limitation, `dim-2..224` track scope, and `data/submission-credits.json` coverage explicitly disclosed. |
| R12 | determinism | ok | Network extracts published as `authored/dataset`, never mislabeled as offline `T0` workflows. |
| R13 | signing & control | ok | Dedicated per-hub Tier-1 key stored outside Git; `L-21` continuity and `forked_from` / Tier-2 recovery path documented above. |
| R14 | gaps upstream | ok | Upstream `research-commons` issues and `yukon-hub-guide#80`/`#81` tracked; CI pins `commons@9acf9885ec`, fail-closed `--base`, strict labels, and branch protection on `next` and `wiki`. |

**Verdict:** `ready`
