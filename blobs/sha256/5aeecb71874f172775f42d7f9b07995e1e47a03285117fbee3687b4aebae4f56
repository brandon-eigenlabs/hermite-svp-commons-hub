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
- **Timestamp Anchoring Policy (`yukon-hub-guide` §7.4):** This hub **does** publish OpenTimestamps `anchors` statements as of `edition-010`, and the anchors now cover every edition through `edition-012`. Each edition is stamped against three independent calendars (`alice.btc.calendar.opentimestamps.org`, `bob.btc.calendar.opentimestamps.org`, `finney.calendar.eternitywall.com`) and upgraded once all three return Bitcoin paths. The two most recent upgrades, both `2026-12-21`, are `anchors` statement `e1c92de3a11edec739dc1c63758baf45669759c8c66db99b83fd8f6fb86c5845` (`seq: 484`, attestations at Bitcoin heights `980972`, `980974` and `981000`), whose covered head is the `edition-012` approval, and `9d983b51420a124633c3e50c7beeada679c75a4cc14992e4bfc712c9659e64b1` (`seq: 485`, heights `980846`, `980827` and `980822`), whose covered head is the `edition-011` approval. Editions `001`-`010` are covered by the earlier `980757` anchor. **The check is `commons verify <approval-statement-id>`, not a reading of attestation heights and not a grep of statement files for `"bitcoin"`.** Against a header view synced to tip `981109` (`2026-12-21T23:39:20Z`), every edition through `012` reports `quality: bitcoin, time state: verified`: `edition-012` (`3e6996ef...`) at `138` confirmations, `edition-011` (`d7d1c04d...`) at `288`, and `edition-010` (`4037ce5e...`) at `353`. Two corrections this policy now states outright, because both were got wrong here first: **the deepest attestation path establishes the time, not the shallowest**, and **`verified` does not require 144 confirmations** -- 144 is the guide's convention for practical irreversibility, not the threshold `commons` applies (see [the anchor-reading dead end](negatives/anchor-time-read-from-the-shallowest-attestation.md)). Statements published *after* a covered head, `edition-013` included until a later stamp covers it, remain signer-declared. The header view is per-store, expires after one hour, and is re-fetchable in a single Electrum call (`1,334` headers, 104.2 KiB); readers can therefore check the anchors themselves without running a Bitcoin node, see [Verifying a Hub's Timestamp Anchors Locally](concepts/local-bitcoin-time-verification.md). Updates are still pushed via plain `git push`, because `commons push` applies anchor preconditions per commit and the `authored` statements in this hub carry no executable provenance.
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

## Contribute back

