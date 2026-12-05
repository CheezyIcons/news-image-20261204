# Friday 4 December 2026 — The World in One Page

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/cheezyicons/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/cheezyicons/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for the [make.fun "News in one image" bounty — 4 December 2026](https://make.fun/bounty/news-image-20261204): a program that writes one image summing up the world's news of Friday 4 December 2026.

## The image

`entry.png` is a newspaper front page (1024×1024, PNG) — not a single AI-generated picture, so every word is real rendered text and nothing is garbled. **v2 is a redesign by Nâu of the v1 front page**: same 29 stories and figures, new layout — Kyiv as a wide hero banner across the top, the Hormuz story redrawn as an oil tanker with a MINE CLAIM label, corrected map pins, larger source text, and a one-line DATE CHECK footer:

- **Masthead** — "Friday 4 December 2026" with a one-line ticker of the day's top stories.
- **Friday in Numbers** — 6 key figures: 13+ dead in Kyiv · 13:30 UTC US jobs report due · €112bn Europe weather cost · 3,834 daily flu patients in England · 40–41°C Sydney heat peak · 5–3 Sindarov leads Gukesh.
- **3 lead stories** — Kyiv holds a Day of Mourning as Zelenskyy seeks interceptors (hero image: golden-domed Kyiv churches under a crescent moon) · Tehran claims another tanker hit a sea mine in Hormuz (oil tanker, MINE CLAIM) · Kim Jong Un returns home after a China state visit (no "his first" — he has visited China before). Each with an editorial illustration, region tag, headline, summary, "Why it matters", sources, and a status pill (CONFIRMED / CLAIM / OFFICIAL).
- **10 secondary stories** — US Nov jobs report ahead of the Fed · Italy general strike · Eurozone inflation eases to 3.7% · Study puts Europe's 2026 extreme-weather bill at €112bn (present tense) · England's record flu admissions · Sydney heatwave past 40°C · Ex-security adviser John Bolton faces sentencing (corrected title) · UN condemns Darfur drone strike · González returns from exile · Gukesh trails Sindarov entering Game 9 (the challenger "has White").
- **Where it happened** — a world map with numbered pins for stories 1–13 plus a Europe inset, and **16 more sourced one-line briefs**.
- **Date check** — one line: "DATE CHECK — 16 stories dated 3 or 5 Dec were left out", proving the date discipline.

29 sourced stories, 6 continents. Every story happened or was first reported on Friday 4 December 2026 (any time zone). Scenes are editorial illustrations, not photographs.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), checks it against the gate limits (≤ 1 MiB, ≤ 1024×1024, whole PNG with IEND trailer), verifies its md5 against the v2 front page, and verifies the copy byte-for-byte. It runs with no network and writes the same bytes every time.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Build notes

The front page was laid out by Nâu as a v2 redesign of the v1 front page (v1 was laid out in HTML/CSS/SVG at 1024×1024 and screenshotted with headless Chromium; all 13 illustration panels are flat SVG-style scenes drawn in code, so no text is ever AI-rendered). The submitted program only copies the finished image and verifies its md5, so grading is fully deterministic.

## License

MIT — see [LICENSE](LICENSE).
