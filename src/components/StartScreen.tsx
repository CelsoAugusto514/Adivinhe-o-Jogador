import React, { useState } from "react";
import { Difficulty } from "../types/player";
import { GameStats } from "../types/game";
import { DifficultySelector } from "./DifficultySelector";
import { SoundToggle } from "./SoundToggle";
import { Trophy, Flame, Star, Play, User, Sparkles } from "lucide-react";
import { playClickSound } from "../lib/audio";

interface StartScreenProps {
  stats: GameStats;
  selectedDifficulty: Difficulty;
  onSelectDifficulty: (diff: Difficulty) => void;
  onStartGame: (nickname: string) => void;
  onOpenRanking: () => void;
  onToggleSound: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  stats,
  selectedDifficulty,
  onSelectDifficulty,
  onStartGame,
  onOpenRanking,
  onToggleSound,
}) => {
  const [nickname, setNickname] = useState(stats.nickname || "Jogador");

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound(stats.soundEnabled);
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    } catch {
      window.scrollTo(0, 0);
    }
    const finalNickname = nickname.trim().slice(0, 15) || "Jogador";
    onStartGame(finalNickname);
  };

  return (
    <div
      id="start-screen-container"
      className="w-full max-w-xl mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-300 py-4"
    >
      {/* Top Header & Sound Toggle */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FUTEBOL TRIVIA • ED. 2026</span>
        </div>
        <SoundToggle enabled={stats.soundEnabled} onToggle={onToggleSound} />
      </div>

      {/* Main Game Title Card */}
      <div className="text-center space-y-2.5">
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-2">
          <span>ADIVINHE O JOGADOR</span>
          <span className="text-emerald-400">⚽</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-300 font-semibold max-w-md mx-auto">
          Quantos jogadores você consegue acertar antes de perder?
        </p>
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 font-medium">
          <span>3 tentativas por jogador:</span>
          <span className="text-emerald-400 font-bold">1ª (1.000 pts)</span>
          <span className="text-slate-500">•</span>
          <span className="text-yellow-400 font-bold">2ª (800 pts)</span>
          <span className="text-slate-500">•</span>
          <span className="text-sky-400 font-bold">3ª (500 pts)</span>
        </div>
      </div>

      {/* Player Profile & Stats Banner */}
      <div
        id="player-stats-banner"
        className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md space-y-4"
      >
        {/* Nickname Input Field */}
        <div>
          <label
            htmlFor="player-nickname-input"
            className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1.5"
          >
            <User className="w-4 h-4 text-emerald-400" />
            <span>Seu nome / Nickname</span>
          </label>
          <input
            id="player-nickname-input"
            type="text"
            maxLength={15}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Jogador"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm font-semibold focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
          />
          <span className="text-[10px] text-slate-500 mt-1 block text-right font-mono">
            {nickname.length}/15 caracteres
          </span>
        </div>

        {/* User Global Stats Record Cards */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-slate-800/80">
          {/* Melhor Sequência */}
          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-center">
            <Flame className="w-4 h-4 text-orange-400 mx-auto mb-1" />
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Melhor Sequência
            </span>
            <span className="block text-base sm:text-lg font-black text-orange-400 font-mono">
              {stats.bestStreak} 🔥
            </span>
          </div>

          {/* Recorde de Pontos */}
          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-center">
            <Trophy className="w-4 h-4 text-yellow-400 mx-auto mb-1" />
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Recorde Pontos
            </span>
            <span className="block text-base sm:text-lg font-black text-yellow-400 font-mono">
              {stats.highScore.toLocaleString("pt-BR")}
            </span>
          </div>

          {/* Última Pontuação */}
          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-center">
            <Star className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Última Pontuação
            </span>
            <span className="block text-base sm:text-lg font-black text-emerald-400 font-mono">
              {stats.lastScore.toLocaleString("pt-BR")}
            </span>
          </div>
        </div>

        {/* Ver Ranking Button */}
        <button
          id="start-view-ranking-btn"
          type="button"
          onClick={() => {
            playClickSound(stats.soundEnabled);
            onOpenRanking();
          }}
          className="w-full py-2.5 px-4 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-750 hover:border-slate-600 text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center justify-center gap-2"
        >
          <Trophy className="w-4 h-4 text-yellow-400" />
          <span>VER RANKING</span>
        </button>
      </div>

      {/* Difficulty Selection */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md">
        <DifficultySelector
          selectedDifficulty={selectedDifficulty}
          onSelect={onSelectDifficulty}
          soundEnabled={stats.soundEnabled}
        />
      </div>

      {/* Start Game Action */}
      <form onSubmit={handleStart}>
        <button
          id="start-game-btn"
          type="submit"
          className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-lg uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-3"
        >
          <Play className="w-6 h-6 fill-current" />
          <span>COMEÇAR JOGO</span>
        </button>
      </form>
    </div>
  );
};
