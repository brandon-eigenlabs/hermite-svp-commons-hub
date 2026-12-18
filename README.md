# Hermite-SVP on RISC-V — Research Commons Hub

[**Read the wiki**](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Frontier Chronicle](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/overview/01-frontier-chronicle.md) · [Bibliography](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/data/leads.json) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub aligned with [`yukon-hub-guide`](https://github.com/brandon-eigenlabs/yukon-hub-guide), curating primary lattice-reduction literature, live 3D `(W, S, gamma)` Pareto standings across `dim-2..1024`, submission provenance, quantified negative results, and testable research leads for **`eigenlabs/hermite-svp-pareto`** (production, `MAX_CYCLES = 2^256`) and legacy staging **`eigenlabs/hermite-svp-pareto-v3`** ([source repository](https://github.com/Layr-Labs/hermite-svp)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by hardened `.github/workflows/hub-check.yml` (`16 MiB` `limits.blob_bytes`, fail-closed `--base`, strict `unreferenced,FORK,detached` label gate).
- **Rendered reading mirror (`wiki` branch):** 100% byte-identical projection of the current edition's endorsed blobs mapped by signed [`inventory.json`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/inventory.json).

## Current Snapshot

- **Edition tag:** [`edition-007`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-007) · **Wiki tag:** [`wiki-007`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-007) · **Captured:** `2026-12-18T21:42:00Z`
- **Collection resource ID:** `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee` (`hermite-svp-pareto-v3-wiki`)
- **Current edition ID:** `1bb69b1316229ca13a5cbfd4ea5b59832c75013f344fa6c907251fb65c74b8fe` (approval statement `20ecc3e9ea1bf2b4bc8335abe42df152797edb69a4082287e41b12dfa19d8707`)
- **Signed inventory (`inventory.json`):** `sha256:e88a92214850383bea5876ab1dce7202a4c4f27e8e3b806f3860ada11dc76f6d` (`51` curated members: `inventory.json` + `50` atomic reading files)
- **Standings captured:** Yukon production **`eigenlabs/hermite-svp-pareto`** (`d0e42b08`, `be911ca`, `MAX_CYCLES = 2^256`, `1,235` total submissions across `10` active solvers; **44/44** BKZ bundles live across **15** tracks `dim-4..224`: `26` Wave-1/2 baseline replays + **18/18** newly accepted Wave-3 Blichfeldt & interior Pareto uploads under `hashsmasher420`, **18/18** active 3D Pareto points and **15/15** #1 best-γ track champions) alongside the complete `769`-track / `905`-submission dev-v3 archive, `30` milestone provenance DAG nodes, `24` verified primary sources, and `53` deduplicated program families
- **Curator authority:** Tier 1 isolated per-hub key `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki/COMMONS.md) for signing tier, `L-21` continuity, disclosures, and R13 recovery policy)*

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| [`edition-007`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-007) | [`wiki-007`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-007) | `2026-12-18T21:42:00Z` | 51 | `1bb69b1316229ca13a5cbfd4ea5b59832c75013f344fa6c907251fb65c74b8fe` | `20ecc3e9ea1bf2b4bc8335abe42df152797edb69a4082287e41b12dfa19d8707` |
| [`edition-006`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-006) | [`wiki-006`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-006) | `2026-12-16T23:16:00Z` | 51 | `a4e1dcba378f4c7972131eaa20160536cd48ade2d109d9b7cfb47a6b497cefe6` | `a094790003a3c5c01614c826afce89d8f6575f56a0e5982d6f0bc2f75aec0274` |
| [`edition-005`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-005) | [`wiki-005`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-005) | `2026-12-15T23:11:11Z` | 51 | `2eceb0478e4acb93b0c4dce3c097cc7619811dccd1ab8c79e0e93668a80341ef` | `e245847404cde282b5edd4960f2bec543af83f03f9936968e28f4cdf961fda49` |
| [`edition-004`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-004) | [`wiki-004`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-004) | `2026-12-15T16:52:00Z` | 50 | `eaceffa55707d51cf70df21e4532b511df52a0ca62f5046b64ed74cbc0d02490` | `fb88fba2a0a8cc44e3a32728730d3219eb314cde6fd460963195af594858f932` |
| [`edition-003`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-003) | [`wiki-003`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-003) | `2026-12-15T16:37:32Z` | 12 | `f6ee07d9be77f2d47bdd70dd3d548f4aa1a0251703db3a2a2011cd6074f19666` | `c8aebe3317e6eb014a50a9b5197c24d6c96085235c2fa91a4fba9f4446455ec1` |
| [`edition-002`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-002) | [`wiki-002`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-002) | `2026-12-15T07:50:00Z` | 11 | `2c056161cbbfff6bd16f89511ef99e53a9e78469fd93e1e848669daaf43b5898` | `130b68ffd8006698606fbc0c7e3706c144dd750f6175b79a6f0cf0bb97c475f5` |
| [`edition-001`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki-001) | `2026-12-15T02:55:00Z` | 10 | `28548f0295b65b48bfdc24aa213c97c4195962ce37f1cf6a304317ea41cda76b` | `e8f9e536828c08aa1bc26e92d90718e54cf4465c71760901b75699f9d2bbd1d2` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

```sh
git clone --branch edition-007 https://github.com/brandon-eigenlabs/hermite-svp-commons-hub.git
cd hermite-svp-commons-hub
commons fsck
commons hub check
commons show 554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee
commons verify 1bb69b1316229ca13a5cbfd4ea5b59832c75013f344fa6c907251fb65c74b8fe
commons verify 20ecc3e9ea1bf2b4bc8335abe42df152797edb69a4082287e41b12dfa19d8707
commons verify sha256:e88a92214850383bea5876ab1dce7202a4c4f27e8e3b806f3860ada11dc76f6d
```

Verify that every file in `wiki-007` matches its signed digest in `blobs/sha256/` (zero code execution):

```sh
git fetch origin refs/tags/wiki-007:refs/tags/wiki-007
python3 - <<'PY'
import hashlib, json, pathlib, subprocess

inv_hex = "e88a92214850383bea5876ab1dce7202a4c4f27e8e3b806f3860ada11dc76f6d"
inv_bytes = pathlib.Path(f"blobs/sha256/{inv_hex}").read_bytes()
def git_blob(path):
    return subprocess.check_output(["git", "show", f"wiki-007:{path}"])

assert git_blob("inventory.json") == inv_bytes, "inventory.json mismatch"
inv = json.loads(inv_bytes)
for item in inv["files"]:
    got = "sha256:" + hashlib.sha256(git_blob(item["path"])).hexdigest()
    assert got == item["content"], f"mismatch for {item['path']}: {got} != {item['content']}"
print(f"Verified inventory.json + {len(inv['files'])} reading files.")
PY
```

## Licensing & Contributing

- **Original metadata, standings extracts, lineage DAG, inventory, BibTeX/CSL-JSON, and JSON-LD graph:** `CC0-1.0`.
- **Original semantic wiki syntheses and `COMMONS.md`:** `CC-BY-4.0`.
- **Third-party papers, upstream `Hex*` Lean libraries, and Yukon solver submissions:** Remain under their respective authors' terms; never relicensed here.
- See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening an issue or pull request. All data commits and control-plane commits must stay strictly separated (H-32).
