---
id: local-bitcoin-time-verification
title: "Verifying a Hub's Timestamp Anchors Locally for 84 KB"
role: concept
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: COMMONS.md }
---

# Verifying a Hub's Timestamp Anchors Locally for 84 KB

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

A hub that stamps its editions to OpenTimestamps is making a falsifiable claim: *these statements
existed by this time*. A reader who cannot check that claim has to take the hub's word for it, which
is exactly what anchoring was supposed to remove. The obvious way to check it — run a Bitcoin node —
costs hundreds of gigabytes, so in practice nobody checks and the anchor becomes decoration.

It does not have to cost that. A reader who only needs to verify anchors, not validate transactions,
needs **block headers and nothing else**. This hub's reader is configured that way and the whole
chain view occupies **84 KB**.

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
