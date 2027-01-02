---
id: local-bitcoin-time-verification
title: "Verifying a Hub's Timestamp Anchors Locally (Headers-SPV, ~82–158+ KiB)"
role: concept
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: COMMONS.md }
---

# Verifying a Hub's Timestamp Anchors Locally (Headers-SPV)

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

A hub that stamps its editions to OpenTimestamps is making a falsifiable claim: *these statements
existed by this time*. A reader who cannot check that claim has to take the hub's word for it, which
is exactly what anchoring was supposed to remove. The obvious way to check it — run a Bitcoin node —
costs hundreds of gigabytes, so in practice nobody checks and the anchor becomes decoration.

It does not have to cost that. A reader who only needs to verify anchors, not validate transactions,
needs **block headers and nothing else**. This hub's reader is configured that way: the `headers-v1/chain` database stores `80` bytes per header plus `~536–537` bytes of file metadata, starting at **81.9 KiB** (`83,816` B = `1,041` headers × `80` B + `536` B at `edition-010`) and growing by `80` bytes per Bitcoin block (`104.7 KiB` on disk at `1,334` headers for `edition-013`; `133.6 KiB` = `136,776` B at `1,703` headers for `edition-014`; `136.2 KiB` = `139,497` B at `1,737` headers for `edition-016`; `140.8 KiB` = `144,217` B at `1,796` headers for `edition-018`; `143.3 KiB` = `146,777` B at `1,828` headers for `edition-019`; `146.0 KiB` = `149,497` B at `1,862` headers for `edition-020`; `148.8 KiB` = `152,377` B at `1,898` headers for `edition-021`; `151.1 KiB` = `154,697` B at `1,927` headers for `edition-022`; `157.9 KiB` = `161,737` B at `2,015` headers for `edition-024`; **`158.0 KiB`** on disk = `161,817` B / `157.5 KiB` raw headers at the single-RPC `2,016`-header Electrum cap [`979776..981791`] as of `2026-12-27T10:15Z`; readers verifying heights `> 981791` paginate `blockchain.block.headers` across multiple `2,016`-header calls or advance the bootstrap to a newer retarget-period start).

## Two ways `commons` can see the chain

`commons` defines two chain providers. The operator-controlled Bitcoin Core node is the one people
reach for; the locally validated header chain (`headers-spv`) is the one the design note calls
*preferred*, and it is the cheap one.

| Approach | On disk | Cost per read |
|---|---|---|
| Bitcoin Core, full | ~700 GB | — |
| Bitcoin Core, `prune=550` | ~6–10 GB | still downloads every block once |
| Headers from genesis | ~75 MB (≈ 490 MB resident) | **≈ 1 s added to every read** |
| **Headers from a bootstrap** | **84 KB** | milliseconds |

The genesis figure is not a deterrent invented here: `commons` documents that a chain synced from
genesis "costs every read on the order of a second and a few hundred MB". Since every read command
re-validates the persisted chain when it loads it, that cost is paid again and again. Bootstrapping
near the tip removes it.

## What a bootstrap is, and what it costs you

`--bootstrap-height H` starts the chain at a retarget-period boundary instead of genesis. The first
**11** headers of the supplied file (heights `H … H+10`) are accepted **without validation** — they
exist to seed median-time-past. Every header above them is fully checked: linkage, proof of work,
the *exact* retarget including rounding and clamping, median time past, and future-time against the
local clock.

That split is the whole trust story, and it should be stated plainly rather than buried:

- **Above the bootstrap, a lying source gains nothing.** Forging that region requires real
  proof of work, which is the same barrier that protects any SPV client.
- **At the bootstrap, you are trusting your source.** Cross-check the block hash at height `H`
  against at least two independent providers before relying on the view.
- **Below the bootstrap, nothing is known.** Anchors there read `unknown-height`, so choose an `H`
  below every anchor you care about.

`commons` deliberately ships **no checkpoint**, so this trust root is the reader's to choose and
never the project's. A reader who sets none syncs from genesis.

## The input nobody documents: bootstrap chainwork

`--bootstrap-work` is **mandatory** alongside `--bootstrap-height` — "a bootstrap names both its
height and the chainwork below it". No public block explorer exposes chainwork. It has to be
computed:

> work per block = `floor(2^256 / (target + 1))`, with `target` decoded from the compact `bits`

`bits` is constant across each 2016-block retarget epoch, so the sum over all blocks below a
retarget boundary collapses to **one `bits` lookup per epoch**, not one per block. For height
979776 that is 486 lookups rather than 979,776.

