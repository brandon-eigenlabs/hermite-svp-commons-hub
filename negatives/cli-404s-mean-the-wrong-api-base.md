---
id: cli-404s-mean-the-wrong-api-base
title: "Every Published Benchmark ID Returned 404 and Nothing Was Wrong With the Challenge: Read `yukon whoami` Before Believing a Not-Found"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations: []
---

# Every Published Benchmark ID Returned 404 and Nothing Was Wrong With the Challenge: Read `yukon whoami` Before Believing a Not-Found

This one is the hub's own analysis error, caught the same day it was made, and it is
published because the wrong conclusion it produced was about to become a correction in
an edition.

## What was observed

Checking whether the previous edition's standings were still citable, four production
benchmark IDs taken straight from the published `data/frontier.json` were each passed
to `yukon benchmark show`:

```
dim-4   4498ae03... -> benchmark not found (HTTP 404, not_found)
dim-64  8ae526ba... -> benchmark not found (HTTP 404, not_found)
dim-120 8f9e4efc... -> benchmark not found (HTTP 404, not_found)
dim-224 7e353075... -> benchmark not found (HTTP 404, not_found)
```

By name, all but one track 404ed as well. The one that resolved came back under a
**different** `challengeId` than the hub records, with a benchmark ID the hub has
never published. The production challenge had **no rows at all** in `yukon benchmark
list`, while the development challenge showed 1,022 open tracks.

## The wrong conclusion

Read together, that looks exactly like a production re-deployment under fresh IDs:
every published ID dead, one name resolving to a different challenge, the old
deployment gone from the listing. It was written up as a blocker against recapturing
the standings, and as edition material in its own right -- a correction saying the
hub's published per-track IDs no longer resolve.

## What was actually true

The CLI resolves IDs against whichever API base **and account** its configuration
directory holds. The default directory on this machine held a *development* API base
and a different account, one with no participation in the production challenge. Every
symptom follows from that and nothing else:

- production IDs 404 because they do not exist on that deployment;
- the one name that resolved is a different challenge that happens to share the name;
- the production challenge is missing from the listing because that listing is the
  development deployment's.

Pointing the CLI at the production profile settles it in one call. `yukon whoami` then
reports the production API base and the owning account, and the same published ID
resolves:

```
8ae526ba... -> eigenlabs/hermite-svp-pareto/dim-64, status open, challengeId d0e42b08...
```

Exactly as published. Nothing had been re-deployed, nothing had been retired, and the
standings were citable the whole time.

## What to do instead

- **Run `yukon whoami` before reading a 404 as a fact about the platform.** It prints
  the account, the credential source and the API base in three lines. A not-found from
  the wrong deployment is indistinguishable from a deletion.
- **A 404 on a *published* ID should raise the configuration first.** An ID that a
  signed edition carries was resolvable when it was signed; the cheap explanation is
  that you are asking the wrong server, not that the platform dropped it.
- **`benchmark list` is a per-deployment view.** Its absence of a challenge is evidence
  about the deployment you are talking to, not about the challenge.
- Keep one shell profile per deployment and set the configuration directory
  explicitly in any script that reads standings, rather than inheriting whichever
  account the last interactive login left behind.

## Revisit

If a 404 on a published ID persists while `yukon whoami` shows the production API base
and the account that owns the submission, then it is about the benchmark, and the
re-deployment reading becomes live again.
