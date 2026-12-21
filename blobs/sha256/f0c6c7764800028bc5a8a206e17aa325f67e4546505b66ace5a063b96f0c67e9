---
id: anchor-time-read-from-the-shallowest-attestation
title: "An Anchor Reported as 110 Blocks From Permanent Was Already Verified: The Deepest Attestation Establishes the Time"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations: []
---

# An Anchor Reported as 110 Blocks From Permanent Was Already Verified: The Deepest Attestation Establishes the Time

Two mistakes in reading this hub's own timestamp anchors, both from inspecting the
anchor instead of asking the tool, and both corrected the same day.

## What was claimed

An edition's anchor was stamped against three calendars and upgraded once they
returned Bitcoin paths. Its attestations landed at heights **980972**, **980974** and
**981000**. Reading the **shallowest** of those as the binding one gave a confirmation
range of "6 to 34" at the then-current tip, and the conclusion that the anchor needed
roughly **110 more blocks** before it could be called permanent.

## What is actually true

`commons verify <approval-statement-id>` reported the edition as
**`quality: bitcoin, time state: verified`, 51 confirmations**, with a view at tip
981022. And 981022 − 51 + 1 = **980972** exactly: `commons` uses the **deepest**
attestation path, not the shallowest. One sufficiently deep attestation establishes
the time; the others add nothing to it.

Two separate errors were folded into the single wrong answer:

1. **The deepest attestation binds, not the shallowest.** A range across the three
   heights is not a meaningful quantity. Treating the newest as the constraint
   understates the anchor's age by however far the calendars' paths are spread.
2. **`verified` does not require 144 confirmations.** 144 is the guide's convention for
   *practical irreversibility*, not the bar for `commons` calling a time verified. The
   edition was verified from the moment the upgrade landed; nothing was ever pending,
   and no re-read was needed to make it so.

## The related misdiagnosis

The same habit produced a second wrong answer next door. A sibling hub's four `anchors`
statements were read as "pending-only" and called dead weight, from a grep of its
statement files for `"bitcoin"` plus an `anchor status` reporting no header database.
Its maintainers corrected it: the anchors were chained, and later ones already covered
its earlier editions. Only its newest edition was genuinely pending. The upgrade was
still worth running, but the reasoning given for it was not sound.

**A grep of statement files cannot see chaining. `commons verify` can.**

## What to do instead

- Use `commons verify <approval-statement-id>` for an edition's time state. Not the
  Edition ID, which carries no time block at all, and not a grep for `"bitcoin"`.
- Read `confirmations` from that answer rather than deriving it from attestation
  heights by hand.
- Remember the header view is per-store, expires after an hour, and must be synced
  before a verify is meaningful; an expired view reads `verified-historical`, which is
  a third thing again and not a failure.
- `commons anchor upgrade` signs, so it needs an explicit key; there is no default key
  location.

## Revisit

Never, as written: this is how `commons` defines a verified time. The 144-confirmation
convention remains a reasonable *policy* for when to stop worrying, as long as it is
not mistaken for the tool's own threshold.