Check the arithmetic against a value Bitcoin publishes: `bits 0x1d00ffff` (genesis) must yield
exactly `4295032833` = `0x100010001`. If it does not, the decoder is wrong and every later figure
is wrong with it.

## Acquiring headers: not one call per block

The natural REST shape — fetch each block hash, then each header — needs two calls per header. For
~1,000 headers that is ~2,000 calls and a public explorer will rate-limit it (observed: `HTTP 429`
partway through).

The Electrum protocol serves this directly. `blockchain.block.headers(start, count)` returns up to
**2016 concatenated 80-byte headers in a single call**, which is exactly the byte layout
`commons anchor headers sync --from` expects. One call replaced two thousand.

Verify linkage locally before handing the file over, so a truncated or spliced response fails
immediately rather than halfway through a sync.

## Where the state lives

For a git-backed hub the header database resolves to the **git directory**, not the worktree:

```
<hub>/.git/research-commons/headers-v1/chain
```

So it is receiver-local, never committed, never pushed, and `git status` stays clean. For a store
that is not git-backed, `COMMONS_STATE_DIR` must name a directory **outside** the store; pointing it
inside is refused, because the store is the replicated data surface and receipts never belong there.

Receipts are authenticated with a secret local to that directory. **A receipt copied from another
reader is inert** — there is no way to import someone else's verification, which is the point. Every
reader verifies for itself.

## The freshness cliff

Configuring the backend is not the end of it. Default reader policy is:

| Setting | Default |
|---|---|
| minimum confirmations | 6 |
| settled depth | 144 (about a day) |
| maximum view age | 1 h |
| maximum tip age | 6 h |

Reads never touch the network; only `anchor headers sync` and `anchor upgrade` do. So a view goes
stale on its own, and what happens then depends on depth at the time of the last sync:

- fresh view → live `bitcoin` quality;
- stale view, block already **at or past 144 confirmations** at that sync → still `bitcoin`,
  displayed `as of <last sync>`, and it still ranks for priority;
- stale view, block shallower → **`verified-historical`**: the time still displays, but priority is
  no longer computed from it.

The practical consequence is a one-line operating rule: **sync once the anchor has passed 144
confirmations, and it needs no further upkeep.** Syncing earlier buys live quality that decays after
an hour. Finality here is the reader's policy, not a property of the evidence — two readers with
different depth settings can legitimately disagree about priority between close claims, which is why
each discloses the policy fingerprint it used.

## Worked result for this hub

Applied to the `edition-010` anchor, whose calendars attested at heights 980792 / 980758 / 980757:

| | |
|---|---|
| Bootstrap height | `979776` (= 486 × 2016) |
| Chainwork below it | `0x15ffb4b348f194ac0383959c0` |
| Headers synced | 1041 (11 bootstrap + 1030 validated) |
| Database size | **81.9 KiB** |
| Provider / validation | `headers-file` / `headers-spv`, mainnet |

Before: `quality: local`, `time state: backend-unconfigured`, exit 3.
After: **`quality: bitcoin`, `time state: verified`, exit 0**, selected block `980757`, header time
`2026-12-19T06:11:07Z` — about seven minutes after the stamp was submitted.

Note what the exit code does *not* tell you. It was 3 before the upgrade too, when the proof was
merely `pending`; the code alone does not distinguish "no attestation exists yet" from "an
attestation exists but this reader cannot check it". Read the `time state`, not the exit.


## Corroborating bootstrap chainwork across two explorers (and three traps)

Computing `--bootstrap-work` from a single explorer's epoch `bits` still leaves the bootstrap height
dependent on that source. Independent corroboration checks all **486/486** retarget epochs below
height `979776` across two independent explorers (**`mempool.space`** and **`blockstream.info`**):
both return identical compact `bits` for every epoch boundary `0, 2016, ..., 977760`, yielding the
exact same cumulative chainwork `0x15ffb4b348f194ac0383959c0` (and agreeing on block `979775` hash
`00000000000000000001b907f83d232bca3afe94e854b04348725ab63d795cf3` and block `979776` hash
`00000000000000000000c067ef208d790c0c7412a13491415298d39117cb8324`).

Three traps discovered while testing corroboration (filed upstream in `yukon-hub-guide#80` / `#81`,
crediting `shrincspl-us-commons-hub` for the independent re-derivation):

1. **An algebraic rearrangement of the work formula is not a second implementation.** Rewriting
   `floor(2^256 / (target + 1))` into Bitcoin Core's `(~target // (target + 1)) + 1` verifies
   arithmetic identity, not that the input `bits` sequence came from Bitcoin mainnet.
