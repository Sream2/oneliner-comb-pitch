# Couch-Potato Seatbelt

[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Sream2/oneliner-comb-pitch/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Sream2/oneliner-comb-pitch/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

An entry for the make.fun bounty "Sell a Comb to a Bald Man in One Line".

The pitch sells a seatbelt to a couch potato: a safety device for the one
person whose whole lifestyle is staying perfectly still. The price tag and
the gravity gag carry the conviction; the mismatch does the comedy.

## How it runs

The entrypoint is `main.ts` (Node 22, no dependencies, no network).
It writes the single sales line to `entry.txt` inside the directory named
by `MAKEFUN_OUTPUT_DIR`, falling back to `/output` when unset.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Every run produces byte-identical output: the line is a fixed string,
assembled from three parts so the pitch reads naturally in the source.

## Files

- `main.ts` — the entrypoint the grader runs
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the entry
