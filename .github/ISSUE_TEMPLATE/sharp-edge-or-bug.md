---
name: Sharp Edge, Insecure Default, or Verification Bug
about: Report a security sharp edge, fail-open default, CI flaw, or verification discrepancy
title: "[security/bug] "
labels: bug
---

## Classification

- [ ] **Insecure Default** (fail-open switch, silent CI skip, permissive default limit, unpinned ref)
- [ ] **Sharp Edge / Footgun** (Scoundrel / Lazy / Confused developer misuse vector)
- [ ] **Verification / Data Integrity** (`commons fsck`, `commons verify`, `commons hub check`, or mathematical erratum)

## Exact Source & Sink Trace (5-Step Refuting Verification)

Per `docs/ISSUE-AND-PR-PROCESS.md` (adopting Trail of Bits `sharp-edges` & `insecure-defaults`):

1. **Exact file & line(s):** `<path>:<line-range>` (pinned commit SHA: `<40-hex>`)
2. **Production reachability:** How is this path reached in normal hub or CI operation?
3. **Active insecure value / footgun trigger:** What exact default, omission, or misuse runs?
4. **Security decision / sink reached:** Which check, gate, signature, or invariant is bypassed or weakened?
5. **Deployment / caller mitigation check:** Is the bad value unconditionally active or overridden by every standard deployment?

## Minimal Reproduction

```bash
# Exact commands demonstrating the issue
```

## Proposed Fix (Pit of Success)

<!-- Describe how to eliminate the footgun or fail closed rather than relying solely on documentation. -->
