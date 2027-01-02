# Hermite-SVP on RISC-V · Research library

[Search the collection](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/tree/next)

This standalone static library synthesizes primary lattice-reduction literature, live 3D `(W, S, gamma)` Pareto standings across all `1,023` active tracks (`dim-2..1024`), submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/hermite-svp-pareto`** (`Layr-Labs/hermite-svp`).

The live reader is an unsigned presentation of selected fields from the paired `edition-NNN` and `wiki-NNN` tags. The build checks the signed approval, the complete wiki path set, and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use a clean store checkout with both `edition-044` and `wiki-044` tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, `playwright-core`, and Chromium (set `CHROME` to a local Chromium executable if needed).

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 44
HUB=/path/to/store-checkout node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 044

`8,901` accepted submissions (`6,391` unique non-dominated 3D Pareto points after first-submitter-wins deduplication of `67` exact `(W, S, gamma)` ties from `6,458` raw ND rows; `+9` accepted / `+9` new unique ND minus `2` newly dominated prior ND rows [`6b34c924` & `e53dc4a8`] across `9` tracks `dim-3, 145..151, 1024`: `geeknik` `8cfbd528` flagship `dim-1024` sole `#1` tightening `gamma` to `1321112/147` on `e53dc4a8`'s byte-identical Wave-16 binary, `carni-ships` `8d162237` `dim-3` lowest-`W` record `W = 10`, and `carloshmiranda` `dim-145..151` sweep adding `+11` active accepted Yukon attribution edges) across all `1,023` active dimensions (`dim-2..1024`) from `32` solvers, `399` lineage nodes (`95` case studies, `53` active accepted Yukon attribution edges), `45` verified primary sources, `17` concept syntheses, `8` open leads, and `20` negative-result register entries (`18` recorded unaccepted runs with public credits verified 1-to-1 against `data/submission-credits.json`). Overview chart uses automatic `log10` vertical scaling with uniform dimension-based styling across all participants and build-layer + browser handle-swap neutrality checks. [Evidence notes](https://github.com/brandon-eigenlabs/hermite-svp-commons-hub/blob/wiki-044/COMMONS.md).

## Interactive 1,023-Track Explorer

- **[`#frontier`](https://brandon-eigenlabs.github.io/hermite-svp-commons-hub/#frontier)** — **1,023-Track 3D `(W, S, gamma)` Pareto Frontier Explorer** (untruncated exact rational `gamma`, arbitrary-precision `(W, S)` sorting and display, and first-submitter-wins tie diagnostics)
