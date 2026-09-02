import { Difficulty } from "../types/player";
import { GameStats } from "../types/game";
import { RankingEntry } from "../types/ranking";

const STORAGE_KEYS = {
  STATS: "adivinhe_jogador_stats",
  RANKINGS: "adivinhe_jogador_rankings",
};

const DEFAULT_STATS: GameStats = {
  highScore: 0,
  bestStreak: 0,
  lastScore: 0,
  nickname: "Jogador",
  soundEnabled: true,
  lastDifficulty: "easy",
};

// Initial default sample leaderboard if user opens ranking for the first time
const INITIAL_SAMPLE_RANKINGS: RankingEntry[] = [
  {
    id: "sample-1",
    nickname: "Zico_10",
    score: 12000,
    difficulty: "normal",
    correctPlayers: 12,
    streak: 12,
    date: "27/08/2026",
  },
  {
    id: "sample-2",
    nickname: "Pelé_Eterno",
    score: 9500,
    difficulty: "hard",
    correctPlayers: 10,
    streak: 10,
    date: "26/08/2026",
  },
  {
    id: "sample-3",
    nickname: "Fenômeno9",
    score: 8000,
    difficulty: "easy",
    correctPlayers: 8,
    streak: 8,
    date: "25/08/2026",
  },
  {
    id: "sample-4",
    nickname: "Bebeto7",
    score: 6000,
    difficulty: "normal",
    correctPlayers: 6,
    streak: 6,
    date: "24/08/2026",
  },
  {
    id: "sample-5",
    nickname: "Garrincha7",
    score: 4000,
    difficulty: "easy",
    correctPlayers: 4,
    streak: 4,
    date: "23/08/2026",
  },
];

export function loadGameStats(): GameStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATS,
      ...parsed,
      nickname: parsed.nickname ? parsed.nickname.slice(0, 15) : "Jogador",
    };
  } catch (err) {
    console.error("Error loading stats from localStorage", err);
    return DEFAULT_STATS;
  }
}

export function saveGameStats(stats: Partial<GameStats>): GameStats {
  try {
    const current = loadGameStats();
    const updated: GameStats = {
      ...current,
      ...stats,
      nickname: stats.nickname !== undefined
        ? (stats.nickname.trim().slice(0, 15) || "Jogador")
        : current.nickname,
    };
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error("Error saving stats to localStorage", err);
    return { ...DEFAULT_STATS, ...stats };
  }
}

export function loadRankings(): RankingEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RANKINGS);
    if (!raw) {
      // Seed with initial sample rankings
      localStorage.setItem(STORAGE_KEYS.RANKINGS, JSON.stringify(INITIAL_SAMPLE_RANKINGS));
      return INITIAL_SAMPLE_RANKINGS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.sort((a, b) => b.score - a.score);
    }
    return INITIAL_SAMPLE_RANKINGS;
  } catch (err) {
    console.error("Error loading rankings from localStorage", err);
    return INITIAL_SAMPLE_RANKINGS;
  }
}

export function saveRankingEntry(entry: Omit<RankingEntry, "id" | "date">): {
  entry: RankingEntry;
  rankPosition: number;
  isTop10: boolean;
  isTop3: boolean;
  isNewRecord: boolean;
} {
  try {
    const stats = loadGameStats();
    const rankings = loadRankings();

    const formattedDate = new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date());

    const newEntry: RankingEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      date: formattedDate,
    };

    const isNewRecord = entry.score > stats.highScore && entry.score > 0;

    // Save updated highscore and streak in stats
    saveGameStats({
      lastScore: entry.score,
      highScore: Math.max(stats.highScore, entry.score),
      bestStreak: Math.max(stats.bestStreak, entry.streak),
      lastDifficulty: entry.difficulty,
    });

    if (entry.score > 0) {
      const updatedList = [...rankings, newEntry].sort((a, b) => b.score - a.score);
      localStorage.setItem(STORAGE_KEYS.RANKINGS, JSON.stringify(updatedList));

      const rankPosition = updatedList.findIndex((r) => r.id === newEntry.id) + 1;
      const isTop10 = rankPosition <= 10;
      const isTop3 = rankPosition <= 3;

      return {
        entry: newEntry,
        rankPosition,
        isTop10,
        isTop3,
        isNewRecord,
      };
    }

    return {
      entry: newEntry,
      rankPosition: 0,
      isTop10: false,
      isTop3: false,
      isNewRecord: false,
    };
  } catch (err) {
    console.error("Error saving ranking entry", err);
    const mockEntry: RankingEntry = {
      ...entry,
      id: "err",
      date: "hoje",
    };
    return {
      entry: mockEntry,
      rankPosition: 0,
      isTop10: false,
      isTop3: false,
      isNewRecord: false,
    };
  }
}
