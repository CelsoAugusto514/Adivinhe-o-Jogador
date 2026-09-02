import { Difficulty } from "../types/player";

/**
 * Calculates the score awarded for the round based on the number of attempts:
 * - 1st attempt (0 wrong guesses): 1000 points
 * - 2nd attempt (1 wrong guess): 800 points
 * - 3rd attempt (2 wrong guesses): 500 points
 */
export function calculateRoundScore(
  difficulty: Difficulty = "easy",
  wrongGuesses: number = 0
): number {
  if (wrongGuesses === 0) {
    return 1000;
  }
  if (wrongGuesses === 1) {
    return 800;
  }
  return 500;
}
