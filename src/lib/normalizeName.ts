import { Player } from "../types/player";

/**
 * Normalizes a string by:
 * - Converting to lowercase
 * - Stripping diacritics / accents (e.g. é -> e, ã -> a)
 * - Removing punctuation, dots, dashes, parentheses
 * - Trimming and collapsing multiple spaces into a single space
 */
export function normalizeString(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/[^a-z0-9\s]/g, " ")     // Replace punctuation with spaces
    .replace(/\s+/g, " ")             // Collapse spaces
    .trim();
}

/**
 * Checks if a user's guess matches the player's name, knownName, or any alias.
 */
export function isCorrectGuess(guess: string, player: Player): boolean {
  const normGuess = normalizeString(guess);
  if (!normGuess) return false;

  // 1. Check normalized full name
  if (normalizeString(player.name) === normGuess) {
    return true;
  }

  // 2. Check normalized known name
  if (normalizeString(player.knownName) === normGuess) {
    return true;
  }

  // 3. Check aliases
  for (const alias of player.aliases) {
    if (normalizeString(alias) === normGuess) {
      return true;
    }
  }

  return false;
}
