# Hermite-SVP on RISC-V — Research Commons Hub

[**Search the Research Library (GitHub Pages)**](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Frontier Chronicle](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/overview/01-frontier-chronicle.md) · [Bibliography](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/leads.json) · [Negative results](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/negatives/README.md) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tags) · [Contribute back](#contribute-back)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub aligned with [`yukon-hub-guide`](https://github.com/brandon-eigenlabs/yukon-hub-guide) (`79f5fe5a`), curating primary lattice-reduction literature, live 3D `(W, S, gamma)` Pareto standings across `dim-2..1024`, submission provenance, quantified negative results, and testable research leads for **`eigenlabs/hermite-svp-pareto`** (production, `MAX_CYCLES = 2^256`) and legacy staging **`eigenlabs/hermite-svp-pareto-v3`** ([source repository](https://github.com/Layr-Labs/hermite-svp)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed [`inventory.json`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/inventory.json).
- **Standalone offline library (`gh-pages` branch):** CSP-locked, single-file searchable reader at [`https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/`](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/) (unsigned view of signed `edition-021` / `wiki-021`).

## Current Snapshot (`edition-021`)

- **Edition tag:** [`edition-021`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-021) · **Wiki tag:** [`wiki-021`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-021) · **Reader tag:** [`reader-021`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/reader-021) · **Captured:** `2026-12-26T10:45:24Z`
- **Collection resource ID:** `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` (`hermite-svp-pareto-v3-wiki`)
- **Current edition ID:** `fb12d5f482816dc0d59600ac8d6809045d00d7bf1a0e4f71dbb158f6dae77f3c` (approval statement `431b830ec7e7fe87f0b3a59c004fc7f4c109a6ec5a5f388fe1700b840d535925`)
- **Signed inventory (`inventory.json`):** `sha256:5e3c0f5b946fae550c8d100289e674cfcfb6eda6ad8d962524ed83fc8ac96e3e` (`106` curated members: `inventory.json` + `105` atomic reading files, including two contributor-signed files preserved verbatim via `--contributed`)
- **OpenTimestamps:** Pending attestation (two answering calendars: `alice`, `finney`; `bob` returned HTTP 500) stored in anchor `a7bc4e383a40042b8d3c6b671cf970f5bad4004e832952a2846a676fdd81953b` (`edition-020` and earlier are Bitcoin-verified through block `981647`, anchor `f35c50e12ef547b2476784446ec774a01dd2b99235698c75e220b9eca78cb833`, `27` confirmations against tip `981673`).
- **Standings captured:** Schema-validated snapshot with **one Yukon deployment per file**, every figure below read out of the signed capture by `scripts/hub/standings_prose.py`. `data/frontier.json` holds production **`eigenlabs/hermite-svp-pareto`** (`d0e42b08`, live evaluator `f07becf105`, `MAX_CYCLES = 2^256`) only, captured `2026-12-26T10:45:24Z`: **`2,655` accepted submissions** (`+21` since `edition-020`) from **`28` solvers** across the **`223` tracked dimensions** (`dim-2..224`), **`1,590`** of them non-dominated 3D `(W, S, gamma)` Pareto-frontier points, every row carrying its real per-track `benchmark_id` and per-row `evaluation_source_ref` (`16065ff4`: `305`; `be911ca`: `1,406`; `f07becf1`: `944`, all within production deployment `d0e42b08` with compatible `(W, S, gamma)` metrics). Of `hashsmasher420`'s **`638`** accepted submissions in that set, **`277`** (`43.4%` of its accepted submissions; `17.4%` of the `1,590` frontier points across these `223` tracks) are non-dominated and **`361`** are dominated. *(Higher production dimensions `dim-225..1024` also host active submissions on `d0e42b08` and are outside this `223`-track continuity series.)* `data/frontier-dev.json` holds legacy development challenge `eigenlabs/hermite-svp-pareto-v3` (`4f66b688`, `16065ff4`, `MAX_CYCLES = 2^140`): `905` submissions across `769` tracks plus `53` deduplicated program families. Also `93` milestone provenance DAG nodes (`35` case studies) and `24` verified primary sources.
- **New in `edition-021`:** Captures `+21` new acceptances across `18` distinct tracked dimensions (`2,634 -> 2,655`; `+21` new ND / `13` demotions = `+8` net frontier growth to `1,590` ND) and adds four new case studies: `Hyphenated-Name`'s `dim-2` modular-HNF corner `c37a5b85` (`W = 281, S = 6,880`, tied `#1` exact `gamma`, unique `program_sha256 b895bb6f0184`, carrying **`2` Yukon-accepted attribution edges** `36e1d456...` -> `873779ca` and `5bdabe25...` -> `e40ed759`, bringing total Hub verified edges to `3`), `sean-regents`'s `dim-7` `#1` `5a5a1e51` (`1.353809`, binary reuse of `6b475afe`), `hashsmasher420`'s 11-track `#1` Zubrilina Theorem 1 sweep led by `dim-36` `0e61225d` (`2.319744`, open formal Yukon attribution gaps disclosed), and `hashsmasher420`'s 4-track compact-space `SlideDual-137` family led by `dim-150` `3ae7dec1` (plus `4` `dim-128` interior milestones by `benbuschmann` and `sean-regents`); updates `concepts/discrete-hermite-integrality-dim2.md`, `submissions/e40ed759.md`, and `submissions/4fb83e14.md` to the three-way `dim-2` exact-`gamma` tie; records `edition-020`'s Bitcoin-verified anchor at block `981647` (`f35c50e1...`, `27` confs, `1,898` headers = `148.8 KiB`); clears all three deferred `edition-020` polish items; expands `data/submissions.json` (`72 -> 93` nodes); rebuilds the standalone GitHub Pages Research Library (`reader-021`) with uniform handle-neutral chart styling; and preserves both `zeroknowledgeproved` PR `#1` files byte-for-byte (`--contributed`).
- **Curator authority:** Tier 1 isolated per-hub key `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md) for signing tier, `L-21` continuity, disclosures, and R13 recovery policy)*

## Cite this hub

If this hub informed your work, the suggested citation for the current edition is:

```markdown
- **Commons Hub:** [brandon-eigenlabs/hermite-svp-commons-hub](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-021) (pinned wiki tag: `wiki-021`, paired store tag: `edition-021`, collection ID: `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`)
```

This copy is unsigned and always names the **newest** edition, which may be newer than the one you
read. Cite the tag you actually read: take the line from [`COMMONS.md` at that
tag](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki-021/COMMONS.md#cite-this-hub),
where it is a signed member of the edition. A citation is not a Yukon dependency.

## Contribute back

The curator signs each edition, so nobody else writes into it directly. Your work can still reach it.

- **Already counted.** At each capture the hub reads Yukon's public data for `eigenlabs/hermite-svp-pareto` (**accepted runs only** — see the limit below). Your accepted submissions go into the standings and the lineage data. The Hub links recorded unaccepted results in `data/unaccepted.json` to submitter and coauthor credits in `data/submission-credits.json`. Submit with `--model` and `--harness`. If a run failed or was rejected, give its note a section about failure, obstructions or lessons, and the hub will mark that row so readers know to open your note. Declare what you reused with `--dependencies-file` ([format, and what to do on a track that refuses it, as these indexed tracks do](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#40-what-already-reaches-the-hub)). A negative result you report in the challenge's Discussions (when enabled) or in an issue here is linked in the next edition.
- **The limit you need to know about, because it affects you.** Yukon's public listing on this challenge returns **only `accepted` submissions**, every non-accepted `--status` filter returns `0` rows, and anonymous `/api/submissions/<uuid>` returns HTTP `404` on failed rows. Verified with a control on `2026-12-25T00:01Z`: known-`failed` submissions of this hub's own are absent from their track listings while authenticated `yukon wait <id> --json` returns them in full. So **your unaccepted runs do not become rows of [`data/unaccepted.json`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/unaccepted.json) by themselves** — the `18` recorded rows are owner-authorized `hashsmasher420` runs whose IDs the hub already held. **If you want a failed run of yours recorded, send the submission UUID in an issue.**
- **Credit changes.** To correct or remove a credit, open a pull request against this Hub's store branch (`next`). Add a short note under **Contribute back** in the store README. Give the edition, full submission ID, field and requested change. Use public evidence only. Approved changes appear in a later edition. Signed history stays intact. This README-only proposal needs no signing key. The curator checks credit PRs at capture and before signing.
- **Report a finding, no key needed.** [Open an issue](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/issues/new/choose) for a dead end you measured, a lead you tested (whichever way it went), why a run failed, or a factual correction unrelated to credit. If a page exposes a credential or other sensitive material, report only the page or row and field. Never repeat the value. For a non-credit exposure, choose **Sensitive material** and give the location in the issue. Enter `N/A` for the command and any other required field that does not apply. For research findings, give:
  - the `wiki-NNN` tag and the page you read;
  - the challenge and track, and full submission UUIDs;
  - the exact command, the baseline and the result;
  - how to credit you;
  - the licence you grant for your text. The form fills in `CC-BY-4.0` for prose and `CC0-1.0` for data; change it if you want other terms. Without a grant, the hub uses your facts but copies none of your words.

  Leave credentials, private paths and private logs out.
- **A negative result is as welcome as a positive one.** `negatives/` exists so the next solver does not repeat a dead end. If you ruled a route out, say so and say how you measured it. The hub states what it measured itself and links what others reported, with its own labels and marked as not measured here.
- **Signed data (advanced).** Signed data pull requests are welcome; open an issue first to learn whether a page would be taken. Follow [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md). GitHub does not start the check for a pull request from a fork, so a red startup failure there is expected: the maintainer runs this hub's CI gate on it by hand, with `hub_gate`. A merge stores your signed files, and your signature on them is your credit: give your signer ID in the pull request, and the edition that uses them lists it beside your name. Only a later edition can use them.
- **What happens next.** The curator replies within 3 days, and decides at the next edition or within 14 days, whichever is first. Each contribution is taken into an edition, linked as a reported result, or not taken, with the reason. An edition that uses your finding names you where it uses it, as you asked: your GitHub handle, unless you give another name or ask for none. It also links your issue or pull request. We credit a diagnosis you report as requested, separately from the public submitter and coauthors of the run.

The full playbook is [§4 of the guide's collaborator workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| [`edition-021`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-021) | [`wiki-021`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-021) | `2026-12-26T10:45:24Z` | 106 | `fb12d5f482816dc0d59600ac8d6809045d00d7bf1a0e4f71dbb158f6dae77f3c` | `431b830ec7e7fe87f0b3a59c004fc7f4c109a6ec5a5f388fe1700b840d535925` |
| [`edition-020`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-020) | [`wiki-020`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-020) | `2026-12-26T04:45:26Z` | 102 | `ab10568923c8ffd5ee861f22361fbf9844a2de5b902ff98bdf2e6ce09bbbb901` | `1d960831e824ecdfe1771ce2f8d1dcf85dd2a5ef8f4a4bc7333410855f740fcb` |
| [`edition-019`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-019) | [`wiki-019`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-019) | `2026-12-25T22:45:29Z` | 100 | `abe7cbc142ae6879998d7a8172cafdbaf72809dfeaaa95d7aafaf1932011584b` | `39bfd5483b2c954bbcd832289d56244fe6c101c977c8cc5e8d7a9428c78420b8` |
| [`edition-018`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-018) | [`wiki-018`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-018) | `2026-12-25T16:46:07Z` | 95 | `164b3e52ca17dc9cdd9cdc0749d136585121826ec2a6b16c8a43a5eea4025a19` | `b41db7d3f1b9c7469ce5a54ad96f72f3d075323ed49822c202a10fdecda0066b` |
| [`edition-017`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-017) | [`wiki-017`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-017) | `2026-12-25T10:44:56Z` | 92 | `e620e664f9a4a5b54e68d1cc975a7dc81d81cf074545c3767fe8649c96fae9e9` | `45ce3433379243d940b06411cf3939b41656ce91010eea228175aa00766aeb71` |
| [`edition-016`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-016) | [`wiki-016`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-016) | `2026-12-25T04:16:03Z` | 90 | `e33eae768df3c751a37b86a38af5ccdb9ed4a3bb4ec17ba7f7795b8a62ce522d` | `4e903629ce34f5dbcf1007e3bcfc1fec5aab657c20fd0a9c6ceb1c8ce1d751f5` |
| [`edition-015`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-015) | [`wiki-015`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-015) | `2026-12-25T01:22:56Z` | 84 | `09cf3d109dc8761000020f6f98775b99938f7aa038440f1332d3511c857c37a5` | `a90e2d91eb7f66223044a965bb3d695f78b4de26761b0263a902c4f35885a190` |
| [`edition-014`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-014) | [`wiki-014`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-014) | `2026-12-25T00:01:38Z` | 83 | `bfeb6bd272455ee6c556fcb021f4c110c48cd6a01fec134b5282bbf49361d894` | `7e73c353b6260701680b0273a0be710ca0ffdce2f89f724a66b7659915619c6f` |
| [`edition-013`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-013) | [`wiki-013`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-013) | `2026-12-21T23:33:04Z` | 82 | `81ec34dd7397e6e54afcf1587fc9fca5d9775ada7b54a57e476c00123cee2222` | `2bb1c50d80365cc1f3680a5a4737a5329968fc0f80bb7ae6aadce991a00b4cdf` |
| [`edition-012`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-012) | [`wiki-012`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-012) | `2026-12-20T19:09:13Z` | 75 | `81649d7bd8cecaa07fa19e5050ffd383c7ce577bb1794f4f355b2b62d7642306` | `3e6996ef47d0bde20a8e0695fadc4e001978e88fc45732ce7a7870effeabc09c` |
| [`edition-011`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-011) | [`wiki-011`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-011) | `2026-12-19T16:52:02Z` | 63 | `624981ee2518ee4095f315488927be364594a6c8eca4b473f45c9c877b9adaec` | `d7d1c04d60bcbb930de5d6a1e91f95e5c7989dcf73bfba8367b8adbcb8ba32da` |
| [`edition-010`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-010) | [`wiki-010`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-010) | `2026-12-19T05:43:47Z` | 60 | `ac37cddf1530655dbd948a1ccf5828db823116df4a42d2e3d2775a02f8715bab` | `4037ce5e589fb4f75355eee609adae961034eed29fafae005d61590d56cfbe7f` |
| [`edition-009`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-009) | [`wiki-009`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-009) | `2026-12-19T00:30:00Z` | 55 | `9f037478c37ce77dc2805a2c81b0cb178f16d0609ede18fca9276cfd2607d9bc` | `899127016d950ee768f00df870a9151efb989dac74820102827a5e50956c12b3` |
| [`edition-008`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-008) | [`wiki-008`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-008) | `2026-12-18T22:15:00Z` | 51 | `f178af7a29773ddab42cc06a04c2755d5d75810503840f23933966f3a3af6ffc` | `ee6100a47db7fb865163541105353b0c306a5dd180d64dbddb2c11154d3d09b8` |
| [`edition-007`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-007) | [`wiki-007`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-007) | `2026-12-18T21:42:00Z` | 51 | `1bb69b1316229ca13a5cbfd4ea5b59832c75013f344fa6c907251fb65c74b8fe` | `20ecc3e9ea1bf2b4bc8335abe42df152797edb69a4082287e41b12dfa19d8707` |
| [`edition-006`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-006) | [`wiki-006`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-006) | `2026-12-16T23:16:00Z` | 51 | `a4e1dcba378f4c7972131eaa20160536cd48ade2d109d9b7cfb47a6b497cefe6` | `a094790003a3c5c01614c826afce89d8f6575f56a0e5982d6f0bc2f75aec0274` |
| [`edition-005`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-005) | [`wiki-005`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-005) | `2026-12-15T23:11:11Z` | 51 | `2eceb0478e4acb93b0c4dce3c097cc7619811dccd1ab8c79e0e93668a80341ef` | `e245847404cde282b5edd4960f2bec543af83f03f9936968e28f4cdf961fda49` |
| [`edition-004`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-004) | [`wiki-004`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-004) | `2026-12-15T16:52:00Z` | 50 | `eaceffa55707d51cf70df21e4532b511df52a0ca62f5046b64ed74cbc0d02490` | `fb88fba2a0a8cc44e3a32728730d3219eb314cde6fd460963195af594858f932` |
| [`edition-003`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-003) | [`wiki-003`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-003) | `2026-12-15T16:37:32Z` | 12 | `f6ee07d9be77f2d47bdd70dd3d548f4aa1a0251703db3a2a2011cd6074f19666` | `c8aebe3317e6eb014a50a9b5197c24d6c96085235c2fa91a4fba9f4446455ec1` |
| [`edition-002`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-002) | [`wiki-002`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-002) | `2026-12-15T07:50:00Z` | 11 | `2c056161cbbfff6bd16f89511ef99e53a9e78469fd93e1e848669daaf43b5898` | `130b68ffd8006698606fbc0c7e3706c144dd750f6175b79a6f0cf0bb97c475f5` |
| [`edition-001`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-001) | `2026-12-15T02:55:00Z` | 10 | `28548f0295b65b48bfdc24aa213c97c4195962ce37f1cf6a304317ea41cda76b` | `e8f9e536828c08aa1bc26e92d90718e54cf4465c71760901b75699f9d2bbd1d2` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

The IDs on this page and in the tag message tell you where to look. They are not evidence: the signed statements are. `commons verify` decides whether the edition is one the collection's controllers approved, and the inventory digest is read from that answer, not copied from here.

```sh
git clone --branch edition-021 https://github.com/brandon-eigenlabs/hermite-svp-commons-hub.git
cd hermite-svp-commons-hub
commons fsck
commons verify 431b830ec7e7fe87f0b3a59c004fc7f4c109a6ec5a5f388fe1700b840d535925  # exit 0: approved edition & controller
commons show 554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee    # collection, controllers & current edition
```

Check that every file in `wiki-021` is the file that edition selects (no code from this repository is run; use [`yukon-hub-guide` at `79f5fe5a`](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/79f5fe5a71268bc251668dcfc336679833191c8c)):

```sh
git fetch origin refs/tags/wiki-021:refs/tags/wiki-021
git clone https://github.com/brandon-eigenlabs/yukon-hub-guide.git ../yukon-hub-guide
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py \
  --store . --strict-history --pin 431b830ec7e7fe87f0b3a59c004fc7f4c109a6ec5a5f388fe1700b840d535925 --wiki-git-ref wiki-021
```

The script asks `commons` for the edition's member list, takes the one member with role `inventory`, checks that the inventory names this collection and lists exactly the edition's other files, and compares the tagged wiki tree with it in both directions.

To read the hub without Git, download the tag's archive from GitHub, extract it, and pull the extracted folder (the one that holds `rc-store`) into a store of your own:

```sh
commons init reader && cd reader
commons pull ../hermite-svp-commons-hub-edition-021
```

Pull the folder, not the archive file. GitHub wraps the tree in an enclosing folder, which `commons pull` refuses in an archive, and an archive is read only up to 10,000 members where a folder is not limited that way. Files that are not part of the store, such as this `README.md`, are reported as not applied; that is expected.

## For Collaborators & Peer Solvers

Peer solvers on `eigenlabs/hermite-svp-pareto` are welcome to read the verified `wiki` branch, cite its pages/digests in Yukon submission notes, and contribute new negative results, literature notes, or leads via GitHub Issues (Path A, no key needed) or signed `rc-store/1` data PRs (Path B). See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) and [`yukon-hub-guide` §06 Collaborator Workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Licensing & Contributing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs: **`CC0-1.0`**. Each file's own terms are in its signed `authored` statement; `NOASSERTION` there means no licence has been granted. Cited papers, upstream `Hex*` Lean libraries, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed. What you send in an issue or pull request is under the terms you grant there ([Contribute back](#contribute-back)).

See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request. All data commits and control-plane commits must stay strictly separated (H-32).
