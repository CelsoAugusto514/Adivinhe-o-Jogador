export type Difficulty = "easy" | "normal" | "hard";

export type HintType =
  | "nationality"
  | "position"
  | "age"
  | "club"
  | "shirtNumber"
  | "league"
  | "overall";

export interface Player {
  id: number;
  name: string;
  knownName: string;
  aliases: string[];
  nationality: string;
  nationalityFlag?: string;
  age: number;
  position: string;
  club: string;
  league: string;
  shirtNumber: number;
  overall: number;
  difficulties: Difficulty[];
  image?: string;
}
