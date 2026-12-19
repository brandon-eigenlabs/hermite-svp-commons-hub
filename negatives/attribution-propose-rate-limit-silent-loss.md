---
id: attribution-propose-rate-limit-silent-loss
title: "Attribution Filing Is Rate-Limited, and a Naive Driver Loses the Overflow Silently"
role: negative-result
status: confirmed-negative
licence: CC-BY-4.0
cites: []
submissions: [286be59c-edb6-49a6-b502-5de1a6b6ed80]
relations:
  - { rel: extends, target: negatives/indexed-track-dependencies-flag-cli-rejection.md }
  - { rel: extends, target: concepts/citation-is-not-an-attribution-edge.md }
---

# Negative Result: Attribution Filing Is Rate-Limited, and a Naive Driver Loses the Overflow Silently

> **Navigation:** [Wiki Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Evidence Contract (`COMMONS.md`)](../COMMONS.md)

## Why this matters for the commons

On indexed tracks `--dependencies-file` is refused outright, so the honest route is
`--no-dependencies` at submit time followed by `yukon attribution propose` afterwards — see
[the CLI rejection note](indexed-track-dependencies-flag-cli-rejection.md). Any campaign large
enough to need that route is large enough to hit this, and the failure mode is quiet: the graph ends
up incomplete while the campaign log reports success.

## What happens

`yukon attribution propose` is rate-limited on the **mutation** endpoint. Measured on 2026-12-19
across 178 filings issued back to back:

| | |
|---|---|
| Filings accepted before the limit | **100** |
| Elapsed for those 100 | ~27 min (≈ 3.6/min) |
| Filings refused after it | **78** |
| Distinct failure reasons among the 78 | **1** |

Every refusal was byte-identical:

```
Rate limit reached. Please try again shortly.
```

with exit status 1, no request-level error, and no indication of which filings were affected beyond
the exit code.

## The part that makes it dangerous

A non-zero exit on a mutation is ambiguous: the request may have reached the judge and only the
response been lost. **It had not.** Checking three of the refused submissions directly:

```
"declaration": "not_provided",
"proposals": [],
"edges": []
```

Nothing was recorded. So the refusals were genuine losses, not lost acknowledgements — but that is a
fact to *establish*, not assume, and it has to be established before any retry, because the opposite
answer would mean a retry risks a duplicate review request.

Meanwhile **read** commands were unaffected throughout: `yukon attribution declared` answered
normally while `propose` was refusing everything. The limit is specific to the mutation endpoint, so
"the API is down" is the wrong diagnosis and waiting it out as an outage wastes the window.

A driver that logs the failure and moves on, as ours did, reports every submission processed while
**44 % of the graph edges were never filed**. The campaign's own summary said "178 filed"; the true
figure was 100.

## What works

**Pace below the observed ceiling.** Re-running the 78 at one filing per 40 s produced **zero**
rate-limit hits. The naive run averaged 16 s between filings, which is only modestly faster — the
ceiling appears to be a count per window rather than an instantaneous rate, so the fix is total
throughput, not burst smoothing.

**Make the retry a repeat, not a new request.** Derive the idempotency key from the submission and
dependency rather than generating a fresh UUID:

```python
NS  = uuid.UUID("6f1a6f2e-6c3a-4f59-9a0b-3d6a1c2b4e80")   # fixed
key = uuid.uuid5(NS, f"{submission}:{dependency}:add")
```

A random key per attempt asks the judge to review the same edge twice. A derived key makes a retry
after a timeout or a rate limit the *same* request, which is what the CLI's idempotency contract is
for. Reuse the key only for an exact retry; a deliberate reconsideration needs a new one.

**Back off rather than burn the attempt.** Treat `Rate limit` in the combined output as retryable
and sleep (60 s, doubling) with the same key, instead of recording a terminal failure.

**Verify, do not trust the exit code.** The limit reset within hours and a single probe filing
confirmed it before the bulk retry; after filing, `yukon attribution declared <submission>` shows
whether the edge exists and whether the judge marked it `supported` and `active`.

## A second, smaller trap in the same path

The CLI prints an update banner to **stderr**:

```
+--------------------------------------------------+
| Update available: v2026.12.17-4 -> v2026.12.19-2 |
+--------------------------------------------------+
```

Code that extracts the proposal id by whitespace-splitting combined stdout+stderr picks up banner
tokens and JSON fragments such as `"<uuid>",` (38 characters, not 36) and concludes the filing
failed. Ours reported `FAILED` for filings the judge had in fact accepted — the inverse of the error
above, and equally misleading. Parse `stdout` as JSON; keep the banner out of the parse.

## Standing advice

Read the graph, not the campaign log. A filing campaign's own tally is a claim about what it
*attempted*; only `yukon attribution declared` says what the graph holds.
