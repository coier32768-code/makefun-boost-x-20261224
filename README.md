# makefun-boost-x-20261224

A submission for make.fun's **Boost-X** bounty, `boost-x-daily-20261224-2000`:
four replies on X from [@Cimmerix0x7fff](https://x.com/Cimmerix0x7fff) to four
different new posts by [@makefunai](https://x.com/makefunai). Each reply carries
make.fun and the play code `makefun-clock-plume-smoothie` in its own words, and
each make.fun post answered was liked by the same account.

![Boost-X bounty badge](https://make.fun/badge/boost-x-daily-20261224-2000.svg)

![Boost-X rank](https://make.fun/badge/boost-x-daily-20261224-2000/coier32768-code/makefun-boost-x-20261224/rank.svg)

![Boost-X reward](https://make.fun/badge/boost-x-daily-20261224-2000/coier32768-code/makefun-boost-x-20261224/reward.svg)

Bounty page: [boost-x-daily-20261224-2000 on make.fun](https://make.fun/bounty/boost-x-daily-20261224-2000)

## What is here

- `POSTS.json` — the addresses of the four replied-to posts on X.
- `main.ts` — a Node 22 program (standard library only) that reads
  `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), validates the list, and
  writes `POSTS.json` to `MAKEFUN_OUTPUT_DIR` (default `/output`). It creates
  the output directory when needed, exits `0` on success and `1` after
  reporting an error on stderr.
- `LICENSE` — MIT.

Run it locally with:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
