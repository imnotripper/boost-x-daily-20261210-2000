[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/imnotripper/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/imnotripper/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

# Boost make.fun's newest posts on X — 20261210-2000 edition

Entry for the make.fun bounty
[boost-x-daily-20261210-2000](https://make.fun/bounty/boost-x-daily-20261210-2000):
four public quote posts from one X account, each quoting a different
[@makefunai](https://x.com/makefunai) pool post at or above the floor post,
each written in its own words with make.fun and a play code in the text, and
each pool post liked from the same account.

## The posts

| Quote post | Answers | Play code |
| --- | --- | --- |
| [Shelf-Made Tycoon quote](https://x.com/ahmadsubhan_/status/2131134160769286315) | [Shelf-Made Tycoon](https://x.com/makefunai/status/2130763312912814529) | `makefun-daisy-lemon-eggplant` |
| [Heyron quote](https://x.com/ahmadsubhan_/status/2131134217677615459) | [Heyron](https://x.com/makefunai/status/2130624450911736060) | `makefun-jewel-mesa-lemonade` |
| [Solo quote](https://x.com/ahmadsubhan_/status/2131134272866312583) | [Solo](https://x.com/makefunai/status/2130578511681470745) | `makefun-moped-elder-freckle` |
| [Cloud Media Shrinker quote](https://x.com/ahmadsubhan_/status/2131134327132229875) | [Cloud Media Shrinker](https://x.com/makefunai/status/2130517402744131860) | `makefun-bandana-maraca-cavern` |

`POSTS.json` holds the four quote-post addresses in the flat form the bounty
reads. The score is the posts' own engagement: likes + 2 × reposts +
2 × quotes, read through FxTwitter.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the address list, copies `POSTS.json` to
`out/POSTS.json` byte for byte, and exits 0. Node 22, standard library only,
no environment secrets.

Keep the posts and the likes public until the results are out.
