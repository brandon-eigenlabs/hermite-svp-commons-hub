---
id: readme-standings-drifted-from-signed-data
title: "Two Editions Published a Standings Summary That Disagreed With the Data They Signed, by About 220 Submissions"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations: []
---

# Two Editions Published a Standings Summary That Disagreed With the Data They Signed, by About 220 Submissions

This is the hub's own publication defect, found while preparing edition 013 and
corrected in it. It is published because a reader of editions 011 or 012 who compared
the prose with the data would have found a contradiction and had no way to know which
side was wrong.

## The measurement

Reading the signed `data/frontier.json` out of each wiki tag:

| Signed in | `captured_at` | Accepted | Non-dominated | This hub's | This hub's non-dominated |
|---|---|---|---|---|---|
| `wiki-010` | `2026-12-19T05:43:47Z` | 829 | 729 | 238 | 236 |
| `wiki-011` | `2026-12-19T16:48:41Z` | 1,056 | 925 | 416 | 403 |
| `wiki-012` | `2026-12-19T16:48:41Z` | 1,056 | 925 | 416 | 403 |

The README published with editions 011 and 012 reports, in prose, **829** accepted,
**729** non-dominated, **238** of this hub's and **236** of those non-dominated. Those
are edition 010's figures exactly. Edition 011 recaptured the standings and signed the
larger file; the paragraph describing it was not rewritten. Edition 012 signed the
same file and repeated the same paragraph.

The same drift reached a specific claim. The README says two of this hub's accepted
submissions were dominated and names them (`dim-2` `78d22190`, `dim-4` `4c3fc8c0`).
The data it signs holds **13**, including entries on `dim-8`, `dim-16`, `dim-64`,
`dim-80`, two each on `dim-88`, `dim-96` and `dim-100`, and `dim-224`.

## What was and was not affected

- **The signed data was always right.** Nothing in `data/frontier.json`,
  `inventory.json` or any statement is wrong, and no edition needs to be withdrawn.
  `commons verify` and `verify_hub_and_wiki.py` passed at every edition because what
  they check -- that the tagged tree is the tree the edition selects -- was true.
- **No automated check could have caught this.** The prose is in `README.md` on the
  control branch, which no edition signs. The builder validates the data file against
  its schema and the auditor compares the tree against the inventory; neither reads
  English.
- **The citation block was unaffected:** tags, IDs and the collection ID were correct
  throughout.

## Why it happened

The capture script writes `data/frontier.json` and prints its own counts. The README
paragraph was written by hand from those counts at edition 010 and then maintained by
hand. When a later edition recaptured, the file changed and the sentence did not. The
cost of the sentence being wrong is invisible to the person writing it, because every
machine check still passes.

## What to do instead

- **Generate the figures, do not retype them.** Any count that appears in prose beside
  a signed data file should be read out of that file at build time. Edition 013's
  figures are read from the signed capture.
- **Diff the prose against the data at every edition**, as a build step, not as an
  intention: for each number in the standings paragraph, name the field it comes from.
- **Treat a stale number as a correction, not a tidy-up.** This page and the edition
  that carries it state the old figures and the real ones, so a reader who cited the
  prose can tell what they cited.

## Revisit

When the standings paragraph is generated from the signed data rather than written by
hand, this class of drift is gone and the page is history. Until then, assume any
hand-written figure beside a recaptured file is stale.
