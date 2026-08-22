import { COLORS, type Card } from "./types.js";

export function createDeck(): Card[] {
  return COLORS.flatMap((color) =>
    Array.from({ length: 10 }, (_, index) => {
      const value = index + 1;

      return {
        id: `${color}-${value}`,
        color,
        value,
      };
    }),
  );
}

export function shuffleDeck(
  cards: readonly Card[],
  random: () => number = Math.random,
): Card[] {
  const shuffled = [...cards];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const left = shuffled[i];
    const right = shuffled[j];

    if (left === undefined || right === undefined) {
      throw new Error("Shuffle index was unexpectedly out of bounds");
    }

    shuffled[i] = right;
    shuffled[j] = left;
  }

  return shuffled;
}
