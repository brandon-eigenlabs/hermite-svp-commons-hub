---
id: sdbkz-and-slide-reduction-rv64im
title: "Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction on RV64IM"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [MicciancioWalter2016, GamaNguyen2008, Neumaier2017, AggarwalEtAl2020]
submissions: [00154f15, 65fd9ee6, c589d6cb-5883-44ac-951c-df3c6e38cac8, 82d31822-23f8-4d68-8318-ffe68e878796, e53dc4a8-bd3a-40ed-a25a-0d012ae98fb9, 8914403b-3733-4266-bb3e-23d6a4a3d9ad, 4a5c358a-9184-4f5d-a75a-567cda704faa, 2a2965a0-6cac-4d41-aed9-d483ef81a311, e39eab06-90b7-4d23-9a98-73a3d0baa636, 5ae1c709-3868-4624-b4c9-1e133fc1ac06, 7922a426-89de-48b8-ad7d-84c8e1ce4c5a]
relations:
  - { rel: motivates, target: concepts/sdbkz-and-slide-reduction.md }
  - { rel: motivates, target: concepts/euclidean-and-bezout-unimodular-insertion.md }
---

# Lead: Self-Dual BKZ (SDBKZ) and Truncated-Tail Slide Reduction on RV64IM

> **Navigation:** [Wiki Home](../README.md) · [Structured Leads (`leads.json`)](../data/leads.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md)

- **Lead ID:** `sdbkz-and-slide-reduction-rv64im`
- **State (`data/leads.json`):** `proof-obligation`

## Hypothesis

Adding a dual block-SVP oracle + top-down dual Bezout unimodular insertion enables certified Self-Dual BKZ (Micciancio-Walter 2016) and Slide Reduction (Gama-Nguyen 2008 / ALNS 2020), tightening the asymptotic root Hermite factor at large n/beta (dim-128..512) with fewer tours T.

## Concrete Test Protocol

Prototype dual cleared-denominator enumeration and top-down intermediate-size-reduced dual insertion in pure Lean 4 first, compare exact (W, gamma) at dim-64 and dim-128 against Blichfeldt-tightened Primal BKZ, then lower to RV64IM only if strictly non-dominated.

## Proof & Resource Obligation

Prove exact dual-projection Bareiss identity, top-down anti-cascade bit-length bound, and pure-integer slide potential Phi(B) = prod d_(j*beta) decrease.

## Stop Criteria

Stop if dual insertion bit-growth forces a wider base tier whose W/S overhead dominates the improved tail exponent for n <= 256.

## Edition 031 Update — Dual-Compressed `D+P` BKZ (`c589d6cb`, `dim-1024` `#1`) & Compact `SlideDual-144` Sweep (`dim-512..896`)

On `2026-12-29`, two independent dual/slide advances landed in high dimensions: (1) `Hyphenated-Name`'s [`c589d6cb`](../submissions/7756cd81.md) paired inversion-free Mode B dual-to-primal basis compression (`Submission/Compressor/`) with half-dual/half-primal (`D+P`) `beta = 169` BKZ tours to set a new **`dim-1024` `#1`** at **`gamma = 9,508.9910`** (`-4.35%` below `a9d3e94c`); and (2) `tlepoint` deployed compact `S = 0.68–2.02 Gbit` 5-Level fixed-point `SlideDual-144` solvers across `dim-512` ([`82d31822`](../submissions/7fb1be69.md), `gamma = 176`), `dim-640` (`a0c19381`, `625`), `dim-768` (`5b791c77`, `2,234`), and `dim-896` (`3f708cd8`, `8,008`), strictly dominating two prior `cryptogakusei` frontier points. Combining `Submission/Compressor/` with Wave-14's `b_2 = 130` 5-level inner ladder, full Self-Dual BKZ chords, or DGS block oracles remains open.

## Edition 037 Update — Wave-16 5-Level `D+P` `BKZ-172` (`e53dc4a8`, First Sub-`9,000` `dim-1024`) & Compact `SlideDual-150`/`148` (`4a5c358a`..`97c027c6`)

On `2026-12-31` (`2026-12-31T04:44:46Z`), the `Submission/Compressor/` + 5-level `b_2 = 130` integration noted above landed at scale in `hashsmasher420`'s **Wave-16 5-Level `D+P` `BKZ-172`** blitz ([`e53dc4a8`](../submissions/e53dc4a8.md), `189` `#1` crowns across `dim-256..1024`), breaking **`dim-1024 < 9,000`** (`8,987.1565`, `-5.49%` vs `c589d6cb`), `dim-896 < 3,000` (`2,806.7375`), `dim-768 < 900` (`897.2671`), `dim-640 < 300` (`291.4009`), and `dim-512` to `95.2911`. In parallel, `tlepoint` pushed compact `S < 2^35`-bit alternating primal/dual `SlideDual` + local `FP192` from `beta_2 = 144` to **`beta_2 = 150` / `148`** across `dim-512, 768, 896, 1024` ([`4a5c358a`](../submissions/4a5c358a.md), `-12.2%` to `-17.7%` tighter `gamma`). Full Self-Dual BKZ chords, `beta >= 173` `D+P` schedules, DGS block oracles, and the then-remaining `220` uncovered `dim-257..493` tracks (`gamma > 10^6`, historical at edition 037; subsequently cut to `209` in edition 038, `19` in edition 039, and `16` in edition 040) remained open.

