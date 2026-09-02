import React, { useState, useRef, useEffect } from "react";
import { Player } from "../types/player";
import { getAutocompleteSuggestions } from "../lib/gameLogic";
import {
  Search,
  Send,
  Lightbulb,
  AlertCircle,
  AlertTriangle,
  XCircle,
  FastForward,
  Flag,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { playClickSound, playHintSound, playSkipSound } from "../lib/audio";

interface GuessInputProps {
  onGuess: (guessText: string) => void;
  onRequestHint: () => void;
  canRequestHint: boolean;
  onSkipPlayer: () => void;
  skipsRemaining: number;
  onGiveUpRound: () => void;
  disabled?: boolean;
  message?: {
    type: "info" | "warning" | "error";
    text: string;
  } | null;
  soundEnabled?: boolean;
}

export const GuessInput: React.FC<GuessInputProps> = ({
  onGuess,
  onRequestHint,
  canRequestHint,
  onSkipPlayer,
  skipsRemaining,
  onGiveUpRound,
  disabled = false,
  message = null,
  soundEnabled = true,
}) => {
  const [inputText, setInputText] = useState("");
  const [suggestions, setSuggestions] = useState<Player[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [showConfirmGiveUp, setShowConfirmGiveUp] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const justSelectedRef = useRef(false);

  // Update autocomplete when typing
  useEffect(() => {
    if (justSelectedRef.current) {
      justSelectedRef.current = false;
      setShowDropdown(false);
      setSuggestions([]);
      return;
    }

    if (inputText.trim().length >= 1) {
      const results = getAutocompleteSuggestions(inputText.trim(), 8);
      setSuggestions(results);
      setShowDropdown(results.length > 0);
      setHighlightedIndex(-1);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
      setHighlightedIndex(-1);
    }
  }, [inputText]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const handleSelectSuggestion = (player: Player) => {
    justSelectedRef.current = true;
    setInputText(player.knownName);
    setShowDropdown(false);
    setSuggestions([]);
    setHighlightedIndex(-1);
    playClickSound(soundEnabled);

    // Unfocus input on mobile to hide soft keyboard so the user can freely see and click ADIVINHAR
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (disabled) return;

    if (showDropdown && highlightedIndex >= 0 && suggestions[highlightedIndex]) {
      const selected = suggestions[highlightedIndex];
      onGuess(selected.knownName);
      setInputText("");
      setShowDropdown(false);
      setSuggestions([]);
      setHighlightedIndex(-1);
      return;
    }

    onGuess(inputText.trim());
    setInputText("");
    setShowDropdown(false);
    setSuggestions([]);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showDropdown && suggestions.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
      } else if (e.key === "Enter" && highlightedIndex >= 0) {
        e.preventDefault();
        handleSelectSuggestion(suggestions[highlightedIndex]);
      } else if (e.key === "Escape") {
        setShowDropdown(false);
      }
    }
  };

  return (
    <div
      id="guess-input-container"
      className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-md relative"
    >
      <div className="mb-3">
        <h2 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-2">
          <span>Quem é o jogador?</span>
        </h2>
        <p className="text-xs text-slate-400">
          Digite o nome ou apelido do jogador e envie seu palpite.
        </p>
      </div>

      {/* Message Banner (Errors, Warnings, Duplicate Guesses) */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            id="guess-feedback-message"
            className={`mb-3 p-3 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm font-semibold transition-all ${
              message.type === "error"
                ? "bg-red-950/50 border-red-500/40 text-red-300"
                : message.type === "warning"
                ? "bg-yellow-950/50 border-yellow-500/40 text-yellow-300"
                : "bg-slate-800 border-slate-700 text-slate-300"
            }`}
          >
            {message.type === "error" && (
              <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            )}
            {message.type === "warning" && (
              <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
            )}
            {message.type === "info" && (
              <AlertCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
            )}
            <span>{message.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit}>
        {/* Input Wrapper with relative positioning for immediate dropdown attachment */}
        <div className="relative w-full">
          <div className="relative flex items-center">
            <div className="absolute left-3.5 text-slate-500 pointer-events-none">
              <Search className="w-5 h-5" />
            </div>

            <input
              id="player-guess-input"
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => {
                justSelectedRef.current = false;
                setInputText(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                if (!justSelectedRef.current && inputText.trim().length >= 1 && suggestions.length > 0) {
                  setShowDropdown(true);
                }
              }}
              placeholder="Digite o nome do jogador..."
              disabled={disabled}
              autoComplete="off"
              spellCheck="false"
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-base font-medium focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-50 transition-all shadow-inner"
            />
          </div>

          {/* Autocomplete Dropdown immediately under the input box */}
          {showDropdown && suggestions.length > 0 && (
            <div
              id="autocomplete-dropdown"
              ref={dropdownRef}
              className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-slate-900 border border-slate-700/90 rounded-xl shadow-2xl overflow-hidden divide-y divide-slate-800 max-h-[250px] overflow-y-auto"
            >
              {suggestions.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelectSuggestion(p);
                  }}
                  onClick={() => handleSelectSuggestion(p)}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  className={`w-full px-3.5 py-2.5 sm:py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer min-h-[46px] ${
                    highlightedIndex === idx
                      ? "bg-emerald-950/80 text-white"
                      : "text-slate-200 hover:bg-slate-800 active:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span className="text-base sm:text-lg flex-shrink-0">
                      {p.nationalityFlag || "⚽"}
                    </span>
                    <span className="font-bold text-sm sm:text-base text-white truncate">
                      {p.knownName}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-slate-400 flex-shrink-0 truncate max-w-[130px] sm:max-w-[200px] text-right">
                    {p.club}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Primary Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mt-3 sm:mt-4">
          <button
            id="submit-guess-btn"
            type="submit"
            disabled={disabled}
            className="w-full py-3 sm:py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-sm uppercase tracking-wider transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 min-h-[44px]"
          >
            <Send className="w-4 h-4" />
            <span>ADIVINHAR</span>
          </button>

          <button
            id="input-request-hint-btn"
            type="button"
            onClick={() => {
              if (canRequestHint && !disabled) {
                playHintSound(soundEnabled);
                onRequestHint();
              }
            }}
            disabled={disabled || !canRequestHint}
            className="w-full py-3 sm:py-3.5 px-6 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-750 active:bg-slate-700 text-slate-200 hover:text-white font-bold text-sm uppercase tracking-wider transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Lightbulb className="w-4 h-4 text-yellow-400" />
            <span>PEDIR DICA</span>
          </button>
        </div>

        {/* Secondary Utility Controls: Skip & Surrender */}
        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-slate-800/80">
          {/* Skip Player Button */}
          <button
            id="skip-player-btn"
            type="button"
            onClick={() => {
              if (skipsRemaining > 0 && !disabled) {
                playSkipSound(soundEnabled);
                onSkipPlayer();
              }
            }}
            disabled={disabled || skipsRemaining <= 0}
            className={`w-full py-2.5 px-3 sm:px-4 rounded-xl border text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px] ${
              skipsRemaining > 0
                ? "border-sky-500/40 bg-sky-950/40 hover:bg-sky-900/50 text-sky-300 hover:text-white"
                : "border-slate-800 bg-slate-950/60 text-slate-500 cursor-not-allowed opacity-60"
            }`}
          >
            <FastForward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="truncate">
              Pular ({skipsRemaining}/3)
            </span>
          </button>

          {/* Give up round button */}
          <button
            id="give-up-round-btn"
            type="button"
            onClick={() => {
              if (!disabled) {
                playClickSound(soundEnabled);
                setShowConfirmGiveUp(true);
              }
            }}
            disabled={disabled}
            className="w-full py-2.5 px-3 sm:px-4 rounded-xl border border-rose-500/30 bg-rose-950/30 hover:bg-rose-900/40 text-rose-300 hover:text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px]"
          >
            <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="truncate">Desistir</span>
          </button>
        </div>
      </form>

      {/* Give up Confirmation Dialog */}
      <AnimatePresence>
        {showConfirmGiveUp && (
          <div
            id="give-up-confirm-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-3 text-amber-400">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <Flag className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-white">
                  Desistir desta rodada?
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Ao desistir, o jogador secreto será revelado, nenhum ponto será somado nesta rodada e sua sequência será zerada.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  id="confirm-give-up-btn"
                  type="button"
                  onClick={() => {
                    setShowConfirmGiveUp(false);
                    onGiveUpRound();
                  }}
                  className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Sim, Desistir
                </button>
                <button
                  id="cancel-give-up-btn"
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setShowConfirmGiveUp(false);
                  }}
                  className="py-2.5 px-3 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
