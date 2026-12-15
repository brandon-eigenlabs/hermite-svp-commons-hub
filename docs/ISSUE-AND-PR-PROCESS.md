# Issue and Pull Request Process (`rc-store/1` + Trail of Bits Security Lenses)

This hub combines Research Commons's append-only content-addressed contract (`docs/CLI-CONTRACT.md`) with two security-review methodologies adapted from [Trail of Bits `skills`](https://github.com/trailofbits/skills): **`sharp-edges`** and **`insecure-defaults`**.

---

## 1. Hard Boundary: Data Surface vs. Control Plane (H-31 / H-32 / H-33)

Every pull request against `next` must touch **exclusively one** surface:

| Surface | Allowed Paths | Gate Behavior (`commons hub check --base`) |
|---|---|---|
| **Data surface** | `blobs/sha256/<64 hex>`, `statements/<signer>/<64 hex>` | Validated object-by-object under `hub-policy.json` from the **base** commit (H-12). Existing files may never be edited or deleted (H-30, except `not_served` takedowns). |
| **Control plane** | `hub-policy.json`, `rc-store`, `README.md`, `LICENSE`, `CONTRIBUTING.md`, `docs/`, `.github/`, `.gitignore`, `.gitattributes` | Pure control-plane PRs pass `hub-check` with an explicit **H-33** maintainer-review notice (`control-plane change: needs maintainer review`). |
| **Mixed / Other** | Any PR mixing data + control-plane paths, or adding unapproved paths | **Refused** with exit `1` under **H-31** / **H-32** (`intrinsic: outside the data surface`). |

Rendered human-readable Markdown copies live exclusively on the separate orphan **`wiki`** branch, never on `next`.

---

## 2. Security Review Standard for Control-Plane PRs and Tooling Audits

Because `hub-check` intentionally delegates control-plane review to human maintainers (H-33), every control-plane PR (`.github/workflows/`, `hub-policy.json`, templates, scripts, or docs) and every security issue filed here or upstream is reviewed under two complementary lenses from `github.com/trailofbits/skills`:

### 2.1 `sharp-edges` — Misuse Resistance & the Developer Triad

**Core principle (Pit of Success):** Secure usage must be the path of least resistance. Documentation alone does not excuse a footgun.

Review every configuration knob, workflow trigger, and CLI/process step against six sharp-edge categories—(1) algorithm/mode selection footguns, (2) dangerous defaults, (3) primitive vs. semantic APIs, (4) configuration cliffs, (5) silent failures, and (6) stringly-typed security—through the **three-adversary triad**:

1. **The Scoundrel** (malicious contributor/config controller): Can a PR weaken `hub-policy.json`, bypass `--base` evaluation, inject unverified objects, or smuggle control-plane edits alongside data commits?
2. **The Lazy Developer** (copy-pastes examples, skips long docs): If someone clones this hub or copies a command from `README.md`, is the very first path they hit secure (e.g., signing keys kept outside Git, `hub-check` actually running on the default branch, pinned SHAs)?
3. **The Confused Developer** (misunderstands subtle tool invariants): Are failure modes loud and unambiguous rather than silent? Can parameters, keys, or branches be swapped by accident without an immediate error?

### 2.2 `insecure-defaults` — 5-Step Sink-Traced Refuting Verification

Every suspected insecure default (fail-open CI trigger, permissive policy default, fallback secret, debug leak, unpinned ref) starts at **`refuted: true`** and is promoted to a real finding **only** if it survives all five refuting verification steps with exact `file:line` citations:

1. **Production reachability:** Is the file/workflow/code path actually reachable in live hub or CLI operation (not dead code or test fixtures)?
2. **Active insecure value:** Is the insecure/fail-open value the one that executes when unconfigured, or does the code fail closed?
3. **Concrete insecurity:** Does that value genuinely weaken confidentiality, integrity, authentication, or CI enforcement?
4. **Sink trace:** Trace the value all the way to the exact security decision (**cite the sink** `file:line`). An incomplete trace remains `refuted`.
5. **Deployment coverage:** Does standard deployment always override the default? If every deployment sets it, severity drops; if standard template clones inherit the default unchanged (e.g., `branches: [main]` on a `next`-branch template), it is a live finding.

---

## 3. Standard Contribution Workflow

### Contributing New Signed Data (`next`)
1. Generate or reuse a dedicated public signing key stored **outside** all Git repositories (`chmod 700 ~/.commons-keys && commons key new --out ~/.commons-keys/<name>.key`). Never commit private keys.
2. Author files cleanly (zero local paths, tokens, or unattributed third-party prose) and publish via `commons publish` in your fork/branch of `next`.
3. Commit **only** `blobs/` and `statements/`.
4. Verify locally before opening a PR:
   ```bash
   commons fsck
   commons verify <each-new-digest-or-statement-id>
   commons hub check --base origin/next
   ```
5. Open a PR targeting `next` using `.github/PULL_REQUEST_TEMPLATE.md` and wait for GitHub Actions `hub-check` to pass green.

### Updating the Rendered `wiki` Mirror Branch
After a data PR merges into `next`, maintainers update the byte-identical orphan `wiki` branch and verify `sha256` parity for every file against `blobs/sha256/<hex>` on `next`.

### Submitting Control-Plane Changes (`next`)
1. Put policy, workflow, template, and documentation edits in their own PR with zero changes under `blobs/` or `statements/`.
2. Pin all external GitHub Actions and `TOOL_REF` (`research-common/research-commons`) by full 40-character commit SHA.
3. Run `commons hub check --base origin/next` to confirm exit `0` with only expected H-33 control-plane paths listed.
4. Complete the `sharp-edges` + `insecure-defaults` checklist in `.github/PULL_REQUEST_TEMPLATE.md`.
