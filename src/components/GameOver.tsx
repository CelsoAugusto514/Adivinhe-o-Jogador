import React from "react";
import { Player, Difficulty } from "../types/player";
import { PlayerRevealCard } from "./PlayerRevealCard";
import { RotateCcw, Trophy, Home, Skull, Star, Flame, Award, Zap } from "lucide-react";
import { playClickSound } from "../lib/audio";

interface GameOverProps {
  player: Player;
  sessionScore: number;
  correctPlayers: number;
  streak: number;
  difficulty: Difficulty;
  rankPosition?: number;
  isTop10?: boolean;
  isTop3?: boolean;
  isNewRecord?: boolean;
  onPlayAgain: () => void;
  onOpenRanking: () => void;
  onGoToMenu: () => void;
  soundEnabled?: boolean;
}

export const GameOver: React.FC<GameOverProps> = ({
  player,
  sessionScore,
  correctPlayers,
  streak,
  difficulty,
  rankPosition,
  isTop10 = false,
  isTop3 = false,
  isNewRecord = false,
  onPlayAgain,
  onOpenRanking,
  onGoToMenu,
  soundEnabled = true,
}) => {
  const getDifficultyLabel = () => {
    switch (difficulty) {
      case "easy":
        return "🟢 Fácil";
      case "normal":
        return "🟡 Normal";
      case "hard":
        return "🔴 Difícil";
    }
  };

  const getRankMedal = () => {
    if (rankPosition === 1) return "🥇 1º LUGAR!";
    if (rankPosition === 2) return "🥈 2º LUGAR!";
    if (rankPosition === 3) return "🥉 3º LUGAR!";
    if (isTop10 && rankPosition) return `🏆 ${rankPosition}º LUGAR NO RANKING!`;
    return null;
  };

  const medalText = getRankMedal();

  return (
    <div
      id="game-over-screen"
      className="w-full max-w-xl mx-auto space-y-5 animate-in fade-in zoom-in-95 duration-300"
    >
      {/* Game Over Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-black tracking-wide shadow-lg shadow-red-500/10">
          <Skull className="w-4 h-4" />
          <span>FIM DE JOGO • GAME OVER</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          As 3 tentativas acabaram!
        </h2>

        {/* Special Milestone Banners */}
        {isNewRecord && (
          <div
            id="new-record-banner"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-500/20 border border-yellow-500/50 text-yellow-300 text-sm sm:text-base font-black shadow-lg shadow-yellow-500/20 animate-bounce"
          >
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span>🏆 NOVO RECORDE PESSOAL!</span>
          </div>
        )}

        {!isNewRecord && medalText && (
          <div
            id="ranking-milestone-banner"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-sm sm:text-base font-black shadow-lg shadow-emerald-500/20"
          >
            <Award className="w-5 h-5 text-emerald-400" />
            <span>{medalText}</span>
          </div>
        )}
      </div>

      {/* Reveal Secret Player Card */}
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          O JOGADOR SECRETO ERA:
        </span>
        <PlayerRevealCard player={player} isVictory={false} />
      </div>

      {/* Session Final Results Stats Card */}
      <div
        id="game-over-stats-card"
        className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md"
      >
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 border-b border-slate-800 pb-2">
          Resultado da Sessão
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Star className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Pontuação Final
              </span>
              <span className="text-base sm:text-lg font-black text-emerald-400 font-mono">
                {sessionScore.toLocaleString("pt-BR")}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Zap className="w-5 h-5 text-sky-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Jogadores Acertados
              </span>
              <span className="text-base sm:text-lg font-black text-white font-mono">
                {correctPlayers} ⚽
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-orange-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Maior Sequência
              </span>
              <span className="text-base sm:text-lg font-black text-orange-400 font-mono">
                {streak} 🔥
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Dificuldade
              </span>
              <span className="text-sm sm:text-base font-bold text-white">
                {getDifficultyLabel()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <button
          id="play-again-btn"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onPlayAgain();
          }}
          className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-base uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3"
        >
          <RotateCcw className="w-5 h-5" />
          <span>JOGAR NOVAMENTE</span>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            id="gameover-view-ranking-btn"
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onOpenRanking();
            }}
            className="w-full py-3.5 px-4 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-750 text-slate-200 hover:text-white font-bold text-sm uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center justify-center gap-2"
          >
            <Trophy className="w-4 h-4 text-yellow-400" />
            <span>VER RANKING</span>
          </button>

          <button
            id="gameover-back-menu-btn"
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onGoToMenu();
            }}
            className="w-full py-3.5 px-4 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-bold text-sm uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>VOLTAR AO MENU</span>
          </button>
        </div>
      </div>
    </div>
  );
};
