# EMBERCOURT — 60-card draft, 5 rivals, 15 relics, boss Phase 2

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/hioraeriska/best-card-game-20261218-v10/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/hioraeriska/best-card-game-20261218-v10/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

https://make.fun/c/best-card-game-20261218-0000

![Genre](https://img.shields.io/badge/genre-roguelite%20deckbuilder-orange)
![Players](https://img.shields.io/badge/players-1%20vs%20court-green)
![Platform](https://img.shields.io/badge/platform-browser%20offline-blue)
![Controls](https://img.shields.io/badge/controls-keyboard%20%2B%20mouse-purple)

Draft **1 of 3** from a **60-card pool** (20 designs × 3 tiers) after every
duel, collect **15 relics**, and climb a **5-rival ladder** to the Ember
Queen — who ignites **Phase 2 at half HP**.

## How to play

- Open `game/index.html` in a desktop browser. No network needed.
- Click a card, or press keys **1-5**, to play it. **E** ends the turn.
- **Burn** and **Venom** tick damage every turn; **Frost** weakens the
  rival's telegraphed intent. Block absorbs damage first.
- Win a duel: draft 1 of 3 cards, gain a relic, heal 10, next rival.
- Deterministic seed — every run is reproducible. **R** restarts.

## Source layout

- `game/index.html` — the whole game (cards, rivals, relics, render).
- `main.ts` — copies `game/` and `screenshots/` out, writes the dossier.
- `screenshots/` — title, battle, draft, win.