2. **A cross-check inside a single retarget epoch tests only one `bits` value.** Comparing the
   difference in chainwork between two heights in the same 2016-block epoch confirms only that
   epoch's `bits`, leaving the preceding 485 epochs untested.
3. **A verifier handed `--bootstrap-work` cannot test `--bootstrap-work`.** Because `commons`
   accepts the supplied bootstrap height and chainwork as its trust root, any downstream tip
   chainwork check that starts from the same bootstrap is circular; the bootstrap itself must be
   corroborated independently across multiple sources before trusting the view.

## Updated hub header view (as of `edition-045`)

The `headers-v1/chain` database occupies `80 * headers + ~536–537` bytes on disk (`~536–537` B metadata
envelope plus `80` B per Bitcoin block header), so it grows slowly over time while staying tiny:

| Snapshot | Synced Tip | Headers | Raw headers (`80*N`) | On-disk `chain` | Highest Bitcoin-verified edition |
| --- | ---: | ---: | ---: | ---: | --- |
| `edition-010` (`2026-12-19`) | `980816` | `1,041` | `83,280 B` (`81.3 KiB`) | `83,816 B` (`81.9 KiB`) | `edition-010` (`980757`) |
| `edition-013` (`2026-12-21`) | `981109` | `1,334` | `106,720 B` (`104.2 KiB`) | `107,256 B` (`104.7 KiB`) | `edition-012` (`980972`) |
| `edition-014` (`2026-12-24T22:15Z`) | `981478` | `1,703` | `136,240 B` (`133.0 KiB`) | `136,776 B` (`133.6 KiB`) | `edition-013` (`981114`, `365` confs, anchor `00e00d61...`) |
| `edition-016` (`2026-12-25T04:15Z`) | `981512` | `1,737` | `138,960 B` (`135.7 KiB`) | `139,497 B` (`136.2 KiB`) | `edition-015` (`981499`, `14` confs, anchor `2f674328...`; `edition-014` at `981492`, `6bab04cd...`) |
| `edition-017` (`2026-12-25T10:15Z`) | `981541` | `1,766` | `141,280 B` (`138.0 KiB`) | `141,817 B` (`138.5 KiB`) | `edition-016` (`981518`, `24` confs, anchor `5a376a66...`) |
| `edition-018` (`2026-12-25T16:15Z`) | `981571` | `1,796` | `143,680 B` (`140.3 KiB`) | `144,217 B` (`140.8 KiB`) | `edition-017` (`981549`, `23` confs, anchor `88822e19...`) |
| `edition-019` (`2026-12-25T22:15Z`) | `981603` | `1,828` | `146,240 B` (`142.8 KiB`) | `146,777 B` (`143.3 KiB`) | `edition-018` (`981578`, `26` confs, anchor `a6c3b16c...`) |
| `edition-020` (`2026-12-26T04:15Z`) | `981637` | `1,862` | `148,960 B` (`145.5 KiB`) | `149,497 B` (`146.0 KiB`) | `edition-019` (`981614`, `24` confs, anchor `c35fcda2...`) |
| `edition-021` (`2026-12-26T10:15Z`) | `981673` | `1,898` | `151,840 B` (`148.3 KiB`) | `152,377 B` (`148.8 KiB`) | `edition-020` (`981647`, `27` confs, anchor `f35c50e1...`) |
| `edition-022` (`2026-12-26T16:15Z`) | `981702` | `1,927` | `154,160 B` (`150.5 KiB`) | `154,697 B` (`151.1 KiB`) | `edition-021` (`981682`, `21` confs, anchor `0c8c2230...`) |
| `edition-023` (`2026-12-26T22:15Z`) | `981744` | `1,969` | `157,520 B` (`153.8 KiB`) | `158,057 B` (`154.4 KiB`) | `edition-022` (`981712`, `33` confs, anchor `907c1c64...`) |
| `edition-024` (`2026-12-27T04:15Z`) | `981790` | `2,015` | `161,200 B` (`157.4 KiB`) | `161,737 B` (`157.9 KiB`) | `edition-023` (`981758`, `33` confs, anchor `517e419c...`) |
| `edition-025` (`2026-12-27T10:15Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-024` upgraded (`11daeb2c...`, heights `981802/981803`, needs paginated reader `> 981791` to exit `0` locally) |
| `edition-026` (`2026-12-27T16:17Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-025` upgraded (`60a0e4cd...`, heights `981830`, needs paginated reader `> 981791` to exit `0` locally) |
| `edition-027` (`2026-12-27T22:50Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-026` upgraded (`d033672d...`, heights `981876/981877`, needs paginated reader `> 981791` to exit `0` locally) |
| `edition-028` (`2026-12-28T21:14Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-027` upgraded (`d3e227fa...`, heights `981928/981908/981908`, needs paginated reader `> 981791` to exit `0` locally) |
| `edition-029` (`2026-12-29T04:45Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-028` upgraded (`92059729...`, heights `982094/982068/982068`, needs paginated reader `> 981791` to exit `0` locally) |
| `edition-030` (`2026-12-29T10:47Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-029` upgraded (`10934497...`, heights `982110/982110` via `alice`/`bob`, needs paginated reader `> 981791` to exit `0` locally) |
| `edition-031` (`2026-12-29T16:45Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-030` upgraded (`e4467ac3...`, heights `982183, 982171, 982169` via `finney`/`bob`/`alice`, commit `e8c05369`, CI `52563836692` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-032` (`2026-12-29T22:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-031` upgraded (`d42000aa...`, heights `982210, 982205` via `finney`/`alice`, `bob` timed out on that cycle, commit `9eae6fea`, CI `52626271097` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-033` (`2026-12-30T04:43Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-032` upgraded (`36cb3cf5...`, heights `982224, 982233, 982225` via all 3 calendars `alice`/`finney`/`bob`, commit `aea1a367`, CI `52677454264` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-034` (`2026-12-30T10:43Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-033` upgraded (`326b822c...`, heights `982268, 982266, 982268` via all 3 calendars `finney`/`alice`/`bob`, commit `c15bb46a`, CI `52728867061` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-035` (`2026-12-30T16:45Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-034` upgraded (`d6005eef...`, heights `982302, 982300` via `bob` & `alice` [`finney` pending], commit `075b1b5a`, CI `52789766591` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-036` (`2026-12-30T22:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-035` upgraded (`284b2bf7...`, heights `982337, 982337` via `bob` & `alice` [`finney` pending], commit `b6670094`, CI `52851257642` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-037` (`2026-12-31T04:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-036` upgraded (`d1d0fb16...`, heights `982374, 982373` via `bob` & `alice` [`finney` pending], commit `bee4a27a`, CI `52900186532` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-038` (`2026-12-31T10:43Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-037` upgraded (`5fe8327a...`, heights `982406, 982407, 982407` across all three calendars `alice`/`bob`/`finney`, commit `1b1f2f9b`, CI `52946326404` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-039` (`2027-01-01T04:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-038` upgraded (`189ca59c...`, heights `982438, 982436, 982456` across all three calendars `bob`/`alice`/`finney`, commit `15da699e`, CI `52997728011` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-040` (`2027-01-01T10:43Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-039` upgraded (`bb8a7cf1...`, heights `982582, 982600, 982580` across all three calendars `bob`/`alice`/`finney`, commit `6d2bfc9f`, CI `53124364151` green; needs paginated reader `> 981791` to exit `0` locally) |
| `edition-041` (`2027-01-01T16:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-040` upgraded (`7495ec16...`, heights `982613, 982617` via `alice`/`bob` [`finney` pending], commit `411c954d`, CI `53164450150` green; needs paginated reader past `982617` [beyond 1-call `981791` cap] to exit `0` locally) |
| `edition-042` (`2027-01-01T22:43Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-041` upgraded (`f18f0a61...`, heights `982651, 982649` via `bob`/`alice` [`finney` pending], commit `960cd358`, CI `53209172427` green; needs paginated reader past `982651` [beyond 1-call `981791` cap] to exit `0` locally) |
| `edition-043` (`2027-01-02T04:43Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-042` upgraded (`33463b74...`, heights `982682, 982684` via `bob`/`alice` [`finney` pending], commit `79f6eb8a`, CI `53248250995` green; needs paginated reader past `982684` [beyond 1-call `981791` cap] to exit `0` locally) |
| `edition-044` (`2027-01-02T10:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-043` upgraded (`d914bdb9...`, heights `982722, 982719, 982719` across all 3 calendars `bob`/`alice`/`finney`, commit `104e2287`, CI `53283345355` green; needs paginated reader past `982722` [beyond 1-call `981791` cap] to exit `0` locally) |
| `edition-045` (`2027-01-02T16:44Z`) | `981791` *(1-call cap)* | `2,016` | `161,280 B` (`157.5 KiB`) | `161,817 B` (`158.0 KiB`) | `edition-044` upgraded (`2bb70437...`, heights `982759, 982759, 982762` across all 3 calendars `alice`/`finney`/`bob`, commit `fca7f634`, CI `53323297170` green; needs paginated reader past `982762` [beyond 1-call `981791` cap] to exit `0` locally) |
