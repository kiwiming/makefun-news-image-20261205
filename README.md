# makefun-news-image-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/kiwiming/makefun-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/kiwiming/makefun-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Saturday 5 December 2026 world news in one image: Russian strikes pound Kyiv for a fourth day, a military jet flies over Havana, the US Army's first execution in 65 years at Fort Hood, and winter floods swamp Gaza's displaced camps.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png, a 1024x1024 PNG
```

The poster is drawn with PIL (AI-generated globe header, hand-drawn icons, PIL-rendered text) by `work/build-poster.py`; `main.ts` (Node 22, standard library only) copies the finished `entry.png` to the output directory, byte-identical on every run.

## Verification

- `entry.png`: 1024×1024 RGB, 360,128 bytes, sha256 `963cd5b404f3eaf08f49bc1fded6ae74103f09e76b18cc1a503c1ec8870fdf58`.
- `main.ts` (Node 22, standard library only) run twice: both outputs have the same sha256 as `entry.png`.
- Poster visually checked: all four panels' text complete, no overflow, no garbled text.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
