# Hermite-SVP on RISC-V — Research Commons Hub (`rc-store/1`)

A content-addressed, cryptographically signed Research Commons (`rc-store/1`, `next` format) Bibliography & Semantic Wiki Hub for the **Hermite-SVP on RISC-V** benchmark (`eigenlabs/hermite-svp-pareto-v3`, source repository [`Layr-Labs/hermite-svp`](https://github.com/Layr-Labs/hermite-svp)).

- **Web-browsable rendered Markdown mirror (`wiki` branch):** [github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) — byte-identical copies of all 10 published blobs (`COMMONS.md`, `bibliography.json`, `bibliography.bib`, `observed-frontier-v3.json`, and Wiki pages `00`–`05`) with clickable GitHub rendering and Mermaid diagrams.
- **Canonical content-addressed store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*`), gated by GitHub Actions `hub-check` (`commons hub check --base`).
- **Issue & PR security process:** [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) (H-31/H-32/H-33 separation + Trail of Bits `sharp-edges` & `insecure-defaults` checklists).

## Scope and Curated Collection

Collection **`hermite-svp-pareto-v3-wiki`** (genesis `554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee`, edition `28548f0295b65b48bfdc24aa213c97c4195962ce37f1cf6a304317ea41cda76b`, `10/10` endorsed members) curates:

1. **Integration Contract (`COMMONS.md`)** — `rc/1` disclosures, holdbacks, recovery policy, and R1–R14 self-review rubric.
2. **Structured Lattice-Reduction Bibliography (`bibliography.json`, `bibliography.bib`)** — 17 entries with Crossref-verified DOIs, IACR ePrint/arXiv/HAL identifiers, pinned Lean FRO `HexLLL` / `hex-lll-theory` commits (`v0.12.0`), and exact mathematical guarantees covering LLL, Bareiss/de Weger integral LLL, Jebelean 2-adic exact division, Schnorr–Euchner BKZ/DeepLLL/SE enumeration, Slide Reduction (Gama–Nguyen & ALNS20), Terminating BKZ (HPS11 & Li–Nguyen), Self-Dual BKZ, Neumaier parabolic bounds, Isabelle AFP `LLL_Basis_Reduction`, Nguyen–Stehlé $L^2$, Micciancio–Voulgaris Voronoi/GaussSieve, and ADRS15 Discrete Gaussian SVP.
3. **Observed Yukon Frontier Snapshot (`observed-frontier-v3.json`)** — pinned snapshot of all 35 accepted submissions across 33 active tracks (`dim-2..1024`, 6 distinct `program_sha256` binaries) on `eigenlabs/hermite-svp-pareto-v3` (`Layr-Labs/hermite-svp@16065ff4045be6e7aee5fdfada67e8c23d1b4a9b`).
4. **Cross-Linked Semantic Wiki (`00-` through `05-`)** — six technical syntheses covering Pareto regimes, fraction-free Bareiss/Schur GSO & tour-independent bit bounds, primal/dual Euclidean & Bézout unimodular insertion, BKZ/SDBKZ/Slide Reduction termination proofs, exact integer block-SVP enumeration & Mathlib v4.36.0 `GeometryOfNumbers` Minkowski bounds, and RV64IM CPS `GuardedRuns` + optimization leads, linked via signed `describes` statements with RFC 8288 IANA `links`.

Selection is **curated** by the hub maintainer key `ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2`.

## Store Layout (`next`)

```text
rc-store                         layout marker: {"layout":"rc-store/1"}
blobs/sha256/<64 hex>            content-addressed immutable blobs
statements/<signer>/<id>         canonical signed rc/1 statements (one per file)
hub-policy.json                  hub admission policy (control plane)
```

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons) at pinned commit `60eab7694d0139f4589a48de874fce1e8c75d974` (`next`), then run inside a clone of `next`:

```bash
commons fsck
commons list
commons show 554f32aa07abedf3c3e46efa1c6246ffbba80b2330d5fd68a6e3030170f398ee
commons verify 28548f0295b65b48bfdc24aa213c97c4195962ce37f1cf6a304317ea41cda76b
commons hub check --base 3fa413483ed95f9cdadd5b74a5d1663a22d943de
```

No code is stored in this hub; all verification is performed purely over `blobs/` and `statements/` against `hub-policy.json` at the base revision. See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening an issue or pull request.
