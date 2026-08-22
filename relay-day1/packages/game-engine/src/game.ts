import { createDeck, shuffleDeck } from "./deck.js";
import type { GameState, Player } from "./types.js";

const MIN_PLAYERS = 2;
const MAX_PLAYERS = 4;
const STARTING_HAND_SIZE = 5;

export function createGame(
  playerIds: readonly string[],
  random: () => number = Math.random,
): GameState {
  validatePlayerIds(playerIds);

  const deck = shuffleDeck(createDeck(), random);
  const players: Player[] = playerIds.map((id) => ({ id, hand: [] }));

  // Deal round-robin so the dealing behavior matches a real card game and
  // remains fair if deck construction ever changes later.
  for (let cardNumber = 0; cardNumber < STARTING_HAND_SIZE; cardNumber += 1) {
    for (const player of players) {
      const card = deck.pop();

      if (card === undefined) {
        throw new Error("Deck exhausted while dealing initial hands");
      }

      player.hand.push(card);
    }
  }

  const startingDiscard = deck.pop();

  if (startingDiscard === undefined) {
    throw new Error("Deck exhausted before choosing a starting discard");
  }

  return {
    players,
    currentPlayerIndex: 0,
    drawPile: deck,
    discardPile: [startingDiscard],
    status: "playing",
    winnerId: null,
  };
}

function validatePlayerIds(playerIds: readonly string[]): void {
  if (playerIds.length < MIN_PLAYERS || playerIds.length > MAX_PLAYERS) {
    throw new Error(`A game requires ${MIN_PLAYERS}-${MAX_PLAYERS} players`);
  }

  if (playerIds.some((id) => id.trim().length === 0)) {
    throw new Error("Player IDs cannot be empty");
  }

  if (new Set(playerIds).size !== playerIds.length) {
    throw new Error("Player IDs must be unique");
  }
}
