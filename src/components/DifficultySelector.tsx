import React from "react";
import { Difficulty } from "../types/player";
import { ShieldCheck, Flame, Zap } from "lucide-react";
import { playClickSound } from "../lib/audio";

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty;
  onSelect: (diff: Difficulty) => void;
  soundEnabled?: boolean;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  selectedDifficulty,
  onSelect,
  soundEnabled = true,
}) => {
  const options: {
    id: Difficulty;
    title: string;
    badge: string;
    description: string;
    details: string;
    icon: React.ReactNode;
    colorClasses: string;
    selectedClasses: string;
  }[] = [
    {
      id: "easy",
      title: "FÁCIL",
      badge: "🟢 Fácil",
      description: "Para qualquer pessoa que gosta de futebol.",
      details: "2 dicas iniciais • Estrelas mundiais • 1ª: 1000 pts | 2ª: 800 pts | 3ª: 500 pts",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      colorClasses: "border-emerald-500/30 text-emerald-400 hover:border-emerald-500/60",
      selectedClasses:
        "border-emerald-500 bg-emerald-950/40 text-emerald-300 ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/10",
    },
    {
      id: "normal",
      title: "NORMAL",
      badge: "🟡 Normal",
      description: "Para quem acompanha futebol regularmente.",
      details: "1 dica inicial • Craques & Brasileirão • 1ª: 1000 pts | 2ª: 800 pts | 3ª: 500 pts",
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      colorClasses: "border-yellow-500/30 text-yellow-400 hover:border-yellow-500/60",
      selectedClasses:
        "border-yellow-500 bg-yellow-950/40 text-yellow-300 ring-2 ring-yellow-500/40 shadow-lg shadow-yellow-500/10",
    },
    {
      id: "hard",
      title: "DIFÍCIL",
      badge: "🔴 Difícil",
      description: "Para quem realmente conhece futebol.",
      details: "1 dica inicial • Base estendida • 1ª: 1000 pts | 2ª: 800 pts | 3ª: 500 pts",
      icon: <Flame className="w-5 h-5 text-red-400" />,
      colorClasses: "border-red-500/30 text-red-400 hover:border-red-500/60",
      selectedClasses:
        "border-red-500 bg-red-950/40 text-red-300 ring-2 ring-red-500/40 shadow-lg shadow-red-500/10",
    },
  ];

  return (
    <div className="w-full space-y-3">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
        Selecione a Dificuldade
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {options.map((opt) => {
          const isSelected = selectedDifficulty === opt.id;
          return (
            <button
              key={opt.id}
              id={`difficulty-btn-${opt.id}`}
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onSelect(opt.id);
              }}
              className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? opt.selectedClasses
                  : "bg-slate-900/60 border-slate-800/80 hover:bg-slate-850 " +
                    opt.colorClasses
              }`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className="font-black text-sm tracking-wide flex items-center gap-2">
                  {opt.icon}
                  {opt.title}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 font-mono">
                  {opt.id === "easy" ? "2 Dicas" : "1 Dica"}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium leading-relaxed mb-2">
                {opt.description}
              </p>
              <p className="text-[11px] text-slate-500 leading-tight">
                {opt.details}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
