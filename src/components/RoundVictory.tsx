import React, { useEffect } from "react";
import { Player } from "../types/player";
import { PlayerRevealCard } from "./PlayerRevealCard";
import { ArrowRight, Star, Flame, Trophy, Lightbulb, Target } from "lucide-react";
import confetti from "canvas-confetti";
import { playClickSound } from "../lib/audio";

interface RoundVictoryProps {
  player: Player;
  roundScore: number;
  sessionScore: number;
  wrongGuesses: number;
  revealedHintsCount: number;
  streak: number;
  onNextRound: () => void;
  soundEnabled?: boolean;
}

export const RoundVictory: React.FC<RoundVictoryProps> = ({
  player,
  roundScore,
  sessionScore,
  wrongGuesses,
  revealedHintsCount,
  streak,
  onNextRound,
  soundEnabled = true,
}) => {
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#34d399", "#fbbf24", "#38bdf8", "#f43f5e"],
      });
    } catch {
      // Confetti fallback
    }
  }, []);

  const handleNext = () => {
    playClickSound(soundEnabled);
    onNextRound();
  };

  const attemptsUsed = wrongGuesses + 1;

  return (
    <div
      id="round-victory-screen"
      className="w-full max-w-xl mx-auto space-y-5 animate-in fade-in zoom-in-95 duration-300"
    >
      {/* Victory Celebration Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-bold tracking-wide shadow-lg shadow-emerald-500/10">
          {roundScore === 1000 && <span>🎯 ACERTOU DE PRIMEIRA!</span>}
          {roundScore === 800 && <span>⚽ ACERTOU DE SEGUNDA!</span>}
          {roundScore === 500 && <span>⚡ ACERTOU NA 3ª TENTATIVA!</span>}
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Golaço! Ponto Marcado!
        </h2>
        <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
          +{roundScore.toLocaleString("pt-BR")} PONTOS
        </div>
      </div>

      {/* Revealed Player Card */}
      <PlayerRevealCard player={player} isVictory={true} />

      {/* Round Summary Card */}
      <div
        id="round-summary-card"
        className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md"
      >
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 border-b border-slate-800 pb-2">
          Resumo da Rodada
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Star className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Pontos Ganhos
              </span>
              <span className="text-sm sm:text-base font-black text-emerald-400 font-mono">
                +{roundScore}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Target className="w-5 h-5 text-sky-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Tentativas
              </span>
              <span className="text-sm sm:text-base font-black text-white font-mono">
                {attemptsUsed}/3
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Lightbulb className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Dicas Usadas
              </span>
              <span className="text-sm sm:text-base font-black text-white font-mono">
                {revealedHintsCount}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-orange-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Sequência
              </span>
              <span className="text-sm sm:text-base font-black text-orange-400 font-mono">
                {streak} 🔥
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5 col-span-2 sm:col-span-2">
            <Trophy className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                Pontuação Total
              </span>
              <span className="text-base sm:text-lg font-black text-white font-mono">
                {sessionScore.toLocaleString("pt-BR")} pts
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Next Player Action Button */}
      <button
        id="next-player-btn"
        type="button"
        onClick={handleNext}
        className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-base uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3"
      >
        <span>PRÓXIMO JOGADOR</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
