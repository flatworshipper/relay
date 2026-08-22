# Relay — Day 1 scaffold

This scaffold intentionally contains only the pure game-engine work for Day 1.
No React, HTTP, WebSockets, PostgreSQL, Redis, or AWS yet.

## Run

```bash
npm install
npm test
npm run typecheck
npm run build
```

## Day 1 API

```ts
import { createGame } from "@relay/game-engine";

const state = createGame(["alice", "bob"]);
console.log(state);
```

## Key decisions to understand

- `createDeck()` returns a fresh 40-card deck: four colors × values 1–10.
- `shuffleDeck()` uses Fisher–Yates, which is O(n), and returns a copy rather than mutating its caller's array.
- `createGame()` accepts only 2–4 unique, non-empty player IDs.
- Cards are dealt round-robin, five per player.
- The first player starts, one card is placed in the discard pile, and the remaining cards form the draw pile.
- An injectable random function makes shuffle-dependent tests deterministic without weakening production randomness.
