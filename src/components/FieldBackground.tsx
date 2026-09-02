import React from "react";

export const FieldBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-slate-950">
      {/* Stadium floodlights glow */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-600/5 rounded-full blur-3xl" />

      {/* Subtle Pitch Grass Grid / Stripes */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.05)_50%,transparent_100%)] bg-[length:100%_80px]" />

      {/* Pitch Lines (Tactical Board aesthetic) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 stroke-emerald-400/40 fill-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Center circle */}
        <circle cx="50%" cy="50%" r="140" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="50%" cy="50%" r="4" fill="currentColor" />
        {/* Halfway line */}
        <line x1="0%" y1="50%" x2="100%" y2="50%" strokeWidth="1.5" />
        {/* Penalty box outlines (top & bottom) */}
        <rect x="calc(50% - 150px)" y="-20" width="300" height="120" strokeWidth="1.5" rx="4" />
        <rect x="calc(50% - 150px)" y="calc(100% - 100px)" width="300" height="120" strokeWidth="1.5" rx="4" />
      </svg>

      {/* Vignette border */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-950/60 to-slate-950 pointer-events-none" />
    </div>
  );
};
