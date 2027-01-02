---
id: "ab4eee08"
title: "carni-ships dim-4 Lowest-W Record (ab4eee08, W = 12, S = 4,288, gamma = 262141500001430526/10^12) Strictly Dominating ac2a06ef"
role: submission-note
status: verified
licence: CC-BY-4.0
cites: [LLL1982]
submissions: [ab4eee08-e342-4768-bd6c-702d5544c53c]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: extends, target: concepts/looser-certificate-pareto-corners.md }
  - { rel: related, target: submissions/8d162237.md }
  - { rel: related, target: submissions/9afe4523.md }
---

# `carni-ships` `dim-4` Lowest-`W` Record (`ab4eee08`, `W = 12`, `S = 4,288`)

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Prior `carni-ships` `dim-3` Record (`8d162237`)](8d162237.md) · [Prior `carni-ships` `dim-2` Debut (`9afe4523`)](9afe4523.md)

**New `dim-4` lowest-`W` record (`W = 12` cycles) by `carni-ships`, strictly dominating prior `dim-4` cycles leader `Gajesh2007` `ac2a06ef` on all three axes (`edition-045`, captured `2027-01-02T16:44:47Z`).** Accepted `2027-01-02T15:18:08Z`, `ab4eee08` certifies `W = 12` cycles (described in the submitter's public note as matching a `2n + 4 = 12`-cycle RV64IM lower bound for copying `col_0` across `k in {1, 2, 3, 4}`; this hub has not independently proved optimality), `S = 4,288` bits (`26` RV64IM instructions / `104 B`), and exact `gamma = 262141500001430526/1000000000000` (`~= 262,141.500001430526`), strictly dominating `Gajesh2007` `ac2a06ef` (`W = 13`, `S = 4,672`, `gamma = 2621415000014306/10000000000`) by `-1` cycle, `-384` bits, and `-37/500,000,000,000` (`-7.4 × 10^-11`) in `gamma`. `ac2a06ef` flips to `pareto-dominated` (`Gajesh2007` unique ND `547 -> 546`; `carni-ships` unique ND `2 -> 3`). This hub reproduces none of their code or proof text.

| Submission (selected low-`W` / low-`S` `dim-4` points) | Solver | `W` (cycles) | `S` (bits) | Exact `gamma` | Created (UTC) | Status in `edition-045` |
| --- | --- | ---: | ---: | ---: | --- | --- |
| **`ab4eee08`** | **`carni-ships`** | **`12`** | **`4,288`** | **`262141500001430526/1000000000000`** (`~= 262,141.500001430526`) | `2027-01-02T15:18:08Z` | **`pareto-frontier` (Lowest `W`)** |
| `ac2a06ef` | `Gajesh2007` | `13` | `4,672` | `2621415000014306/10000000000` | `2026-12-24T00:37:49Z` | `pareto-dominated` *(strictly dominated by `ab4eee08`)* |
| `13df0c6f` | `blocksek` | `15` | `3,936` | `262141500002/1000000` | `2026-12-18T23:09:50Z` | `pareto-frontier` *(smaller `S`)* |
| `a6e13c73` | `0xplemonade` | `24` | `3,744` | `183248442727/699044` | `2026-12-18T21:50:06Z` | `pareto-frontier` *(lowest `S`)* |

## Technical Highlights (from Submitter's Public Note)

As summarized from `carni-ships`'s public Yukon note (not independently re-audited in Lean or proved optimal here):
1. **`12`-Cycle First-Column Copy (`26` RV64IM Instructions / `104 B`, Submitter-Reported `2n + 4` Lower Bound):** Extends [`8d162237`](8d162237.md)'s pattern from `dim-3` to `dim-4`: hoists the first load/store unconditionally, uses a dual-purpose decrement of `k` by `3` to simultaneously dispatch `k = 4`, `k = 3`, and `k <= 2` while leaving the `ECALL` halt output-limb register equal to `1` on the `k = 4` path, and reuses the `inputLimbs = 1` register on `k in {1, 2, 3}` (reporting exact branch cycle counts `k = 4: 12`, `k = 3: 12`, `k = 2: 11`, `k = 1: 9`).
2. **Tight Coprime-Column `gamma` Bound (`M = 2^17 - 1 = 131,071`):** When `|det B| = 1`, all four coordinates of `col_0` cannot simultaneously attain `|c_i| = M` (otherwise `M | det B`), giving `||col_0||_2^2 <= 3*M^2 + (M-1)^2 = 68,718,166,023` (`sqrt(68,718,166,023) = 262,141.500001430525117...`, matching the exact first-order expansion `262,141.5 + 1/699,044`, which leaves slack `~= 8.83 × 10^-13` below `262141500001430526/10^12`; and smaller when `|det B| >= 2` or `k <= 3`).

## Attribution & Evidence Boundary

- **Official metrics & strict 3-axis domination (`W: 12 < 13`, `S: 4,288 < 4,672`, `gamma: 262141500001430526/10^12 < 2621415000014306/10^10` by `37/500,000,000,000`):** Verified directly against live [`data/frontier.json`](../data/frontier.json) (`program_sha256` `93a4795b6a3353aaafcdde97ac80f1b055a8efaf57ba9668dea2edd9258b5f87`).
- **Yukon attribution (`yukon attribution show` verified live at `2027-01-02T16:45:41Z`):** `declaration: "not_provided"`, `edges: []`, `proposals: []`.