## Edition 038 Update — Wave-16 Batch-1 Completion (`dim-482..490, 492, 493`, `200/200` Crowns; `209` Uncovered in `dim-257..481`)

At `2026-12-31T10:43:46Z`, the final `11` tracks of `hashsmasher420`'s Wave-16 `D+P` `BKZ-172` Batch-1 sweep (`dim-482..490, 492, 493`, created `04:03Z..04:15Z` and accepted `04:45Z..04:59Z` after `edition-037`'s capture; anchored by `2a2965a0` on `dim-482` = `73.2214`) completed acceptance, bringing Batch 1 to `200/200` `#1` crowns (`189 + 11`), sealing unbroken `#1` coverage across `dim-482..1024`, and leaving **`209`** uncovered tracks in `dim-257..481` (`gamma > 10^6`).

## Edition 039 Update — Wave-16 Batch-2 Sweep (`dim-277..481`, `197` New Crowns; Only `19` Uncovered in `dim-257..1024`)

At `2027-01-01T04:44:52Z`, `197` Batch-2 tracks of `hashsmasher420`'s Wave-16 `D+P` `BKZ-172` sweep (`dim-277..481` excl. the `8` already-covered Batch-1 landmarks `288, 300, 320, 352, 384, 400, 448, 480`; created `2027-01-01T00:03:44Z..04:03:59Z`; anchored by `e39eab06` on `dim-481` = `72.5818` down to `5ae1c709` on `dim-277` = `12.558406`) landed as unique `pareto-frontier` `#1` crowns, extending unbroken `hashsmasher420` `#1` coverage across all `748` consecutive dimensions `dim-277..1024` (plus `dim-256`) and leaving only **`19`** uncovered tracks in `dim-257..1024` with `gamma > 10^6` (`dim-257..271` and `dim-273..276`; `dim-272` already holds `gamma = 20.936` via `sean-regents` `bae669a4`).

## Edition 040 Update — Wave-16 Batch-2 Completion (`dim-274..276`, `200/200` Crowns; Only `16` Uncovered in `dim-257..1024`)

At `2027-01-01T10:43:59Z`, the final `3` tracks of `hashsmasher420`'s Wave-16 `D+P` `BKZ-172` Batch-2 sweep (`dim-276` `f2b7341e` = `12.460990`, `dim-275` `894805c1` = `12.364419`, and `dim-274` `7922a426` = `12.268664`; created `2027-01-01T04:05:12Z..04:07:37Z`) completed acceptance as unique `pareto-frontier` `#1` crowns, bringing Batch 2 to `200/200` (`400/400` total Wave-16 crowns across Batch 1 + Batch 2), extending unbroken `hashsmasher420` `#1` coverage across all **`751`** consecutive dimensions `dim-274..1024` (plus `dim-256`), and leaving only **`16`** uncovered tracks in `dim-257..1024` with `gamma > 10^6` (`dim-257..271` and `dim-273`; `dim-272` already holds `gamma = 20.936` via `sean-regents` `bae669a4`).

## Edition 043–044 Update (`2027-01-02T10:44:23Z`: Batch-3 Seals `dim-172..1024` & `geeknik` `8cfbd528` Tightens `dim-1024` `#1` to `1321112/147`)

In `edition-043`, `hashsmasher420`'s Wave-16 `D+P` `BKZ-172` Batch-3 sweep (`200/200` tracks across `dim-172..273` and `dim-922..1023`, `600` total Wave-16 crowns) closed all remaining `16` uncovered `dim-257..1024` tracks (`gamma > 10^6`: `16 -> 0`). In `edition-044` (`2027-01-02T10:44:23Z`), `geeknik` [`8cfbd528`](../submissions/8cfbd528.md) reused `e53dc4a8`'s byte-identical `50,852 B` RV64IM binary and tightened the closing rational target to `1321112/147` (`~= 8,987.156463`, `-11/294,000` below `e53dc4a8`'s `17974313/2000 = 8,987.1565`), strictly dominating `e53dc4a8` and taking sole `#1` on flagship `dim-1024` (`hashsmasher420` retains `852` consecutive `#1` crowns across `dim-172..1023`). Higher-`beta >= 173` `D+P` schedules, full Self-Dual BKZ chords, and DGS block oracles remain open.
