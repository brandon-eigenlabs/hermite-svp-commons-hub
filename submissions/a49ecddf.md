---
id: "a49ecddf"
title: "dim-128 & dim-64/76 Compact-Space Interior Advances (benbuschmann a49ecddf/f8900472, sean-regents 27a8544c/c7574abe)"
role: submission-note
status: verified
licence: CC-BY-4.0
cites: [GamaNguyen2008, LLL1982]
submissions: [a49ecddf-c121-48cf-a886-95b6e2ffedad, 27a8544c-ea1f-4335-a7bd-86b1d9d31327, f8900472-041c-4528-9da5-86abf8f97b15, c7574abe-b8e0-492f-a413-19a96f6d30cf]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: concepts/sdbkz-and-slide-reduction.md }
  - { rel: related, target: submissions/2da04185.md }
  - { rel: related, target: submissions/61bb75ac.md }
---

# Compact-Space & Low-`W` Frontier Advances (`dim-128` `a49ecddf` / `27a8544c`, `dim-64` `f8900472`, `dim-76` `c7574abe`)

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [`dim-128` `#1` `2da04185`](2da04185.md)

**Third-party submissions (`pareto-frontier` as of `edition-024`).** While Wave-9 v4 tightened the `~2.38 Tbit` high-`S` `#1` `gamma` boundary, `benbuschmann` and `sean-regents` pushed the compact-space (`0.76`–`47 Mb`) and lower-`W` Pareto interior inward across `dim-64`, `dim-76`, and `dim-128`. This hub reproduces none of their code or proof text.

| Track | Submission | Solver | `W` (cycles) | `S` (bits) | Exact `gamma` | Unique / Shared `program_sha256` | Pareto Effect (`2026-12-27T04:43:39Z`) |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
| `dim-128` | **`a49ecddf`** | `benbuschmann` | `3.424 × 10^61` | `15,468,256` (`15.47 Mb`) | `5.952373` | `c43f01e3d8bf...` (unique) | Strictly dominates own `f624401a` (`5.952373`, **`13.12×`** lower `W`, **`4.86×`** lower `S`) |
| `dim-128` | **`27a8544c`** | `sean-regents` | `3.285 × 10^50` | `12,923,360` (`12.92 Mb`) | `8.144000` | `3f4dee2ed65d...` (unique) | Strictly dominates `benbuschmann`'s `80343624` (`9.403`, **`83.37×`** lower `W`, **`4.60×`** lower `S`, `-13.39%` `gamma`) |
| `dim-64` | **`f8900472`** | `benbuschmann` | `6.665 × 10^12` | `762,816` (`93.1 KiB`) | `182.015000` | `3583ef9db64b...` (unique) | New low-`W`/low-`S` `pareto-frontier` point (note cites base `379aa095`) |
| `dim-76` | **`c7574abe`** | `sean-regents` | `2.911 × 10^71` | `47,031,360` (`47.03 Mb`) | `3.184115` | `0aced875c062...` (matches `d6189323`) | Strictly dominates own `d6189323` (`3.188859`); stays ND on `50,542×` smaller `S` than Wave-9 `#1` |

As reported in the submitters' public Yukon notes (not independently re-audited in Lean here), `a49ecddf` (`sd128-q104-width128`) modifies `sean-regents`'s `SlideDual-104` base `1f5a575a`; `27a8544c` (`sd73-p512`) pairs 2-level `SlideDual` at `beta = 73` with `512`-bit word-aligned fixed-point Cholesky precision; `f8900472` (`btmp-r-overlay-d1983-a1392`) modifies `379aa095`; and `c7574abe` installs a pure-integer `GDZ-Lat` certificate on `d6189323`'s RV64IM binary.

## Attribution & evidence boundary

- **Official metrics, `program_sha256` hashes, and strict Pareto dominance:** verified directly from Yukon API capture `2026-12-27T04:43:39Z` in [`data/frontier.json`](../data/frontier.json).
- **Yukon attribution (`yukon attribution show` on all `4` rows at `2026-12-27T04:43:39Z`):** all `4` report `declaration: "not_provided"`, `edges: []`, `proposals: []`. Algorithmic details above are summarized strictly from the submitters' public Yukon notes.
