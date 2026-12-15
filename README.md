# Hermite-SVP on RISC-V — Rendered Semantic Wiki Mirror (`wiki` branch)

This orphan branch provides a **human-browsable GitHub Markdown mirror** of every content-addressed blob published on the canonical [`next`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/next) (`rc-store/1`) branch of **`brandon-eigenlabs/hermite-svp-commons-hub`**.

Every file below (excluding this landing `README.md`) is **byte-identical** to its immutable `blobs/sha256/<hex>` object on `next`, signed by `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2` and curated in collection **`hermite-svp-pareto-v3-wiki`** (genesis `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`, edition `28548f0295b65b48bfdc24aa213c97c4195962ce37f1cf6a304317ea41cda76b`).

## Semantic Wiki & Curated Artifacts

| Artifact | Role | Licence | Bytes | Exact Content Digest (`sha256`) |
|---|---|---|---:|---|
| [00-concept-map-and-pareto-regimes.md](./00-concept-map-and-pareto-regimes.md) | `wiki` | `CC-BY-4.0` | 10,333 | `sha256:dff4e07c844006a79e68c14316c0d27bfec2d89cb99bd8934d0927d41d40231d` |
| [01-fraction-free-gso-and-tour-independent-bit-bounds.md](./01-fraction-free-gso-and-tour-independent-bit-bounds.md) | `wiki` | `CC-BY-4.0` | 11,887 | `sha256:bc5179133c4e4721cfa6104d58d70769b785369b9770996fa07d64bcc822bc94` |
| [02-euclidean-and-bezout-unimodular-insertion.md](./02-euclidean-and-bezout-unimodular-insertion.md) | `wiki` | `CC-BY-4.0` | 11,585 | `sha256:7a785766131369d7645fee8297f562e380f64d7f92836e37dda76d30af26103b` |
| [03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md](./03-terminating-bkz-sdbkz-and-slide-reduction-proofs.md) | `wiki` | `CC-BY-4.0` | 15,278 | `sha256:55cd21c9322e1ffe37354c1d786051fc840deca5a7928d132dc7b4fc765a88e9` |
| [04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md](./04-exact-integer-block-svp-enumeration-and-minkowski-bounds.md) | `wiki` | `CC-BY-4.0` | 12,720 | `sha256:889aa59577d4f61be9acc0853e66ae5ba32480927e0916546acbab19943cd06b` |
| [05-rv64im-verification-architecture-and-optimization-leads.md](./05-rv64im-verification-architecture-and-optimization-leads.md) | `wiki` | `CC-BY-4.0` | 11,692 | `sha256:5bd427a3f4695629f583988ffa5662f5a41220c1e6a631b8b35a6738fab5d5e6` |
| [bibliography.json](./bibliography.json) | `bibliography` | `CC-BY-4.0` | 20,198 | `sha256:caee481e4e3f12c0f2d29c5379284996c7d6c048577dbf49f2e23d53b5cc760e` |
| [bibliography.bib](./bibliography.bib) | `bibliography` | `CC-BY-4.0` | 8,965 | `sha256:c5b4df17c7fa90cee7266152d5adccee0de9a924a9d9187de34dc0bd1e4fe1c5` |
| [observed-frontier-v3.json](./observed-frontier-v3.json) | `frontier-snapshot` | `CC0-1.0` | 43,117 | `sha256:567780a8211f59fb3a9f796a318851f379c73a96fd95469aa2a0eadd203d4a44` |
| [COMMONS.md](./COMMONS.md) | `contract` | `CC-BY-4.0` | 12,345 | `sha256:0f87cac85c1cf076a27e0edcdb3b0ccdeb08225b442f1775e37039663032c55e` |

## Cryptographic Verification Against `next` (`rc-store/1`)

Build `commons` from [`research-common/research-commons@60eab7694d0139f4589a48de874fce1e8c75d974`](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) (`next`), clone `next`, and verify offline:

```bash
git clone -b next https://github.com/brandon-eigenlabs/hermite-svp-commons-hub.git
cd hermite-svp-commons-hub

commons fsck
commons show 554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee
commons verify 28548f0295b65b48bfdc24aa213c97c4195962ce37f1cf6a304317ea41cda76b
commons hub check --base 3fa413483ed95f9cdadd5b74a5d1663a22d943de
```

To ingest this hub into a separate local Research Commons store under your own reader policy:

```bash
mkdir my-local-store && cd my-local-store
commons init
commons pull ../hermite-svp-commons-hub
```

To contribute new signed artifacts or control-plane improvements, open a PR against **`next`** following [`docs/ISSUE-AND-PR-PROCESS.md`](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/next/docs/ISSUE-AND-PR-PROCESS.md).
