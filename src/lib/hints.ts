import { Difficulty, HintType, Player } from "../types/player";
import { HintItem } from "../types/game";

export const ALL_HINT_TYPES: HintType[] = [
  "nationality",
  "position",
  "age",
  "club",
  "shirtNumber",
  "league",
  "overall",
];

// Dicas menos reveladoras (podem aparecer mais cedo)
export const BROAD_HINT_TYPES: HintType[] = [
  "nationality",
  "position",
  "age",
  "shirtNumber",
  "overall",
];

// Dicas fáceis companheiras ideais para iniciar o Modo Fácil (Posição e Nacionalidade)
export const EASY_INITIAL_COMPANIONS: HintType[] = [
  "position",
  "nationality",
];

// Dica intermediária
export const INTERMEDIATE_HINT_TYPE: HintType = "league";

// Dica muito reveladora (uma das mais poderosas do jogo)
export const REVEALING_HINT_TYPE: HintType = "club";

export function getHintMetadata(player: Player, type: HintType): HintItem {
  switch (type) {
    case "nationality":
      return {
        type,
        label: "Nacionalidade",
        value: `${player.nationalityFlag ? player.nationalityFlag + " " : ""}${player.nationality}`,
        icon: player.nationalityFlag || "🌍",
      };
    case "club":
      return {
        type,
        label: "Clube",
        value: player.club,
        icon: "🏟️",
      };
    case "position":
      return {
        type,
        label: "Posição",
        value: player.position,
        icon: "⚽",
      };
    case "shirtNumber":
      return {
        type,
        label: "Camisa",
        value: `Nº ${player.shirtNumber}`,
        icon: "👕",
      };
    case "league":
      return {
        type,
        label: "Liga",
        value: player.league,
        icon: "🏆",
      };
    case "age":
      return {
        type,
        label: "Idade",
        value: `${player.age} anos`,
        icon: "🎂",
      };
    case "overall":
      return {
        type,
        label: "Overall",
        value: `Rating ${player.overall}`,
        icon: "⭐",
      };
  }
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generates an intelligent, randomized progression sequence of 7 hints for a round
 * based on difficulty rules and hint strength categories.
 *
 * Rules:
 * 1. "league" (intermediária) ALWAYS appears BEFORE "club" (muito reveladora).
 * 2. "league" and "club" NEVER appear consecutively or together.
 *    At least 2 other broad hints are placed between "league" and "club" whenever possible (distance >= 3).
 * 3. Easy mode:
 *    - 2 initial hints (slots 0 and 1). "club" is NEVER in the initial 2 hints.
 *    - "league" can be in initial 2 hints or slot 2/3.
 *    - "club" appears earlier than in normal/hard (e.g., slot 3, 4, 5, or 6), respecting distance >= 3 from league.
 * 4. Normal mode:
 *    - 1 initial hint (slot 0 is a broad hint).
 *    - "league" appears in the middle (slot 2 or 3).
 *    - "club" appears later (slot 5 or 6).
 * 5. Hard mode:
 *    - 1 initial hint (slot 0 is a broad hint).
 *    - "league" does NOT appear early (slot 3 or 4).
 *    - "club" is one of the very last hints (slot 6).
 * 6. Non-fixed order: broad hints (nationality, position, age, shirtNumber, overall) are randomly shuffled each round.
 */
export function generateRoundHintSequence(difficulty: Difficulty): HintType[] {
  let sequence: HintType[] = [];
  let isValid = false;
  let attempts = 0;

  while (!isValid && attempts < 50) {
    attempts++;
    const shuffledBroad = shuffle(BROAD_HINT_TYPES); // 5 elements: nationality, position, age, shirtNumber, overall
    const tempSeq: (HintType | null)[] = Array(7).fill(null);

    if (difficulty === "easy") {
      // Easy Mode Rule:
      // - Initial 2 hints (slots 0 and 1) MUST pair a key identifier:
      //   [ "club" or "league" ] + [ "position" or "nationality" ]
      // - 70% probability of "club" being the initial identifier, 30% for "league".
      // - NEVER pair with generic hints like "age", "overall" or "shirtNumber" in the initial 2 hints.
      const useClubAsInitial = Math.random() < 0.7;
      const initialStrongType: HintType = useClubAsInitial ? "club" : "league";
      
      // Pick position or nationality as companion
      const companionType: HintType = Math.random() < 0.5 ? "position" : "nationality";
      
      // Randomly place them in slots 0 and 1
      const strongSlot = Math.random() < 0.5 ? 0 : 1;
      const companionSlot = strongSlot === 0 ? 1 : 0;

      tempSeq[strongSlot] = initialStrongType;
      tempSeq[companionSlot] = companionType;

      // The other broad hints to distribute in remaining slots
      const remainingBroad = shuffledBroad.filter((t) => t !== companionType);

      if (initialStrongType === "club") {
        // If Club is initial, Liga is placed at the end (slot 6)
        tempSeq[6] = "league";
        // Fill slots 2, 3, 4, 5 with remaining broad hints
        tempSeq[2] = remainingBroad[0];
        tempSeq[3] = remainingBroad[1];
        tempSeq[4] = remainingBroad[2];
        tempSeq[5] = remainingBroad[3];
      } else {
        // If League is initial, Club appears later (slot 4, 5, or 6) with at least 2 hints in between
        const clubPossibleSlots = [4, 5, 6];
        const clubSlot = clubPossibleSlots[Math.floor(Math.random() * clubPossibleSlots.length)];
        tempSeq[clubSlot] = "club";

        let broadIdx = 0;
        for (let i = 0; i < 7; i++) {
          if (tempSeq[i] === null) {
            tempSeq[i] = remainingBroad[broadIdx++];
          }
        }
      }
    } else if (difficulty === "normal") {
      // Normal mode:
      // - Initial hint (slot 0) is broad
      // - Liga in the middle (slot 2 or 3)
      // - Clube later (slot 5 or 6)
      // - At least 2 hints between Liga and Clube
      const normalPairs: [number, number][] = [
        [2, 5], // Liga at 2, Clube at 5 (2 hints in between)
        [2, 6], // Liga at 2, Clube at 6 (3 hints in between)
        [3, 6], // Liga at 3, Clube at 6 (2 hints in between)
      ];

      const chosenPair = normalPairs[Math.floor(Math.random() * normalPairs.length)];
      const leagueIndex = chosenPair[0];
      const clubIndex = chosenPair[1];

      tempSeq[leagueIndex] = INTERMEDIATE_HINT_TYPE; // "league"
      tempSeq[clubIndex] = REVEALING_HINT_TYPE;      // "club"

      let broadIdx = 0;
      for (let i = 0; i < 7; i++) {
        if (tempSeq[i] === null) {
          tempSeq[i] = shuffledBroad[broadIdx++];
        }
      }
    } else {
      // Hard mode:
      // - Initial hint (slot 0) is broad
      // - Liga does NOT appear early (slot 3 or 4)
      // - Clube is one of the last hints (slot 6)
      const hardPairs: [number, number][] = [
        [3, 6], // Liga at 3, Clube at 6 (2 hints in between)
        [2, 6], // Liga at 2, Clube at 6 (3 hints in between)
        [4, 6], // Liga at 4, Clube at 6 (1 hint in between, very late)
      ];

      const chosenPair = hardPairs[Math.floor(Math.random() * hardPairs.length)];
      const leagueIndex = chosenPair[0];
      const clubIndex = chosenPair[1];

      tempSeq[leagueIndex] = INTERMEDIATE_HINT_TYPE; // "league"
      tempSeq[clubIndex] = REVEALING_HINT_TYPE;      // "club"

      let broadIdx = 0;
      for (let i = 0; i < 7; i++) {
        if (tempSeq[i] === null) {
          tempSeq[i] = shuffledBroad[broadIdx++];
        }
      }
    }

    sequence = tempSeq as HintType[];

    // Validation
    if (difficulty === "easy") {
      const initialTwo = [sequence[0], sequence[1]];
      const hasClub = initialTwo.includes("club");
      const hasLeague = initialTwo.includes("league");
      // Must have exactly one of them (never both, never neither)
      isValid = (hasClub || hasLeague) && !(hasClub && hasLeague);
    } else {
      // For normal and hard, slot 0 must not be club
      isValid = sequence[0] !== "club";
    }
  }

  return sequence;
}

/**
 * Selects initial hints according to game difficulty rules:
 * - Easy: Exactly 2 initial hints from the round sequence.
 * - Normal & Hard: Exactly 1 initial hint from the round sequence.
 */
export function selectInitialHints(
  player: Player,
  difficulty: Difficulty,
  sequence?: HintType[]
): HintType[] {
  const seq = sequence || generateRoundHintSequence(difficulty);
  const count = difficulty === "easy" ? 2 : 1;
  return seq.slice(0, count);
}

/**
 * Picks the next unrevealed hint according to the round's progression sequence.
 * Implements redundancy avoidance (e.g. if club was already revealed, skips redundant league).
 */
export function getNextHint(
  revealedHints: HintType[],
  roundSequence?: HintType[]
): HintType | null {
  // If roundSequence is provided, find the next unrevealed hint in sequence order
  if (roundSequence && roundSequence.length > 0) {
    for (const hint of roundSequence) {
      if (!revealedHints.includes(hint)) {
        // Redundancy rule: if club is already revealed, skip redundant league
        if (hint === "league" && revealedHints.includes("club")) {
          continue;
        }
        return hint;
      }
    }
  }

  // Fallback if sequence exhausted or not provided
  let unrevealed = ALL_HINT_TYPES.filter((type) => !revealedHints.includes(type));

  // Redundancy rule check
  if (revealedHints.includes("club")) {
    unrevealed = unrevealed.filter((type) => type !== "league");
  }

  if (unrevealed.length === 0) return null;
  return unrevealed[0];
}

