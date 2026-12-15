## Pull Request Type (H-31 / H-32 / H-33 Separation)

> **Never mix data-surface (`blobs/`, `statements/`) and control-plane (`README.md`, `hub-policy.json`, `docs/`, `.github/`) changes in the same PR.** `commons hub check --base` refuses mixed PRs under **H-32** (`intrinsic: outside the data surface`).

- [ ] **Data-only PR** (`blobs/sha256/*` and `statements/<signer>/*` only)
- [ ] **Control-plane-only PR** (`README.md`, `hub-policy.json`, `docs/`, `.github/` only — H-33 maintainer review)

## Summary

<!-- Describe what this PR adds (new bibliography entries, frontier snapshot, wiki synthesis, collection edition, or control-plane hardening). -->

## Verification Checklist

### For Data-Only PRs
- [ ] Signed with a dedicated public Commons key stored outside all Git repositories (never a private custody key or shared secret).
- [ ] Explicit SPDX `--licence` and `--availability` declared on every `authored` statement (`CC-BY-4.0` for original prose/bibliography, `CC0-1.0` for factual benchmark snapshots).
- [ ] Local hygiene scan passed (`0` hits for local filesystem paths, tokens, credentials, or private key material).
- [ ] Local checks passed against the target branch tip:
  ```bash
  commons fsck
  commons verify <each-new-digest-or-statement-id>
  commons hub check --base <target-branch-tip>
  ```
- [ ] If updating rendered Markdown, follow up with a separate byte-identical update to the `wiki` mirror branch after `next` merges.

### For Control-Plane PRs (Trail of Bits `sharp-edges` & `insecure-defaults` Review)
- [ ] **H-33 pure control-plane:** Confirmed `0` files modified under `blobs/` or `statements/`.
- [ ] **Sharp-edges triad check** (Scoundrel / Lazy / Confused developer — see `docs/ISSUE-AND-PR-PROCESS.md`): no new configuration cliffs, silent failures, or unsafe copy-paste paths introduced.
- [ ] **Insecure-defaults check:** No fail-open CI triggers, permissive wildcard defaults, or unpinned tool/action references (`TOOL_REF` and GitHub Actions pinned by full 40-hex commit SHA).
- [ ] Local `commons hub check --base <target-branch-tip>` exited `0` (reporting only intended control-plane paths).
