# Twin Lanterns — a spot-the-difference hunt

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tiars837/spot-difference-game-15-dec/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/tiars837/spot-difference-game-15-dec/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
best spot the difference game bounty. Two near-identical painted pictures sit
side by side; a handful of quiet changes hide in the twin. Find them all
before the lantern light runs out.

## The hunt

Five hand-painted scenes, drawn procedurally on canvas, with rising
difficulty — 36 differences in all:

1. **Harbor at Dusk** — 5 differences among gulls, sailboats and a lighthouse.
2. **Market Morning** — 6 differences across three stalls and one cat.
3. **Orchard Picnic** — 7 differences under the apple tree.
4. **Observatory Hill** — 8 differences in the night sky and camp.
5. **Clockmaker's Desk** — 10 differences among gears, books and a sleeping cat.

## How it plays

- Click either picture where the two differ; a ring and tick mark the find on
  both panels, and the counter tracks how many remain.
- Wrong clicks cost 5 seconds and break your combo; quick finds in a row
  build a combo multiplier.
- Three hints per level pulse around an unfound difference.
- Stars per level reward clean hunts; leftover time converts to bonus points.
- Keyboard play: arrow keys move the ring, Enter marks, Tab switches picture,
  H hints, P pauses, M mutes, R restarts.
- Synthesized WebAudio chimes, thuds and fanfares — no audio files.

## Layout

- `game/` — the static game (open `game/index.html` via any static server).
  Source is split by job: `scenes.js` paints, `levels.js` defines the hunts,
  `game.js` holds the rules, `render.js` draws panels and markers,
  `audio.js` synthesizes sound, `main.js` wires the page.
- `screenshots/` — four renders of the game mid-hunt.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.

Everything is original: scenes, names, art and sounds were made for this
entry. No network requests; the game runs fully offline.
