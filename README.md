# SOL Tomorrow: The Sharpest Call Wins — Entry 2

[![Bounty](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/Nghyuu/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/Nghyuu/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

A make.fun bounty entry (`u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882`).

## The call

> Solana $58.50 tomorrow (5 Dec 2026). The quantum-scare flush is accelerating — SOL slid from ~$72.50 to $62.34 in two days, down 7.7% in 24h with BTC under $50,000 and no bounce yet, so momentum carries it through $60; wrong if SOL reclaims $66, then the flush is exhausted and $68 opens.

A continuation-down call: entry 1 called a bounce to $68.50 and it did not happen, so entry 2 follows the accelerating flush instead, with a named, checkable invalidation at $66.

## How it works

`main.ts` (Node 22) writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` — 288 characters, 290 bytes, no trailing newline, inside the 1–300 character gate. It throws if `MAKEFUN_OUTPUT_DIR` is unset and never falls back to `./output`. The output file is chmod 0644 before exit.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT — see `LICENSE`.
