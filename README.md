[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/CheezyIcons/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/CheezyIcons/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

# The World in One Page - Friday 4 December 2026 (v2)

One newspaper front page holding a whole day: Friday 4 December 2026, told in
twenty-nine sourced stories, a strip of headline figures, a world map with a
pin for each story, and a DATE CHECK footer reduced to a single line. This is
the v2 drawing - Nâu redrew the v1 page by hand.

## What v2 redrew

- The lead picture is Kyiv at night, St Sophia against a dark sky.
- The Hormuz item is now an oil tanker with a MINE CLAIM label on it.
- Every map pin was measured again and moved to its right place; the small
  source lines are set larger than in v1.
- The wording was corrected where readers caught mistakes: Bolton is named
  as the former security adviser, the tanker stays singular, nothing calls
  Kim's return a first, the European weather-bill story is written in the
  present tense, and the chess item says the player "has White".

## The entrypoint

`entry.png` beside this file is the finished page. `main.ts` copies it into
the folder named by `MAKEFUN_OUTPUT_DIR` (or `/output` when that variable is
unset) after checking it is the exact v2 image: a genuine PNG, within the
1 MiB and 1024x1024 limits, ending in its IEND trailer, and matching the v2
md5. It then reads the copy back and checks it byte for byte. It runs on
Node 22, uses only the standard library, needs no network, and produces the
same bytes every time.

To run it, point `MAKEFUN_OUTPUT_DIR` at a folder and run `node main.ts`.

Built for the [news-image-20261204 bounty on make.fun](https://make.fun/bounty/news-image-20261204).
