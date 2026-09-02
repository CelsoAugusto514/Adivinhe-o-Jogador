import React from "react";
import { Player } from "../types/player";
import { Shield, Trophy, Star } from "lucide-react";
import { motion } from "motion/react";

interface PlayerRevealCardProps {
  player: Player;
  isVictory?: boolean;
}

export const PlayerRevealCard: React.FC<PlayerRevealCardProps> = ({
  player,
  isVictory = true,
}) => {
  return (
    <motion.div
      id="player-reveal-card"
      initial={{ scale: 0.9, opacity: 0, y: 12 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.5 }}
      className={`relative w-full max-w-md mx-auto overflow-hidden rounded-2xl border p-5 sm:p-6 shadow-2xl backdrop-blur-md ${
        isVictory
          ? "border-emerald-500/50 bg-gradient-to-b from-slate-900 via-slate-925 to-slate-950 shadow-emerald-500/10"
          : "border-red-500/40 bg-gradient-to-b from-slate-900 via-slate-925 to-slate-950 shadow-red-500/10"
      }`}
    >
      {/* Top Header with Overall Badge & Jersey Number */}
      <div className="flex items-center justify-between mb-4">
        {/* Rating Shield */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-500/40 shadow-inner">
          <Star className="w-4 h-4 text-emerald-400 fill-emerald-400" />
          <div className="flex flex-col items-start leading-none">
            <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider">
              OVERALL
            </span>
            <span className="text-lg font-black text-emerald-400 font-mono">
              {player.overall}
            </span>
          </div>
        </div>

        {/* Nationality Flag + Name badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 text-sm font-semibold">
          <span className="text-lg">{player.nationalityFlag || "🌍"}</span>
          <span>{player.nationality}</span>
        </div>

        {/* Shirt Number */}
        <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 font-mono font-bold text-sm">
          <span className="text-xs text-slate-500">#</span>
          <span>{player.shirtNumber}</span>
        </div>
      </div>

      {/* Main Player Display */}
      <div className="flex flex-col items-center text-center my-3">
        {/* Card Avatar / Shield */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-emerald-400/60 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-850 flex items-center justify-center p-3 shadow-lg shadow-black/60 mb-3">
          <span className="text-4xl sm:text-5xl filter drop-shadow">
            {player.nationalityFlag || "⚽"}
          </span>
          <div className="absolute -bottom-2 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wider">
            {player.position}
          </div>
        </div>

        {/* Player Names */}
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {player.knownName}
        </h2>
        {player.name !== player.knownName && (
          <p className="text-xs text-slate-400 mt-0.5 font-medium">{player.name}</p>
        )}
      </div>

      {/* Attributes Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-800/80">
        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-left">
          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            🏟️ CLUBE
          </span>
          <span className="block text-xs sm:text-sm font-bold text-slate-100 truncate mt-0.5">
            {player.club}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-left">
          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            🏆 LIGA
          </span>
          <span className="block text-xs sm:text-sm font-bold text-slate-100 truncate mt-0.5">
            {player.league}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-left">
          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            ⚽ POSIÇÃO
          </span>
          <span className="block text-xs sm:text-sm font-bold text-slate-100 truncate mt-0.5">
            {player.position}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-left">
          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            🎂 IDADE
          </span>
          <span className="block text-xs sm:text-sm font-bold text-slate-100 truncate mt-0.5">
            {player.age} anos
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-left">
          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            👕 CAMISA
          </span>
          <span className="block text-xs sm:text-sm font-bold text-slate-100 truncate mt-0.5">
            Nº {player.shirtNumber}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-left">
          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            ⭐ OVERALL
          </span>
          <span className="block text-xs sm:text-sm font-bold text-emerald-400 truncate mt-0.5">
            Rating {player.overall}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
