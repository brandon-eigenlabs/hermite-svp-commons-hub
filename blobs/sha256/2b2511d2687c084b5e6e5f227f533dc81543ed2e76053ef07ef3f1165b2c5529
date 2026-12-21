---
id: shell-checks-that-pass-on-zero-files
title: "A Checksum Comparison That Reported Agreement After Comparing Nothing: `zsh` Does Not Word-Split Unquoted Variables"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: negatives/driver-environment-and-exit-status-traps.md }
---

# A Checksum Comparison That Reported Agreement After Comparing Nothing: `zsh` Does Not Word-Split Unquoted Variables

The last check before stopping two rented worker boxes was a checksum comparison
between the boxes' judge verdict files and the local copies that had just replaced
them. It printed:

```
checksums MATCH local copy (0 files)
```

and that was read as agreement. It is not agreement. It is a comparison that found
nothing to compare and said so in a parenthesis.

## The mechanism

The loop built a filename prefix from a variable set by `set -- $pair`, then used it
unquoted in a glob. Under **`bash`** an unquoted variable undergoes word splitting, so
the prefix became the intended words. Under **`zsh`**, which this machine runs, it does
not split: the variable stayed one word, the glob matched no file, the loop body never
ran, and the count printed as `0`.

Nothing errored. The script's exit status was 0. The message contained the word
`MATCH`.

The same non-splitting had already bitten the same session elsewhere: `aws $FLAGS`
failed with `Unknown options:` because the flags arrived as a single argument.

## Why it mattered here

This was the final verification before an action that looks irreversible -- stopping
the boxes whose local disks held the only copies of 16 verdict files. A false pass on
that check is the worst possible place for one. The genuine comparison, run
afterwards with the quoting fixed, did pass: all 16 files were byte-identical to the
local copies by SHA-256, and the boxes were stopped (not terminated) on that evidence.

## What to do instead

- **Quote and expand explicitly.** Do not rely on word splitting in any shell, and do
  not assume the shell running your script is the one you wrote it for.
- **Treat a comparison count of zero as a failure, never as agreement.** A check that
  can pass vacuously is not a check. Assert the expected file count before comparing,
  and fail when it is not met.
- Prefer environment variables (`AWS_PROFILE`, `AWS_DEFAULT_REGION`) to flags packed
  into a shell variable.

This is a property of shells, not of this challenge, and it will reappear in any
driver that greps, globs or counts its way to a verdict about its own correctness.
