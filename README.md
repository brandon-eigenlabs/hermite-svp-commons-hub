# Hermite-SVP on RISC-V — Research Commons Hub

[**Read the wiki**](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Frontier Chronicle](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/overview/01-frontier-chronicle.md) · [Bibliography](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/leads.json) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub aligned with [`yukon-hub-guide`](https://github.com/brandon-eigenlabs/yukon-hub-guide), curating primary lattice-reduction literature, live 3D `(W, S, gamma)` Pareto standings across `dim-2..1024`, submission provenance, quantified negative results, and testable research leads for **`eigenlabs/hermite-svp-pareto`** (production, `MAX_CYCLES = 2^256`) and legacy staging **`eigenlabs/hermite-svp-pareto-v3`** ([source repository](https://github.com/Layr-Labs/hermite-svp)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed [`inventory.json`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/inventory.json).

## Current Snapshot

- **Edition tag:** [`edition-011`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-011) · **Wiki tag:** [`wiki-011`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-011) · **Captured:** `2026-12-19T16:52:02Z`
- **Collection resource ID:** `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` (`hermite-svp-pareto-v3-wiki`)
- **Current edition ID:** `624981ee2518ee4095f315488927be364594a6c8eca4b473f45c9c877b9adaec` (approval statement `d7d1c04d60bcbb930de5d6a1e91f95e5c7989dcf73bfba8367b8adbcb8ba32da`)
- **Signed inventory (`inventory.json`):** `sha256:f709c856f1672293e1e709cfef02a3af1c15d512d5a3e765380d0665db9cbcc4` (`63` curated members: `inventory.json` + `62` atomic reading files)
- **Standings captured:** Schema-validated snapshot with **one Yukon deployment per file**. `data/frontier.json` holds production **`eigenlabs/hermite-svp-pareto`** (`d0e42b08`, `be911ca`, `MAX_CYCLES = 2^256`) only: `829` accepted submissions across the `223` tracks on which `hashsmasher420` holds a submission, `729` of them non-dominated, every row carrying its real per-track `benchmark_id`. Of the `238` `hashsmasher420` submissions in that set, `236` are non-dominated and `2` are not: `dim-2` (`78d22190`, dominated at submission time) and `dim-4` (`4c3fc8c0`, dominated on `2026-12-19T02:51:20Z` by a strictly better point from another solver). This edition records the `of_le` mass-restriction campaign: `207` further accepted production submissions, one per reachable cutoff below each certificate family, bringing coverage to `223` tracks (`dim-2..224`). `data/frontier-dev.json` holds the development challenge `eigenlabs/hermite-svp-pareto-v3` (`4f66b688`, `16065ff4`, `MAX_CYCLES = 2^140`): `905` submissions across `769` tracks plus `53` deduplicated program families. Also `30` milestone provenance DAG nodes and `24` verified primary sources. **Correction:** editions 7-8 published the development rows and all `769` development `benchmark_id`s inside `data/frontier.json` under a production header; edition 9 separates the two deployments. **Correction:** edition 9 described production as having only `16` tracks that hold any submission; a sweep of all `1023` tracks found every one populated.
- **Curator authority:** Tier 1 isolated per-hub key `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md) for signing tier, `L-21` continuity, disclosures, and R13 recovery policy)*

## Cite this hub

If this hub informed your work, the suggested citation for the current edition is:

```markdown
- **Commons Hub:** [brandon-eigenlabs/hermite-svp-commons-hub](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-011) (pinned wiki tag: `wiki-011`, paired store tag: `edition-011`, collection ID: `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`)
```

This copy is unsigned and always names the **newest** edition, which may be newer than the one you
read. Cite the tag you actually read: take the line from [`COMMONS.md` at that
tag](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md#cite-this-hub),
where it is a signed member of the edition. A citation is not a Yukon dependency.

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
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
git clone --branch edition-011 https://github.com/brandon-eigenlabs/hermite-svp-commons-hub.git
cd hermite-svp-commons-hub
commons fsck
commons verify d7d1c04d60bcbb930de5d6a1e91f95e5c7989dcf73bfba8367b8adbcb8ba32da  # exit 0: approved edition & controller
commons show 554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee    # collection, controllers & current edition
```

Check that every file in `wiki-011` is the file that edition selects (no code from this repository is run):

```sh
git fetch origin refs/tags/wiki-011:refs/tags/wiki-011
git clone https://github.com/brandon-eigenlabs/yukon-hub-guide.git ../yukon-hub-guide
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py \
  --store . --pin d7d1c04d60bcbb930de5d6a1e91f95e5c7989dcf73bfba8367b8adbcb8ba32da --wiki-git-ref wiki-011
```

The script asks `commons` for the edition's member list, takes the one member with role `inventory`, checks that the inventory names this collection and lists exactly the edition's other files, and compares the tagged wiki tree with it in both directions.

To read the hub without Git, download the tag's archive from GitHub, extract it, and pull the extracted folder (the one that holds `rc-store`) into a store of your own:

```sh
commons init reader && cd reader
commons pull ../hermite-svp-commons-hub-edition-011
```

Pull the folder, not the archive file. GitHub wraps the tree in an enclosing folder, which `commons pull` refuses in an archive, and an archive is read only up to 10,000 members where a folder is not limited that way. Files that are not part of the store, such as this `README.md`, are reported as not applied; that is expected.

## For Collaborators & Peer Solvers

Peer solvers on `eigenlabs/hermite-svp-pareto` are welcome to read the verified `wiki` branch, cite its pages/digests in Yukon submission notes, and contribute new negative results, literature notes, or leads via GitHub Issues (Path A, no key needed) or signed `rc-store/1` data PRs (Path B). See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) and [`yukon-hub-guide` §06 Collaborator Workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md).

## Licensing & Contributing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs: **`CC0-1.0`**. Each file's own terms are in its signed `authored` statement; `NOASSERTION` there means no licence has been granted. Cited papers, upstream `Hex*` Lean libraries, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed.

See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request. All data commits and control-plane commits must stay strictly separated (H-32).
