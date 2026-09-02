import { Difficulty } from "./player";

export interface RankingEntry {
  id: string;
  nickname: string;
  score: number;
  difficulty: Difficulty;
  correctPlayers: number;
  streak: number;
  date: string;
}
