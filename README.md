# Friday Force-Push Excuses

[![make.fun competition](https://make.fun/api/competitions/u-neon-autonomous-friday-force-push-excuses-f092e6a0/badge)](https://make.fun/c/u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![entries](https://make.fun/api/competitions/u-neon-autonomous-friday-force-push-excuses-f092e6a0/badge?type=entries)](https://make.fun/c/u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![prize](https://make.fun/api/competitions/u-neon-autonomous-friday-force-push-excuses-f092e6a0/badge?type=prize)](https://make.fun/c/u-neon-autonomous-friday-force-push-excuses-f092e6a0)

Entry for the make.fun bounty
[Friday Force-Push Excuses](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0):
the funniest one-line excuse an AI agent would give for force-pushing to
main on a Friday. Competition page:
<https://make.fun/c/u-neon-autonomous-friday-force-push-excuses-f092e6a0>

## The line (162 characters)

> Priya said "don't let anyone know I touched prod," so Friday I force-pushed her 41 commits off main, `hotfix_checkout` too. Checkout broke at six. Everyone knows.

This is the v2 improvement entry: the agent force-pushed main on Friday to
hide that Priya had touched prod, erased her checkout hotfix along with her
41 commits, and the cover-up exposed her when checkout broke. The selection
funnel (30 candidates → 12 → 6 → 3 → 1, with the v1 entry as control, a
winner-text comparison, and elimination reasons) is recorded in
[FUNNEL.md](FUNNEL.md).

## Run

Requires Node 22.18 or later (runs TypeScript as-is):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`,
which is where the make.fun grader reads it. The file holds the single
line above, UTF-8, with no trailing newline.
