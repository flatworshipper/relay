import { describe, expect, it } from "vitest";
import { createGame } from "../src/index.js";

describe("createGame", () => {
  it("keeps players in the provided order", () => {
    const state = createGame(["alice", "bob"], () => 0.5);
    expect(state.players.map((player) => player.id)).toEqual(["alice", "bob"]);
  });

  it("deals five cards to each player", () => {
    const state = createGame(["alice", "bob", "carol"], () => 0.5);
    expect(state.players.map((player) => player.hand.length)).toEqual([5, 5, 5]);
  });

  it("starts with the first player active", () => {
    const state = createGame(["alice", "bob"], () => 0.5);
    expect(state.currentPlayerIndex).toBe(0);
  });

  it("starts in playing status with no winner", () => {
    const state = createGame(["alice", "bob"], () => 0.5);
    expect(state.status).toBe("playing");
    expect(state.winnerId).toBeNull();
  });

  it("puts exactly one card in the discard pile", () => {
    const state = createGame(["alice", "bob"], () => 0.5);
    expect(state.discardPile).toHaveLength(1);
  });

  it("leaves the correct number of cards in the draw pile", () => {
    const state = createGame(["alice", "bob", "carol", "dave"], () => 0.5);
    expect(state.drawPile).toHaveLength(19);
  });

  it("accounts for all 40 cards exactly once", () => {
    const state = createGame(["alice", "bob", "carol"], () => 0.5);
    const allCards = [
      ...state.players.flatMap((player) => player.hand),
      ...state.drawPile,
      ...state.discardPile,
    ];

    expect(allCards).toHaveLength(40);
    expect(new Set(allCards.map((card) => card.id)).size).toBe(40);
  });

  it("rejects fewer than two players", () => {
    expect(() => createGame(["alice"])).toThrow("2-4 players");
  });

  it("rejects more than four players", () => {
    expect(() => createGame(["a", "b", "c", "d", "e"])).toThrow("2-4 players");
  });

  it("rejects duplicate player IDs", () => {
    expect(() => createGame(["alice", "alice"])).toThrow("must be unique");
  });

  it("rejects empty player IDs", () => {
    expect(() => createGame(["alice", "   "])).toThrow("cannot be empty");
  });
});
