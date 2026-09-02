import React from "react";
import { Heart } from "lucide-react";
import { motion } from "motion/react";

interface AttemptsDisplayProps {
  attemptsRemaining: number; // 3, 2, 1, 0
  totalAttempts?: number;
  showWarning?: boolean;
}

export const AttemptsDisplay: React.FC<AttemptsDisplayProps> = ({
  attemptsRemaining,
  totalAttempts = 3,
  showWarning = true,
}) => {
  const isLastAttempt = attemptsRemaining === 1;

  return (
    <div className="flex flex-col items-center">
      <div
        id="attempts-hearts-container"
        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border transition-colors ${
          isLastAttempt && showWarning
            ? "border-red-500/60 bg-red-950/40 animate-pulse shadow-lg shadow-red-500/10"
            : "border-slate-800 bg-slate-900/80"
        }`}
      >
        {Array.from({ length: totalAttempts }).map((_, index) => {
          const isAlive = index < attemptsRemaining;
          return (
            <motion.div
              key={index}
              initial={false}
              animate={{
                scale: isAlive ? (isLastAttempt ? [1, 1.25, 1] : 1) : 0.85,
                opacity: isAlive ? 1 : 0.35,
              }}
              transition={{
                scale: {
                  repeat: isLastAttempt && isAlive ? Infinity : 0,
                  duration: 0.9,
                },
              }}
              className="relative flex items-center justify-center"
            >
              {isAlive ? (
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-red-500 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
              ) : (
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-slate-600 fill-slate-800" />
              )}
            </motion.div>
          );
        })}
      </div>

      {isLastAttempt && showWarning && (
        <span className="text-[11px] font-bold text-red-400 mt-1 uppercase tracking-wider animate-pulse">
          ⚠️ Última tentativa!
        </span>
      )}
    </div>
  );
};
