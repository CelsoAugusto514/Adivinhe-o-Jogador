import React from "react";
import { XCircle, History } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GuessHistoryProps {
  guesses: string[];
}

export const GuessHistory: React.FC<GuessHistoryProps> = ({ guesses }) => {
  return (
    <div
      id="guess-history-card"
      className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl p-3 sm:p-5 shadow-xl backdrop-blur-sm"
    >
      <div className="flex items-center justify-between mb-2 sm:mb-3 border-b border-slate-800/80 pb-2 sm:pb-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <History className="w-4 h-4 text-slate-400" />
          <span>Tentativas Feitas</span>
        </h3>
        <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
          {guesses.length} / 3
        </span>
      </div>

      {guesses.length === 0 ? (
        <p
          id="no-guesses-text"
          className="text-xs text-slate-500 italic py-1 sm:py-3 text-center"
        >
          Nenhum erro nesta rodada.
        </p>
      ) : (
        <div className="space-y-1.5 sm:space-y-2">
          <AnimatePresence>
            {guesses.map((guessName, idx) => (
              <motion.div
                key={`${guessName}-${idx}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-red-950/25 border border-red-500/25 text-red-300 text-xs sm:text-sm font-medium"
              >
                <div className="flex items-center gap-2 truncate">
                  <XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400 flex-shrink-0" />
                  <span className="truncate">{guessName}</span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded bg-red-950/60 text-red-400 border border-red-800/40">
                  {idx + 1}ª tentativa
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
