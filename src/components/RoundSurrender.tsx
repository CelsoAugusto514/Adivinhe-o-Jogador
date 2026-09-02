import React from "react";
import { Player } from "../types/player";
import { PlayerRevealCard } from "./PlayerRevealCard";
import { ArrowRight, Flag, Trophy, RotateCcw, AlertTriangle } from "lucide-react";
import { playClickSound } from "../lib/audio";

interface RoundSurrenderProps {
  player: Player;
  sessionScore: number;
  skipsRemaining: number;
  onNextRound: () => void;
  onEndGame: () => void;
  soundEnabled?: boolean;
}

export const RoundSurrender: React.FC<RoundSurrenderProps> = ({
  player,
  sessionScore,
  skipsRemaining,
  onNextRound,
  onEndGame,
  soundEnabled = true,
}) => {
  return (
    <div
      id="round-surrender-screen"
      className="w-full max-w-xl mx-auto space-y-5 animate-in fade-in zoom-in-95 duration-300"
    >
      {/* Surrender Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-black tracking-wide shadow-lg shadow-amber-500/10">
          <Flag className="w-4 h-4" />
          <span>RODADA ENCERRADA • DESISTÊNCIA</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Você desistiu desta rodada
        </h2>
        <p className="text-sm text-slate-400">
          Nenhum ponto foi adicionado e sua sequência de acertos foi zerada.
        </p>
      </div>

      {/* Revealed Player Card */}
      <div className="space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          O JOGADOR SECRETO ERA:
        </span>
        <PlayerRevealCard player={player} isVictory={false} />
      </div>

      {/* Surrender summary info */}
      <div
        id="surrender-summary-card"
        className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-md"
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="block text-[10px] text-slate-400 uppercase font-semibold">
              Pontos Mantidos
            </span>
            <span className="text-base sm:text-lg font-black text-emerald-400 font-mono">
              {sessionScore.toLocaleString("pt-BR")}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="block text-[10px] text-slate-400 uppercase font-semibold">
              Pulos Restantes
            </span>
            <span className="text-base sm:text-lg font-black text-sky-400 font-mono">
              {skipsRemaining}/3 ⏭️
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <button
          id="surrender-next-player-btn"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onNextRound();
          }}
          className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-base uppercase tracking-wider transition-all duration-150 cursor-pointer shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-3"
        >
          <span>CONTINUAR • PRÓXIMO JOGADOR</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <button
          id="surrender-end-game-btn"
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onEndGame();
          }}
          className="w-full py-3.5 px-4 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-750 text-slate-200 hover:text-white font-bold text-sm uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4 text-slate-400" />
          <span>FINALIZAR PARTIDA E SALVAR PONTUAÇÃO</span>
        </button>
      </div>
    </div>
  );
};