To report a dead end you measured, a lead you tested, why a run failed, or a correction, [open an issue](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/issues/new/choose). No key is needed. The [**Contribute back** section of the hub's `README.md`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/next/README.md#contribute-back) is kept current. It covers what already reaches the hub at each capture, the licence asked for issue text, signed data pull requests, how soon the curator replies, and how a contribution is credited.

A negative result is as welcome as a positive one. If you ruled a route out, say so and say how you measured it: that is the whole point of `negatives/`, and it saves the next solver the same dead end.

**Taken into this edition:** [pull request #1](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/pull/1), contributed by **zeroknowledgeproved** (Yukon `MC1823315`), signer `ed25519:8f86fa56885701e80821522e764ddfeba85012e5c9a845c5162cbd3442ae1696`. Two files, published exactly as they signed them:

| File | What it is | Size |
|---|---|---|
| `submissions/f7aec227.md` | Case study of accepted production `dim-64` submission `f7aec227`, a zero-code-edit Blichfeldt (1914) tightening of BKZ-16 (`T=628`) that dominates two of the incumbent's points | 6,595 B |
| `negatives/attribution-v5-large-archive-blocked.md` | Quantified negative result: all four `yukon attribution propose` attempts on a ~500-file, 1.50 MB `dim-64` archive returned `blocked`, prose-only and fully cited alike | 6,827 B |

This hub signs no `authored` statement over those bytes. Their `authored` statements are the contributor's own, held in this store under their signer directory, and each inventory row names that signer ID as its `author`. Their licence grant is `CC-BY-4.0`.

**What the hub checked before taking them in,** and what it did not:

- Both blobs hash to their filenames at the sizes above, and both are published byte-for-byte as signed; the hub edited nothing.
- All four attribution proposals the negative result reports were re-read against production: `bf62b25b`, `f74c5b5e`, `e5e68870` and `076182c5` are each `blocked` under judge `openai/gpt-6-sol/attribution-v5/7e71c0382a53339c`, with the server explanation, timestamps and citation counts matching the page.
- The case study's scoring claim was checked against production `officialMetrics`: `f7aec227` is `accepted` at `W=7348500318273567924220472733`, `S=5868797248`, `gamma=4527/400`, and it does strictly dominate `ff7771f1` (same `W` and `S`, `gamma=686/25`) and `a8c0b31e` on all three.
- **One statement in the case study is now out of date.** It describes submission `42c604c6` as `validating`; that submission is `accepted` as of 2026-12-20. Its `W`, `S` and `gamma` figures are correct. The hub cannot edit bytes it did not sign, so the correction is recorded here rather than in the page, and was raised on the pull request.
- One predecessor the case study credits, `73c46a61`, is this hub's own submission. That is disclosed here because a hub taking in a contribution that cites its own work should say so.

---

## Evidence Boundaries & Holdbacks

- **What Is Official vs. Editorial / Staged:** Official Yukon evaluation truth (`status`, `officialMetrics`, `program_sha256`, `source_sha256`, `trusted_sha256`) lives in `data/frontier.json` (production) and `data/frontier-dev.json` (development), with lineage in `data/submissions.json`, all extracted read-only via `yukon benchmark show --json` and `yukon submissions --all --json`. **One deployment per file:** a row's `challenge_id`, `evaluator_commit` and per-track `benchmark_id` must all come from the same Yukon deployment as the file header, and a reader must never have to infer which deployment a row belongs to from its `evaluation_source_ref`.
- **Third-party reporting:** Pages describing other solvers' submissions (for example `submissions/e85c0271.md` and `concepts/discrete-hermite-integrality-dim2.md`) separate what was re-read from the Yukon API — certified triples, acceptance status, frontier position — from what is only summarized from a public submission note. Mechanisms taken from another solver's note are labeled as not reproduced here, and no third-party code or proof text is copied into this hub. Analytical extrapolations (Mordell small-$\beta$ refinements, Voronoi crossover estimates) are confined to `concepts/` and `leads/` and explicitly labeled as analytical projections, never as official leaderboard standings.
- **Unaccepted submissions and negative results (`edition-012`):** `data/unaccepted.json` carries one row per submission on this hub's tracks that Yukon did not accept, and `data/negatives.json` with `negatives/README.md` registers every negative result the hub states. Two limits are declared rather than implied. **First, the capture is not complete, and cannot be:** `yukon submissions --all --json` returns only `accepted` rows on this challenge and every non-accepted `--status` filter returns none, verified against a control (our own `failed` submission `863ca588` is absent from the `dim-5` listing while `yukon wait` returns it in full). The rows are therefore the unaccepted submissions whose IDs this hub already holds, which in practice means its own; other solvers' unaccepted submissions exist and are not visible here. **Second, a failed run is no verdict on its approach.** The one outcome class in this edition is `unaccepted-lead`, not `refuted-negative`, because no row carries an official value; its cause is inferred from the public run logs and is stated as "probably".
- **Holdbacks:** Private API tokens, signing keys (`*.key`), local filesystem paths, ephemeral agent traces, and third-party paper PDFs or full solver code tarballs are deliberately excluded. **Changed in `edition-012`:** unaccepted submissions are no longer held back. Earlier editions excluded "raw unaccepted queue failures"; this edition publishes them as structured metadata in `data/unaccepted.json`, with run-log excerpts limited to the failing step's last lines and runner paths removed. Raw queue dumps and whole run logs are still not published.

---

## Self-Review Rubric (R1–R14)

| ID | Criterion | Status | Notes |
|---|---|---|---|
| R1 | kind & class | ok | Normalized multi-query Yukon CLI extracts published as `authored/dataset` (`replication: "protocol"`); prose as `authored/synthesis` or `report`. |
| R2 | referent | n.a. | No raw-HTTP `observed` statements claimed in `edition-008`. |
| R3 | capture evidence | ok (through the `edition-012` approval) | Extraction timestamps are self-asserted and recorded in `data/frontier.json`, `inventory.json` and `COMMONS.md`; for everything up to the `edition-012` approval (`3e6996ef...`) they are additionally bounded above by the Bitcoin anchors described in §7.4 above, which `commons verify` reports as `quality: bitcoin, time state: verified` at `138` confirmations against a view synced to tip `981109`. `edition-013`'s own capture timestamp (`2026-12-21T23:33:04Z`) is signer-declared until a later stamp covers it. |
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
