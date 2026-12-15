---
name: Contribute Artifact (Bibliography, Frontier Snapshot, or Wiki Synthesis)
about: Propose a new content-addressed artifact or collection edition for hermite-svp-commons-hub
title: "[artifact] "
labels: enhancement
---

## Artifact Metadata

- **Artifact type:** `bibliography` / `frontier-snapshot` / `wiki` / `collection-edition` / `other`
- **Target `rc/1` `authored.type`:** `dataset` / `synthesis` / `report` / `workflow` / `skill` / `other`
- **Declared SPDX licence:** `CC-BY-4.0` / `CC0-1.0` / other (`LicenseRef-...`)
- **Public signer (`ed25519:<64 hex>` or `0x<40 hex>`):**
- **Content digest (`sha256:<64 hex>`):**

## Epistemic Scope & Provenance

- [ ] Clearly separates **verified facts** (Crossref-verified DOIs, pinned GitHub commit SHAs, live Yukon receipts) from **open leads / conjectures**.
- [ ] Third-party text is cited by persistent identifier (DOI, arXiv/ePrint/HAL, commit SHA) rather than redistributed without licence (`COMMONS.md` R6).
- [ ] Zero PII, credentials, tokens, or local machine paths included (`COMMONS.md` R8).

## Reproduction / Verification Notes

```bash
commons fsck
commons verify <digest>
commons hub check --base origin/next
```

<!-- Add links to relevant Yukon submissions, Layr-Labs/hermite-svp commits, or existing wiki digests. -->
