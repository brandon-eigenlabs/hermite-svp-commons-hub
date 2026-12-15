# Hermite-SVP on RISC-V — Research Commons Hub (`rc-store/1`)

A content-addressed, cryptographically signed Research Commons (`rc-store/1`, `next` format) Bibliography & Semantic Wiki Hub for the **Hermite-SVP on RISC-V** benchmark (`eigenlabs/hermite-svp-pareto-v3`, source repository `Layr-Labs/hermite-svp`).

## Scope and Selection Policy

This hub curates:

1. **Structured Lattice-Reduction Bibliography (`bibliography.json`, `bibliography.bib`)** — pinned DOIs, IACR ePrint/arXiv/HAL identifiers, GitHub commits, and exact mathematical bounds covering LLL, integral Bareiss/de Weger LLL, BKZ/Schnorr–Euchner enumeration, Slide Reduction, Terminating BKZ, Self-Dual BKZ, parabolic bit-defect proofs, Isabelle/AFP verified LLL, Voronoi/GaussSieve, Discrete Gaussian SVP, and Lean 4 `HexLLL` / `hex-lll-theory`.
2. **Observed Yukon Frontier Snapshot (`observed-frontier-v3.json`)** — pinned snapshot of accepted submissions on `eigenlabs/hermite-svp-pareto-v3` across `dim-2..1024`, recording `program_sha256` digests, `evaluatedCommitSha`s on `Layr-Labs/hermite-svp`, and `[W, S, gamma]` Pareto coordinates.
3. **Cross-Linked Semantic Wiki (`00-` through `05-`)** — six technical syntheses covering Pareto regimes, fraction-free Bareiss/Schur GSO & tour-independent bit bounds, primal/dual Euclidean & Bézout unimodular insertion, BKZ/SDBKZ/Slide Reduction termination proofs, exact integer block-SVP enumeration & Minkowski bounds, and RV64IM verification architecture & optimization leads, linked via signed `describes` statements.
4. **Curated Collection Resource (`genesis` + `edition`)** — a single-controller curated collection indexing all published artifacts and their roles.

Selection is **curated** by the hub maintainer key (`ed25519:5aab9d16504b9e5214adc659d868fefd70eeaefb557a59fa58dcd2ab24de71f2`).

## Store Layout

```text
rc-store                         layout marker: {"layout":"rc-store/1"}
blobs/sha256/<64 hex>            content-addressed immutable blobs
statements/<signer>/<id>         canonical signed rc/1 statements (one per file)
hub-policy.json                  hub admission policy (control plane)
```

## Verification

Build the pinned `commons` tool from `research-common/research-commons` at commit `60eab7694d0139f4589a48de874fce1e8c75d974` (`next`), then run:

```bash
commons fsck
commons list
commons hub check --base <baseline-commit>
commons verify <digest-or-statement-id>
commons show <collection-genesis-id>
```

No code is stored in this hub; all verification is performed purely over `blobs/` and `statements/` against `hub-policy.json` at the base revision.
