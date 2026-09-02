import React from "react";
import { HintType, Player } from "../types/player";
import { getHintMetadata, ALL_HINT_TYPES } from "../lib/hints";
import { Lightbulb, CheckCircle2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { playHintSound } from "../lib/audio";

interface HintCardProps {
  player: Player;
  revealedHintTypes: HintType[];
  onRequestHint: () => void;
  disabled?: boolean;
  soundEnabled?: boolean;
}

export const HintCard: React.FC<HintCardProps> = ({
  player,
  revealedHintTypes,
  onRequestHint,
  disabled = false,
  soundEnabled = true,
}) => {
  const allRevealed = revealedHintTypes.length >= ALL_HINT_TYPES.length;

  const handleRequestHint = () => {
    if (disabled || allRevealed) return;
    playHintSound(soundEnabled);
    onRequestHint();
  };

  return (
    <div
      id="hints-panel-container"
      className="relative w-full rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border-2 border-emerald-500/40 shadow-2xl shadow-emerald-950/30 p-4 sm:p-6 overflow-hidden ring-1 ring-emerald-400/20"
    >
      {/* Subtle top spotlight ambient glow */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

      {/* Header with high visual hierarchy */}
      <div className="relative z-10 flex items-center justify-between mb-3.5 sm:mb-4 border-b border-emerald-500/20 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 sm:p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 shadow-sm shadow-emerald-500/20">
            <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 fill-emerald-400/20" />
          </div>
          <div>
            <h2 className="text-base sm:text-xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-white flex items-center gap-1.5">
              <span>DICAS DA RODADA</span>
              <Sparkles className="w-4 h-4 text-emerald-400 inline" />
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-400 font-medium hidden sm:block">
              Informações exclusivas para desvendar o jogador misterioso
            </p>
          </div>
        </div>

        {/* Counter Badge (discreet, does not compete) */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950/80 border border-slate-700/80 text-xs font-mono font-bold text-slate-300 shadow-inner flex-shrink-0">
          <span className="text-emerald-400 font-black">{revealedHintTypes.length}</span>
          <span className="text-slate-500">/</span>
          <span>{ALL_HINT_TYPES.length}</span>
          <span className="hidden sm:inline text-[11px] text-slate-400 font-sans font-normal ml-0.5">
            pistas
          </span>
        </div>
      </div>

      {/* Grid of revealed hints - Highlighted Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
        <AnimatePresence>
          {revealedHintTypes.map((hintType, index) => {
            const meta = getHintMetadata(player, hintType);
            return (
              <motion.div
                key={hintType}
                id={`hint-item-${hintType}`}
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.22, delay: index * 0.04 }}
                className="group relative flex items-center gap-3.5 p-3 sm:p-3.5 rounded-xl bg-slate-950/85 border border-slate-700/80 hover:border-emerald-500/50 hover:bg-slate-950 transition-all shadow-md overflow-hidden"
              >
                {/* Subtle corner accent indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-teal-500 opacity-80" />

                {/* Category Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/30 flex items-center justify-center text-xl sm:text-2xl flex-shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                  {meta.icon}
                </div>

                {/* Hint Content */}
                <div className="min-w-0 flex-1 pl-0.5">
                  <span className="block text-[10px] sm:text-[11px] font-extrabold text-emerald-400/90 uppercase tracking-widest leading-none mb-1">
                    {meta.label}
                  </span>
                  <span className="block text-base sm:text-lg font-black text-white tracking-tight truncate drop-shadow-sm">
                    {meta.value}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {allRevealed && (
        <div
          id="all-hints-revealed-notice"
          className="relative z-10 mt-3 flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs font-semibold text-emerald-300 text-center"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>Todas as 7 pistas da rodada foram reveladas!</span>
        </div>
      )}
    </div>
  );
};

