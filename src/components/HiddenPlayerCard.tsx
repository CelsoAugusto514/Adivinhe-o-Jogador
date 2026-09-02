import React from "react";
import { HelpCircle, Shield } from "lucide-react";

interface HiddenPlayerCardProps {
  roundNumber?: number;
  revealedCount?: number;
  totalHints?: number;
}

export const HiddenPlayerCard: React.FC<HiddenPlayerCardProps> = ({
  revealedCount = 0,
  totalHints = 7,
}) => {
  return (
    <div
      id="hidden-player-card"
      className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-3 text-slate-400"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-center text-slate-400 flex-shrink-0">
          <HelpCircle className="w-4 h-4 text-emerald-400/80" />
        </div>
        <div className="flex items-center gap-1.5 min-w-0">
          <Shield className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          <span className="text-xs font-semibold text-slate-300 truncate">
            Jogador Misterioso
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 font-mono flex-shrink-0">
        <span className="text-emerald-400 font-bold">{revealedCount}</span>
        <span>/</span>
        <span>{totalHints} pistas</span>
      </div>
    </div>
  );
};


