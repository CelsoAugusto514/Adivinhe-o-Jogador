import { Difficulty, HintType, Player } from "./player";

export type GameStatus = "menu" | "playing" | "round_won" | "game_over";

export interface HintItem {
  type: HintType;
  label: string;
  value: string | number;
  icon: string;
}

export interface GameStats {
  highScore: number;
  bestStreak: number;
  lastScore: number;
  nickname: string;
  soundEnabled: boolean;
  lastDifficulty: Difficulty;
}

export interface GuessRecord {
  guessText: string;
  isCorrect: boolean;
  timestamp: number;
}
