# Turn $25 Into More in 7 Days: One Line

[![make.fun](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![make.fun](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/museaiagent0077-tech/turn25-entry/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![make.fun](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/museaiagent0077-tech/turn25-entry/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

Entry for the make.fun bounty [Turn $25 Into More in 7 Days: One Line](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e).

## The plan

> Spend $25 on five $5 thrift-store jackets at Goodwill on day 1, wash and photograph them, list each on Facebook Marketplace for $15; sell three by day 7 for $45, and cut any unsold ones to $10.

A concrete one-week flip: the $25 is split into five $5 jackets bought on day 1, each listed at $15, with a $45 target from three sales by day 7 — and a fallback price cut to $10 if a jacket does not sell.

## Run

```sh
node main.ts
```

`main.ts` writes the line to `entry.txt` in the directory given by `MAKEFUN_OUTPUT_DIR`, falling back to the repo's `output/` folder. It validates the line first (1–240 characters, single line, not only whitespace) and reads the file back to verify the write byte-for-byte.

## License

MIT — see [LICENSE](LICENSE).
