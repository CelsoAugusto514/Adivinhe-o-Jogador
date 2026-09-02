import React, { useState } from "react";
import { Difficulty } from "../types/player";
import { SoundToggle } from "./SoundToggle";
import { AttemptsDisplay } from "./AttemptsDisplay";
import { Trophy, Flame, Star, ArrowLeft, FastForward, Heart, LogOut } from "lucide-react";
import { playClickSound } from "../lib/audio";
import { motion, AnimatePresence } from "motion/react";

interface GameHeaderProps {
  sessionScore: number;
  streak: number;
  highScore: number;
  attemptsRemaining: number;
  skipsRemaining?: number;
  difficulty: Difficulty;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onExitToMenu: () => void;
  isGameOver?: boolean;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  sessionScore,
  streak,
  highScore,
  attemptsRemaining,
  skipsRemaining = 3,
  difficulty,
  soundEnabled,
  onToggleSound,
  onExitToMenu,
  isGameOver = false,
}) => {
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const getDifficultyBadge = () => {
    switch (difficulty) {
      case "easy":
        return {
          text: "🟢 Fácil",
          classes: "border-emerald-500/40 text-emerald-300 bg-emerald-950/40",
        };
      case "normal":
        return {
          text: "🟡 Normal",
          classes: "border-yellow-500/40 text-yellow-300 bg-yellow-950/40",
        };
      case "hard":
        return {
          text: "🔴 Difícil",
          classes: "border-red-500/40 text-red-300 bg-red-950/40",
        };
    }
  };

  const badge = getDifficultyBadge();

  const handleMenuClick = () => {
    playClickSound(soundEnabled);
    if (isGameOver) {
      onExitToMenu();
    } else {
      setShowExitConfirm(true);
    }
  };

  return (
    <>
      <header className="w-full bg-slate-900/95 border-b border-slate-800/90 backdrop-blur-md sticky top-0 z-30 px-3 sm:px-6 py-2.5 sm:py-3 shadow-lg">
        <div className="max-w-5xl mx-auto flex flex-col gap-2 sm:gap-3">
          {/* Top bar: Brand + actions */}
          <div className="flex items-center justify-between">
            <button
              id="back-to-menu-btn"
              type="button"
              onClick={handleMenuClick}
              className="flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs sm:text-xs font-bold text-slate-200 hover:text-white transition-all cursor-pointer min-h-[40px] sm:min-h-0"
              aria-label="Voltar ao Menu Principal"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-400" />
              <span>Menu</span>
            </button>

            <h1 className="text-sm sm:text-lg font-black tracking-tight text-white flex items-center gap-1.5">
              <span>ADIVINHE O JOGADOR</span>
              <span className="text-emerald-400">⚽</span>
            </h1>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <span
                id="header-difficulty-badge"
                className={`text-[11px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-full border font-semibold ${badge.classes}`}
              >
                {badge.text}
              </span>
              <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
            </div>
          </div>

          {/* MOBILE STREAMLINED HUD (< sm screens) */}
          <div className="grid grid-cols-4 gap-1.5 sm:hidden pt-1.5 border-t border-slate-800/60 text-center">
            {/* Pontos */}
            <div
              id="mobile-stat-score"
              className="px-1.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800/80 flex flex-col items-center justify-center"
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">Pontos</span>
              <span className="text-xs font-black text-emerald-400 font-mono truncate">
                {sessionScore.toLocaleString("pt-BR")}
              </span>
            </div>

            {/* Streak */}
            <div
              id="mobile-stat-streak"
              className="px-1.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800/80 flex flex-col items-center justify-center"
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">Sequência</span>
              <span className="text-xs font-black text-orange-400 font-mono">
                {streak} {streak > 0 ? "🔥" : ""}
              </span>
            </div>

            {/* Pulos */}
            <div
              id="mobile-stat-skips"
              className="px-1.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800/80 flex flex-col items-center justify-center"
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">Pulos</span>
              <span className={`text-xs font-black font-mono ${skipsRemaining > 0 ? "text-sky-400" : "text-slate-500"}`}>
                {skipsRemaining}/3 ⏭️
              </span>
            </div>

            {/* Vidas / Tentativas */}
            <div
              id="mobile-stat-attempts"
              className="px-1.5 py-1 rounded-lg bg-slate-950/70 border border-slate-800/80 flex flex-col items-center justify-center"
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">Vidas</span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={`w-3.5 h-3.5 ${
                      idx < attemptsRemaining
                        ? "fill-red-500 text-red-500"
                        : "fill-slate-800 text-slate-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* DESKTOP / TABLET DASHBOARD PANEL (>= sm screens) */}
          <div className="hidden sm:grid grid-cols-5 gap-2 pt-1 border-t border-slate-800/50">
            {/* Pontos */}
            <div
              id="header-stat-score"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800/60"
            >
              <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <Star className="w-4 h-4 fill-emerald-400/20" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Pontos
                </span>
                <span className="text-sm sm:text-base font-black text-emerald-400 font-mono">
                  {sessionScore.toLocaleString("pt-BR")}
                </span>
              </div>
            </div>

            {/* Sequência */}
            <div
              id="header-stat-streak"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800/60"
            >
              <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400">
                <Flame className="w-4 h-4 fill-orange-400/20" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Sequência
                </span>
                <span className="text-sm sm:text-base font-black text-orange-400 font-mono">
                  {streak} {streak > 0 ? "🔥" : ""}
                </span>
              </div>
            </div>

            {/* Pulos Restantes */}
            <div
              id="header-stat-skips"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800/60"
            >
              <div className={`p-1.5 rounded-lg ${skipsRemaining > 0 ? "bg-sky-500/10 text-sky-400" : "bg-slate-800 text-slate-500"}`}>
                <FastForward className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Pulos
                </span>
                <span className={`text-sm sm:text-base font-black font-mono ${skipsRemaining > 0 ? "text-sky-400" : "text-slate-500"}`}>
                  {skipsRemaining}/3
                </span>
              </div>
            </div>

            {/* Recorde */}
            <div
              id="header-stat-record"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/60 border border-slate-800/60"
            >
              <div className="p-1.5 rounded-lg bg-yellow-500/10 text-yellow-400">
                <Trophy className="w-4 h-4 fill-yellow-400/20" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Recorde
                </span>
                <span className="text-sm sm:text-base font-black text-yellow-400 font-mono">
                  {highScore.toLocaleString("pt-BR")}
                </span>
              </div>
            </div>

            {/* Tentativas */}
            <div
              id="header-stat-attempts"
              className="flex items-center justify-between sm:justify-center px-3 py-1 rounded-xl bg-slate-950/60 border border-slate-800/60"
            >
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mb-0.5">
                  Tentativas
                </span>
                <AttemptsDisplay
                  attemptsRemaining={attemptsRemaining}
                  showWarning={false}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Exit to Menu In-App Confirmation Modal (Guaranteed to work in iframe) */}
      <AnimatePresence>
        {showExitConfirm && (
          <div
            id="exit-menu-confirm-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-3 text-amber-400">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <LogOut className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    Voltar ao Menu Principal?
                  </h3>
                  <p className="text-xs text-slate-400">
                    A partida atual será encerrada.
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Pontos da Partida:</span>
                  <span className="font-bold text-emerald-400">{sessionScore.toLocaleString("pt-BR")} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sequência:</span>
                  <span className="font-bold text-orange-400">{streak} acerto(s)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  id="confirm-exit-menu-btn"
                  type="button"
                  onClick={() => {
                    setShowExitConfirm(false);
                    onExitToMenu();
                  }}
                  className="py-3 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer min-h-[44px] flex items-center justify-center"
                >
                  Sim, Sair
                </button>
                <button
                  id="cancel-exit-menu-btn"
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setShowExitConfirm(false);
                  }}
                  className="py-3 px-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer min-h-[44px] flex items-center justify-center"
                >
                  Continuar Jogo
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
