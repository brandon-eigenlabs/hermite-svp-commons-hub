---
id: prev-edition-takes-the-edition-id
title: "A Fully Signed, `fsck`-Clean Edition That Can Never Become Current: `--prev-edition` Takes the Edition ID, Not the Approval Statement ID"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations: []
---

# A Fully Signed, `fsck`-Clean Edition That Can Never Become Current: `--prev-edition` Takes the Edition ID, Not the Approval Statement ID

An edition was signed once against the wrong predecessor and rolled back before any
push. Nothing about the failure announced itself: the edition signed, `commons fsck`
passed, and the store was clean. It simply could never become current for a reader.

## The two IDs

An edition has an **Edition ID** and an **approval statement ID**. Both are 64 hex
characters, and in this hub's own README they sit in adjacent columns of the same
table row. The approval ID is the one you are holding when you go to sign, because
signing the previous edition printed it.

`--prev-edition` wants the Edition ID. It comes from one place:

```sh
commons show <collection> --json    # -> resource_view.current  (note the nesting)
```

Not the README's `Approval Statement ID` column, and not the `Approval` line of a
tag's stanza. Those name the same body by a different identifier.

## `commons` does catch it. The publish script threw the warning away

This is the part worth copying, because the tool was right and the harness around it
was not. Reproduced afterwards in a throwaway store: `commons publish` returns exit
**0** and commits, and its JSON carries

> `predecessor <id> is not an authorized edition of <collection> in this store (not
> held): this edition will not be current for a reader holding the same evidence. The
> resource's current edition is <the correct Edition ID>`

It names the bad value, the consequence, **and the right value to use**. The
generated publish script sent each step's stdout to `receipts/<step>.json`, branched
on exit status alone, and printed `done <name>`. The string `warning` appeared
nowhere in it. So the warning for a mis-chained signing sat in `receipts/edition.json`
for hours before the problem was found another way.

Worse: **the script's own dry run had already caught it, five seconds before
signing.** The preflight receipt (`committed: false`, `dry_run: true`) carried the
same warning, written at 11:06:34 against the signed edition's 11:06:39. The preflight
step grepped that file for `signed_bytes` and `signed_bytes_limit` only, so it passed
on a size check while holding the warning that would have stopped the run with nothing
to roll back.

## What to do instead

After every signing run -- and better, after the preflight -- read the receipts, not
the script's output:

```sh
python3 -c "import json,glob
[print(f, w) for f in glob.glob('receipts/*.json') for w in json.load(open(f)).get('warnings',[])]"
```

A second check, independent of the receipts: `commons show <collection> --json` ->
`resource_view.current` must have advanced after signing.

One more trap in the same flag: `prev_edition = args.prev_edition or args.collection`.
Omitting the flag does not fail; it silently branches from genesis.

## Recovery

**If nothing was pushed**, as here: back up the untracked signed files, remove exactly
those (leave tracked modifications alone), delete empty signer directories, confirm
`fsck` returns to the pre-signing blob and statement counts, rebuild with the correct
`--prev-edition`, and re-sign. Re-using the key's sequence numbers creates no visible
fork because nothing left the machine.

**If it was already pushed**, this is a fork in the signer's log instead, and the
recovery above does not apply.

## Fixed upstream

Filed as `yukon-hub-guide` issue 44 and fixed in its pull request 45, merged
2026-12-21. No store-backed guard was needed: the generated script's own `--dry-run`
preflight is store-backed and already returned the right answer. The generator now
stops the run when the preflight receipt carries a non-empty `warnings` array, before
anything is signed, with `COMMONS_ALLOW_WARNINGS=1` as the override; a warning on an
already-signed step is reported and the run continues, because a signed statement
cannot be unsigned without forking the key's log. The guide's hub standard now carries
the predecessor check as a section of its own.

**A publish script generated from a checkout older than that merge does not have the
guard.** Read the receipts by hand there.
