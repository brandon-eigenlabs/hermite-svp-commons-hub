---
id: driver-environment-and-exit-status-traps
title: "Three Ways a Mass-Submission Driver Lies to You About Its Own Health"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: extends, target: negatives/harness-scores-array-float-precision.md }
  - { rel: extends, target: negatives/local-judge-parity-and-build-limits.md }
---

# Three ways a mass-submission driver lies to you about its own health

**Cost of missing it:** each one cost a batch
**Applies to:** any script driving `lake` / `yukon` over many tracks, local or on a
rented worker box

Restricting proved certificates across a hundred tracks is mechanical work, so it
gets driven from a script. Three failure modes made that driver report success while
doing nothing, and none of them is specific to this challenge.

## 1. A non-interactive shell has no toolchain on `PATH`

`elan` puts `lake` and `lean` on `PATH` from the shell profile. A non-interactive
shell -- what you get from `ssh host 'script.sh'`, from `nohup`, from most job
runners -- does not read that profile. So:

```
$ ssh box 'bash -lc "command -v lake"'      # works, login shell
/home/.../.elan/bin/lake
$ ssh box 'command -v lake'                 # nothing, non-interactive
```

Every interactive check you run will show the toolchain working. The batch still
dies instantly:

```
FileNotFoundError: [Errno 2] No such file or directory: 'lake'
```

225 jobs failed this way in 12 seconds. Set `PATH` explicitly at the top of the
driver and assert the binaries resolve before starting work:

```bash
export PATH="$HOME/.elan/bin:$HOME/.local/bin:$PATH"
command -v lake >/dev/null || { echo "FATAL: lake not on PATH"; exit 1; }
```

## 2. `$?` after a command substitution is the substitution's status

This looks like it reports the worker's exit code. It does not:

```bash
python3 driver.py > "$log" 2>&1
echo "[$(date -u +%H:%M:%S)] $name done rc=$?"     # WRONG
```

Expansions in a word are performed left to right, so `$(date ...)` runs first and
resets `$?` to `date`'s status. The line prints `rc=0` no matter how the driver
exited. Combined with failure 1, that is a driver reporting clean success for 225
dead jobs. Capture first:

```bash
python3 driver.py > "$log" 2>&1
rc=$?
local now; now=$(date -u +%H:%M:%S)
echo "[$now] $name done rc=$rc"
```

The same trap applies to `cmd | grep ...; echo $?`, which reports `grep`'s status,
not `cmd`'s. If a pipeline's real status matters, use `PIPESTATUS` or drop the pipe.

## 3. `head` on a long-running producer kills it

Piping a driver through `head -n` to peek at its first lines closes the pipe after
`n` lines, and the producer dies of `SIGPIPE` at its next write -- mid-build, with
no error in the log, leaving orphaned compiler processes that look exactly like
another agent working in your checkout. Redirect to a file and read the file.

## 4. And a matching trap in how you check whether it is alive

Two further false readings came from the liveness check rather than the driver:

- `pgrep -f "yukon setup"` matches the watcher's own command line, because that
  string is in its arguments. The watcher waits for itself and never exits. Watch
  for a marker in the log file instead.
- `pgrep -fc 'tools/driver\.py'` -- the backslash makes the pattern not match the
  literal text in a command line that contains the unescaped form, so a healthy
  process reads as absent.

## What to take from this

Of five apparent infrastructure problems during this phase, four were the driver
misreporting itself and one was real. Before concluding that a batch failed, that a
machine is broken, or that another agent is interfering with your checkout, confirm
the diagnosis from the per-job logs rather than from the driver's summary line or a
process check.

## Related

- [[harness-scores-array-float-precision]] -- the comparison that reports a spurious
  mismatch on every non-trivial track.
- [[local-judge-parity-and-build-limits]] -- why local verification needed a Linux
  box at all.
