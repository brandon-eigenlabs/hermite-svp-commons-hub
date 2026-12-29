# Hermite-SVP on RISC-V · Research library

[Search the collection](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/next)

This standalone static library synthesizes primary lattice-reduction literature, live 3D `(W, S, gamma)` Pareto standings across `dim-2..224`, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/hermite-svp-pareto`** (`Layr-Labs/hermite-svp`).

The live reader is an unsigned presentation of selected fields from the paired `edition-NNN` and `wiki-NNN` tags. The build checks the signed approval, the complete wiki path set, and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use a clean store checkout with both `edition-029` and `wiki-029` tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, `playwright-core`, and Chromium (set `CHROME` to a local Chromium executable if needed).

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 29
HUB=/path/to/store-checkout node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 029

`3,001` accepted submissions (`1,782` non-dominated 3D Pareto points) across `223` tracked dimensions (`dim-2..224`) from `30` solvers, `289` lineage nodes (`66` case studies), `24` verified primary sources, `16` concept syntheses, `5` open leads, and `20` negative-result register entries (`18` recorded unaccepted runs with public credits). Overview chart points use uniform dimension-based styling across all participants with build-layer and browser handle-swap neutrality checks. [Evidence notes](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki-029/COMMONS.md).

## Interactive 223-Track Explorer

- **[`#frontier`](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/#frontier)** — **223-Track 3D `(W, S, gamma)` Pareto Frontier Explorer** (exact rational `gamma` and arbitrary-precision `(W, S)` sorting and display)
