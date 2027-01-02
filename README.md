# Hermite-SVP on RISC-V · Research library

[Search the collection](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/next)

This standalone static library synthesizes primary lattice-reduction literature, live 3D `(W, S, gamma)` Pareto standings across all `1,023` active tracks (`dim-2..1024`), submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/hermite-svp-pareto`** (`Layr-Labs/hermite-svp`).

The live reader is an unsigned presentation of selected fields from the paired `edition-NNN` and `wiki-NNN` tags. The build checks the signed approval, the complete wiki path set, and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use a clean store checkout with both `edition-043` and `wiki-043` tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, `playwright-core`, and Chromium (set `CHROME` to a local Chromium executable if needed).

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 43
HUB=/path/to/store-checkout node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 043

`8,892` accepted submissions (`6,384` unique non-dominated 3D Pareto points after first-submitter-wins deduplication of `67` exact `(W, S, gamma)` ties from `6,451` raw ND rows; `+209` accepted / `+209` new unique ND minus `2` newly dominated prior ND rows [`60eb7be3` & `f65329be`] across `209` tracks `dim-2, 64, 65, 152..156, 172..255, 257..273, 922..959, 961..991, 993..999, 1001..1024`) across all `1,023` active dimensions (`dim-2..1024`) from `32` solvers (`+1`: `carni-ships`), `390` lineage nodes (`92` case studies, `42` active accepted Yukon attribution edges), `45` verified primary sources, `17` concept syntheses, `8` open leads, and `20` negative-result register entries (`18` recorded unaccepted runs with public credits verified 1-to-1 against `data/submission-credits.json`). Overview chart uses automatic `log10` vertical scaling with uniform dimension-based styling across all participants and build-layer + browser handle-swap neutrality checks. [Evidence notes](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki-043/COMMONS.md).

## Interactive 1,023-Track Explorer

- **[`#frontier`](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/#frontier)** — **1,023-Track 3D `(W, S, gamma)` Pareto Frontier Explorer** (untruncated exact rational `gamma`, arbitrary-precision `(W, S)` sorting and display, and first-submitter-wins tie diagnostics)
