import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { playClickSound } from "../lib/audio";

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
  className?: string;
}

export const SoundToggle: React.FC<SoundToggleProps> = ({
  enabled,
  onToggle,
  className = "",
}) => {
  const handleClick = () => {
    playClickSound(!enabled);
    onToggle();
  };

  return (
    <button
      id="sound-toggle-btn"
      type="button"
      onClick={handleClick}
      title={enabled ? "Desativar sons" : "Ativar sons"}
      aria-label={enabled ? "Desativar sons" : "Ativar sons"}
      className={`relative p-2.5 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer shadow-sm flex items-center justify-center ${className}`}
    >
      {enabled ? (
        <Volume2 className="w-5 h-5 text-emerald-400" />
      ) : (
        <VolumeX className="w-5 h-5 text-slate-500" />
      )}
    </button>
  );
};
