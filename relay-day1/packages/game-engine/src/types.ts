export const COLORS = ["red", "blue", "green", "yellow"] as const;

export type Color = (typeof COLORS)[number];

export interface Card {
  id: string;
  color: Color;
  value: number;
}

export interface Player {
  id: string;
  hand: Card[];
}

export type GameStatus = "waiting" | "playing" | "finished";

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  drawPile: Card[];
  discardPile: Card[];
  status: GameStatus;
  winnerId: string | null;
}
