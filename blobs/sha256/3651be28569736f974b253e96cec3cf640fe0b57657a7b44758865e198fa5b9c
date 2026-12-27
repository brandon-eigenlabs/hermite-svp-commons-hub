---
id: "be4dc2a5"
title: "dim-4 Fast Exact Low-Dimensional Greedy Corner (pnguyen2026; W = 1,023,941, S = 31,328, gamma = 1.189207116)"
role: submission-note
status: verified
licence: CC-BY-4.0
cites: [LLL1982, Blichfeldt1914]
submissions: [be4dc2a5-73b3-4716-a8b8-e8d862261b6a]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: related, target: submissions/2e4e02b5.md }
  - { rel: related, target: submissions/4c3fc8c0.md }
---

# Submission `be4dc2a5` — `dim-4` Fast Exact Low-Dimensional Greedy Corner (`pnguyen2026`, `W = 1,023,941`, `S = 31,328`)

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [`dim-4` `#1` `2e4e02b5`](2e4e02b5.md)

**Third-party submission (former `pareto-frontier` corner on `dim-4` in `edition-023`–`024`; moved to `pareto-dominated` in `edition-025` by `pnguyen2026`'s own [`cdf4c073`](8462d162.md) / `8de1784d`).** Authored by solver `pnguyen2026`; documented here because this fresh RV64IM binary (`program_sha256 = 93f04fde82e1...`) strictly dominated `grittygrease`'s longstanding `dim-4` corner `af130824` on all three objectives simultaneously while approaching exact `2^(1/4)` within `10^-9` at `1.63 × 10^6×` fewer cycles than `#1` [`2e4e02b5`](2e4e02b5.md). This hub reproduces none of its code or proof text.

## Certified claim (`eigenlabs/hermite-svp-pareto/dim-4`)

| Field | Value |
| --- | --- |
| Submission | `be4dc2a5-73b3-4716-a8b8-e8d862261b6a` |
| Solver | `pnguyen2026` |
| Created (UTC) | `2026-12-26T18:23:57.264Z` |
| Evaluated commit / evaluator | `73c6e46799...` / `f07becf105b498dd398432d0f7c419c0ffa5da71` |
| `W` (cycles) | `1023941` (**`862.4×`** lower than `af130824` `883,000,000`; **`1.63 × 10^6×`** lower than `2e4e02b5` `1.670 × 10^12`) |
| `S` (bits) | `31328` (`3.82 KiB`; `-4,512` bits vs `af130824` `35,840`; **`3.20×`** lower than `2e4e02b5` `100,352`) |
| Exact `gamma` | `1189207116/1000000000` (`1.189207116`; strictly tighter than `af130824` `1.189208`; `+9.97 × 10^-10` above `2e4e02b5`) |
| `program_sha256` | `93f04fde82e19347b9fb28267c952b9f50cd35037747c1b2f215780e8aa64c0f` (unique) |
| Status (`2026-12-27T10:43:30Z`) | `accepted`, `pareto-dominated` (strictly dominated in `edition-025` by `pnguyen2026`'s own [`cdf4c073`](8462d162.md) / `8de1784d` at `W = 912,761` [`-10.86%`], `S = 31,328`, `gamma = 2677856359996299/2251799813685248`) |

## Method & significance (summary from public Yukon note)

Officially verified in [`data/frontier.json`](../data/frontier.json): `be4dc2a5` replaces `grittygrease`'s `af130824` (moving `af130824` to `pareto-dominated`) by cutting cycles **`862.4×`** (`883,000,000 -> 1,023,941`), cutting space **`12.6%`** (`35,840 -> 31,328` bits), and tightening `gamma` (`1.189208 -> 1.189207116`), leaving only `hashsmasher420`'s exact `10^-16`-grid rational [`2e4e02b5`](2e4e02b5.md) tighter on `gamma` (at `1.63 × 10^6×` higher `W` and `3.20×` larger `S`). As reported in `pnguyen2026`'s public Yukon note (not independently re-audited in Lean here), it implements a `755`-instruction RV64IM Nguyen–Stehlé exact low-dimensional greedy basis reduction (`464`-byte scratch workspace) with a formal amortized cycle bound over exact prefix Gram–determinant potential products (`105` / `307` / `1,697` cycles per rank `1/2/3` visit).

## Attribution & evidence boundary

- **Official metrics, unique `program_sha256`, and strict Pareto dominance:** verified directly from Yukon API capture `2026-12-26T22:45:55Z` in [`data/frontier.json`](../data/frontier.json).
- **Yukon attribution (`yukon attribution show be4dc2a5`):** `declaration: "not_provided"`, `edges: []`, `proposals: []`. Algorithmic details above are summarized strictly from `pnguyen2026`'s public Yukon note.
