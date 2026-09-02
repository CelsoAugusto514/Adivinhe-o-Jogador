import React, { useState } from "react";
import { RankingEntry } from "../types/ranking";
import { Difficulty } from "../types/player";
import { Trophy, ArrowLeft, Medal, Users, Calendar, Sparkles } from "lucide-react";
import { playClickSound } from "../lib/audio";

interface RankingProps {
  rankings: RankingEntry[];
  onClose: () => void;
  soundEnabled?: boolean;
}

export const Ranking: React.FC<RankingProps> = ({
  rankings,
  onClose,
  soundEnabled = true,
}) => {
  const [filter, setFilter] = useState<"all" | Difficulty>("all");

  const filteredRankings = rankings
    .filter((entry) => (filter === "all" ? true : entry.difficulty === filter))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  const getDifficultyBadge = (diff: Difficulty) => {
    switch (diff) {
      case "easy":
        return <span className="text-xs text-emerald-400 font-semibold">🟢 Fácil</span>;
      case "normal":
        return <span className="text-xs text-yellow-400 font-semibold">🟡 Normal</span>;
      case "hard":
        return <span className="text-xs text-red-400 font-semibold">🔴 Difícil</span>;
    }
  };

  const getRankBadge = (pos: number) => {
    if (pos === 1) {
      return (
        <span className="w-8 h-8 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/50 flex items-center justify-center font-black text-sm shadow-md shadow-yellow-500/10">
          🥇
        </span>
      );
    }
    if (pos === 2) {
      return (
        <span className="w-8 h-8 rounded-full bg-slate-400/20 text-slate-200 border border-slate-400/50 flex items-center justify-center font-black text-sm">
          🥈
        </span>
      );
    }
    if (pos === 3) {
      return (
        <span className="w-8 h-8 rounded-full bg-amber-700/20 text-amber-300 border border-amber-600/50 flex items-center justify-center font-black text-sm">
          🥉
        </span>
      );
    }
    return (
      <span className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center font-bold text-xs font-mono">
        {pos}º
      </span>
    );
  };

  return (
    <div
      id="ranking-modal-view"
      className="w-full max-w-2xl mx-auto space-y-5 animate-in fade-in zoom-in-95 duration-200"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <button
          id="ranking-back-btn"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onClose();
          }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar</span>
        </button>

        <div className="flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-400" />
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            RANKING TOP 10
          </h2>
        </div>

        <div className="w-16" />
      </div>

      {/* Filter Tabs */}
      <div
        id="ranking-filter-tabs"
        className="flex items-center justify-center p-1.5 rounded-xl bg-slate-900 border border-slate-800 gap-1 overflow-x-auto"
      >
        <button
          id="ranking-filter-all"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            setFilter("all");
          }}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
            filter === "all"
              ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
              : "text-slate-400 hover:text-white"
          }`}
        >
          GERAL
        </button>

        <button
          id="ranking-filter-easy"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            setFilter("easy");
          }}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
            filter === "easy"
              ? "bg-emerald-950 text-emerald-300 border border-emerald-500/60 shadow-md"
              : "text-slate-400 hover:text-emerald-400"
          }`}
        >
          🟢 FÁCIL
        </button>

        <button
          id="ranking-filter-normal"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            setFilter("normal");
          }}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
            filter === "normal"
              ? "bg-yellow-950 text-yellow-300 border border-yellow-500/60 shadow-md"
              : "text-slate-400 hover:text-yellow-400"
          }`}
        >
          🟡 NORMAL
        </button>

        <button
          id="ranking-filter-hard"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            setFilter("hard");
          }}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
            filter === "hard"
              ? "bg-red-950 text-red-300 border border-red-500/60 shadow-md"
              : "text-slate-400 hover:text-red-400"
          }`}
        >
          🔴 DIFÍCIL
        </button>
      </div>

      {/* Leaderboard Table / Cards */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md">
        {filteredRankings.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <Users className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm font-semibold text-slate-400">
              Nenhuma pontuação registrada nesta categoria ainda.
            </p>
            <p className="text-xs text-slate-500">
              Jogue uma partida e seja o primeiro a figurar no Top 10!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {filteredRankings.map((entry, index) => {
              const position = index + 1;
              return (
                <div
                  key={entry.id}
                  id={`ranking-row-${entry.id}`}
                  className={`p-3 sm:p-4 flex items-center justify-between gap-3 transition-colors ${
                    position <= 3 ? "bg-slate-950/40" : "hover:bg-slate-800/40"
                  }`}
                >
                  {/* Position Badge & Player Name */}
                  <div className="flex items-center gap-3 min-w-0">
                    {getRankBadge(position)}
                    <div className="truncate">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm sm:text-base text-white truncate">
                          {entry.nickname}
                        </span>
                        {position === 1 && (
                          <Sparkles className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        {filter === "all" && getDifficultyBadge(entry.difficulty)}
                        <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {entry.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Score and Stats */}
                  <div className="text-right flex-shrink-0">
                    <span className="block text-base sm:text-lg font-black text-emerald-400 font-mono">
                      {entry.score.toLocaleString("pt-BR")}
                    </span>
                    <span className="block text-[11px] text-slate-400 font-medium">
                      {entry.correctPlayers} {entry.correctPlayers === 1 ? "jogador" : "jogadores"} acertados
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Return Button */}
      <button
        id="ranking-bottom-close-btn"
        type="button"
        onClick={() => {
          playClickSound(soundEnabled);
          onClose();
        }}
        className="w-full py-3.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm uppercase tracking-wider transition-all cursor-pointer"
      >
        VOLTAR AO JOGO
      </button>
    </div>
  );
};
