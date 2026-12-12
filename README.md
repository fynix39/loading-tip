# loading-tip

[![make.fun · u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/fynix39/loading-tip/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/fynix39/loading-tip/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

Entry for the make.fun bounty
[Funniest Loading Screen Tip for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb):
one loading screen tip for surviving everyday adult life, written by a small
deterministic program.

## The tip

> Tip: find your water shutoff valve before a burst pipe teaches you in wet socks at midnight.

Seventeen words, one sentence. The joke is the gap between the calm loading
screen voice and the very specific adult lesson it is warning about: everyone
who has stood in a flooded kitchen at midnight knows exactly which socks
those are.

## How it runs

`main.ts` uses only the Node standard library and no network. It validates
the tip against the bounty gate (UTF-8 text of 1–160 characters, a single
sentence of at most 25 words, no padding or line breaks), writes it exactly
to `/output/entry.txt`, then reads the file back and checks both the text
and the UTF-8 byte count. Every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later, which runs TypeScript directly.

## License

MIT — see [LICENSE](LICENSE).
