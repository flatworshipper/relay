import { describe, expect, it } from "vitest";
import { COLORS, createDeck, shuffleDeck } from "../src/index.js";

describe("createDeck", () => {
  it("creates exactly 40 cards", () => {
    expect(createDeck()).toHaveLength(40);
  });

  it("creates values 1 through 10 for every color", () => {
    const deck = createDeck();

    for (const color of COLORS) {
      expect(
        deck.filter((card) => card.color === color).map((card) => card.value),
      ).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    }
  });

  it("gives every card a unique ID", () => {
    const deck = createDeck();
    expect(new Set(deck.map((card) => card.id)).size).toBe(40);
  });
});

describe("shuffleDeck", () => {
  it("does not mutate the input array", () => {
    const deck = createDeck();
    const before = [...deck];

    shuffleDeck(deck, () => 0.5);

    expect(deck).toEqual(before);
  });

  it("preserves every card exactly once", () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck, () => 0.25);

    expect(shuffled).toHaveLength(deck.length);
    expect(shuffled.map((card) => card.id).sort()).toEqual(
      deck.map((card) => card.id).sort(),
    );
  });

  it("can produce a different order", () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck, () => 0);

    expect(shuffled.map((card) => card.id)).not.toEqual(
      deck.map((card) => card.id),
    );
  });
});
