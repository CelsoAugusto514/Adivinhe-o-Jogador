import { PLAYERS_DATABASE } from "../data/players";
import { Difficulty, Player } from "../types/player";
import { normalizeString } from "./normalizeName";

const MAX_RECENT_HISTORY = 10;

/**
 * Gets players eligible for the selected difficulty, excluding recent IDs.
 * Implements fallback if eligible pool is too small.
 */
export function getEligiblePlayers(
  difficulty: Difficulty,
  recentPlayerIds: number[]
): Player[] {
  const allForDifficulty = PLAYERS_DATABASE.filter((p) =>
    p.difficulties.includes(difficulty)
  );

  if (allForDifficulty.length === 0) {
    // Ultimate fallback if any error
    return PLAYERS_DATABASE;
  }

  // Filter out recent
  let eligible = allForDifficulty.filter((p) => !recentPlayerIds.includes(p.id));

  // Fallback: If not enough players (e.g. pool exhausted or small),
  // progressively prune recent IDs
  let pruneCount = 1;
  while (eligible.length === 0 && pruneCount <= recentPlayerIds.length) {
    const reducedRecent = recentPlayerIds.slice(pruneCount);
    eligible = allForDifficulty.filter((p) => !reducedRecent.includes(p.id));
    pruneCount++;
  }

  if (eligible.length === 0) {
    return allForDifficulty;
  }

  return eligible;
}

/**
 * Selects a random secret player and updates the recent player IDs history.
 */
export function selectRandomPlayer(
  difficulty: Difficulty,
  recentPlayerIds: number[]
): { player: Player; updatedRecentIds: number[] } {
  const eligible = getEligiblePlayers(difficulty, recentPlayerIds);
  const randomIndex = Math.floor(Math.random() * eligible.length);
  const player = eligible[randomIndex];

  const updatedRecentIds = [...recentPlayerIds, player.id].slice(-MAX_RECENT_HISTORY);

  return { player, updatedRecentIds };
}

/**
 * Autocomplete suggestions:
 * Searches across the ENTIRE database (Rule 44).
 * Matches by knownName, name, or aliases.
 * Does not bias towards secret player or current hints.
 */
export function getAutocompleteSuggestions(query: string, limit = 5): Player[] {
  const normQuery = normalizeString(query);
  if (!normQuery || normQuery.length < 1) return [];

  const matched: Player[] = [];
  const seenIds = new Set<number>();

  for (const player of PLAYERS_DATABASE) {
    if (seenIds.has(player.id)) continue;

    const normKnown = normalizeString(player.knownName);
    const normName = normalizeString(player.name);

    // Exact prefix match in knownName or name gets priority
    if (
      normKnown.startsWith(normQuery) ||
      normName.startsWith(normQuery) ||
      normKnown.includes(` ${normQuery}`) ||
      normName.includes(` ${normQuery}`)
    ) {
      matched.push(player);
      seenIds.add(player.id);
      if (matched.length >= limit) break;
    }
  }

  // If still need more, match any alias or partial includes
  if (matched.length < limit) {
    for (const player of PLAYERS_DATABASE) {
      if (seenIds.has(player.id)) continue;

      const normKnown = normalizeString(player.knownName);
      const normName = normalizeString(player.name);

      let aliasMatch = false;
      for (const alias of player.aliases) {
        const normAlias = normalizeString(alias);
        if (normAlias.includes(normQuery)) {
          aliasMatch = true;
          break;
        }
      }

      if (aliasMatch || normKnown.includes(normQuery) || normName.includes(normQuery)) {
        matched.push(player);
        seenIds.add(player.id);
        if (matched.length >= limit) break;
      }
    }
  }

  return matched.slice(0, limit);
}
