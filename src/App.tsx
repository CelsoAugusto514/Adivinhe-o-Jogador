import React, { useState, useEffect } from "react";
import { Difficulty, HintType, Player } from "./types/player";
import { GameStats } from "./types/game";
import { RankingEntry } from "./types/ranking";
import {
  ALL_HINT_TYPES,
  selectInitialHints,
  getNextHint,
  generateRoundHintSequence,
} from "./lib/hints";
import { calculateRoundScore } from "./lib/scoring";
import { isCorrectGuess } from "./lib/normalizeName";
import { selectRandomPlayer } from "./lib/gameLogic";
import {
  loadGameStats,
  saveGameStats,
  loadRankings,
  saveRankingEntry,
} from "./lib/storage";
import {
  playCorrectSound,
  playWrongSound,
  playGameOverSound,
  playRecordSound,
  playSkipSound,
  playSurrenderSound,
} from "./lib/audio";

import { FieldBackground } from "./components/FieldBackground";
import { GameHeader } from "./components/GameHeader";
import { HiddenPlayerCard } from "./components/HiddenPlayerCard";
import { HintCard } from "./components/HintCard";
import { GuessInput } from "./components/GuessInput";
import { GuessHistory } from "./components/GuessHistory";
import { RoundVictory } from "./components/RoundVictory";
import { RoundSurrender } from "./components/RoundSurrender";
import { GameOver } from "./components/GameOver";
import { Ranking } from "./components/Ranking";
import { StartScreen } from "./components/StartScreen";

type ScreenState = "start" | "playing" | "round_victory" | "round_surrender" | "game_over" | "ranking";

export default function App() {
  // Global State
  const [stats, setStats] = useState<GameStats>(() => loadGameStats());
  const [rankings, setRankings] = useState<RankingEntry[]>(() => loadRankings());
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(
    stats.lastDifficulty || "easy"
  );
  const [screen, setScreen] = useState<ScreenState>("start");
  const [previousScreen, setPreviousScreen] = useState<ScreenState>("start");

  // Game Session State
  const [sessionScore, setSessionScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [correctPlayers, setCorrectPlayers] = useState<number>(0);
  const [recentPlayerIds, setRecentPlayerIds] = useState<number[]>([]);
  const [skipsRemaining, setSkipsRemaining] = useState<number>(3);

  // Current Round State
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [roundHintSequence, setRoundHintSequence] = useState<HintType[]>([]);
  const [revealedHints, setRevealedHints] = useState<HintType[]>([]);
  const [attemptsRemaining, setAttemptsRemaining] = useState<number>(3);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [message, setMessage] = useState<{
    type: "info" | "warning" | "error";
    text: string;
  } | null>(null);

  // Victory / Game Over Feedback State
  const [lastRoundScore, setLastRoundScore] = useState<number>(1000);
  const [gameOverResult, setGameOverResult] = useState<{
    rankPosition?: number;
    isTop10?: boolean;
    isTop3?: boolean;
    isNewRecord?: boolean;
  }>({});

  // Synchronize stats on mount
  useEffect(() => {
    const loaded = loadGameStats();
    setStats(loaded);
    setSelectedDifficulty(loaded.lastDifficulty || "easy");
    setRankings(loadRankings());
  }, []);

  // Ensure scroll is reset to the top on screen navigation and new rounds
  useEffect(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
      }
      if (document.body) {
        document.body.scrollTop = 0;
      }
      const rootEl = document.getElementById("app-root-container");
      if (rootEl) {
        rootEl.scrollTop = 0;
      }
    } catch {
      window.scrollTo(0, 0);
    }
  }, [screen, currentPlayer?.id]);

  const handleToggleSound = () => {
    setStats((prev) => {
      const updated = saveGameStats({ soundEnabled: !prev.soundEnabled });
      return updated;
    });
  };

  const handleDifficultyChange = (diff: Difficulty) => {
    setSelectedDifficulty(diff);
    saveGameStats({ lastDifficulty: diff });
  };

  // Starts a new round with a freshly selected secret player and intelligent hint progression
  const startNewRound = (diff: Difficulty, recents: number[]) => {
    const { player, updatedRecentIds } = selectRandomPlayer(diff, recents);
    const sequence = generateRoundHintSequence(diff);
    const initialHints = selectInitialHints(player, diff, sequence);

    setCurrentPlayer(player);
    setRecentPlayerIds(updatedRecentIds);
    setRoundHintSequence(sequence);
    setRevealedHints(initialHints);
    setAttemptsRemaining(3);
    setGuesses([]);
    setMessage(null);
  };

  // Start a fresh game session
  const handleStartGame = (playerNickname: string) => {
    const saved = saveGameStats({
      nickname: playerNickname,
      lastDifficulty: selectedDifficulty,
    });
    setStats(saved);

    setSessionScore(0);
    setStreak(0);
    setCorrectPlayers(0);
    setRecentPlayerIds([]);
    setSkipsRemaining(3);

    startNewRound(selectedDifficulty, []);
    setScreen("playing");
  };

  // Skip current player (max 3 times per game)
  const handleSkipPlayer = () => {
    if (skipsRemaining <= 0) return;

    setSkipsRemaining((prev) => Math.max(0, prev - 1));
    startNewRound(selectedDifficulty, recentPlayerIds);
  };

  // Give up on current round (reveals player, streak reset to 0)
  const handleGiveUpRound = () => {
    if (!currentPlayer) return;

    setStreak(0);
    playSurrenderSound(stats.soundEnabled);
    setScreen("round_surrender");
  };

  // End game from surrender view and record stats/rankings
  const handleEndGameFromSurrender = () => {
    playGameOverSound(stats.soundEnabled);

    const result = saveRankingEntry({
      nickname: stats.nickname || "Jogador",
      score: sessionScore,
      difficulty: selectedDifficulty,
      correctPlayers,
      streak: 0,
    });

    if (result.isNewRecord) {
      setTimeout(() => {
        playRecordSound(stats.soundEnabled);
      }, 600);
    }

    setRankings(loadRankings());
    setStats(loadGameStats());
    setGameOverResult(result);
    setScreen("game_over");
  };

  // Handle user guess
  const handleGuess = (guessText: string) => {
    if (!currentPlayer) return;

    const trimmed = guessText.trim();

    // 1. Empty guess validation
    if (!trimmed) {
      setMessage({
        type: "warning",
        text: "Digite o nome de um jogador para adivinhar.",
      });
      return;
    }

    // 2. Duplicate guess validation (case-insensitive check)
    const isDuplicate = guesses.some(
      (g) => g.toLowerCase() === trimmed.toLowerCase()
    );
    if (isDuplicate) {
      setMessage({
        type: "warning",
        text: `Você já tentou o jogador "${trimmed}". Tente outro nome!`,
      });
      return;
    }

    // 3. Check if correct
    const isCorrect = isCorrectGuess(trimmed, currentPlayer);

    if (isCorrect) {
      // Award points
      const roundPoints = calculateRoundScore(selectedDifficulty, guesses.length);
      const newTotalScore = sessionScore + roundPoints;
      const newStreak = streak + 1;
      const newCorrect = correctPlayers + 1;

      setSessionScore(newTotalScore);
      setStreak(newStreak);
      setCorrectPlayers(newCorrect);
      setLastRoundScore(roundPoints);

      // Play success audio
      playCorrectSound(stats.soundEnabled);

      setScreen("round_victory");
      return;
    }

    // 4. Incorrect guess handling
    const newGuesses = [...guesses, trimmed];
    const newAttempts = attemptsRemaining - 1;

    setGuesses(newGuesses);
    setAttemptsRemaining(newAttempts);

    if (newAttempts > 0) {
      playWrongSound(stats.soundEnabled);

      if (newAttempts === 1) {
        setMessage({
          type: "warning",
          text: `Ainda não é ${trimmed}! Você está na ÚLTIMA tentativa!`,
        });
      } else {
        setMessage({
          type: "error",
          text: `Não é ${trimmed}. Você ainda tem ${newAttempts} tentativas!`,
        });
      }
    } else {
      // 0 attempts remaining -> GAME OVER!
      playGameOverSound(stats.soundEnabled);

      // Save game results to leaderboard and stats
      const result = saveRankingEntry({
        nickname: stats.nickname || "Jogador",
        score: sessionScore,
        difficulty: selectedDifficulty,
        correctPlayers,
        streak,
      });

      if (result.isNewRecord) {
        setTimeout(() => {
          playRecordSound(stats.soundEnabled);
        }, 600);
      }

      setRankings(loadRankings());
      setStats(loadGameStats());
      setGameOverResult(result);
      setScreen("game_over");
    }
  };

  // Reveal next clue
  const handleRequestHint = () => {
    const nextHintType = getNextHint(revealedHints, roundHintSequence);
    if (nextHintType) {
      setRevealedHints((prev) => [...prev, nextHintType]);
    }
  };

  // Next player round after victory
  const handleNextRound = () => {
    startNewRound(selectedDifficulty, recentPlayerIds);
    setScreen("playing");
  };

  // Play again after game over
  const handlePlayAgain = () => {
    handleStartGame(stats.nickname);
  };

  // Open ranking view
  const handleOpenRanking = () => {
    setPreviousScreen(screen);
    setRankings(loadRankings());
    setScreen("ranking");
  };

  // Close ranking view
  const handleCloseRanking = () => {
    setScreen(previousScreen === "ranking" ? "start" : previousScreen);
  };

  // Return to home menu
  const handleGoToMenu = () => {
    setStats(loadGameStats());
    setRankings(loadRankings());
    setScreen("start");
  };

  return (
    <div
      id="app-root-container"
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-slate-950 font-sans"
    >
      {/* Stadium Soccer Field Background Graphic */}
      <FieldBackground />

      {/* Main Content View Switcher */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header during active gameplay / round victory / game over */}
        {screen !== "start" && screen !== "ranking" && (
          <GameHeader
            sessionScore={sessionScore}
            streak={streak}
            highScore={stats.highScore}
            attemptsRemaining={attemptsRemaining}
            skipsRemaining={skipsRemaining}
            difficulty={selectedDifficulty}
            soundEnabled={stats.soundEnabled}
            onToggleSound={handleToggleSound}
            onExitToMenu={handleGoToMenu}
            isGameOver={screen === "game_over"}
          />
        )}

        <main className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-6 flex flex-col justify-center">
          {/* 1. START SCREEN */}
          {screen === "start" && (
            <StartScreen
              stats={stats}
              selectedDifficulty={selectedDifficulty}
              onSelectDifficulty={handleDifficultyChange}
              onStartGame={handleStartGame}
              onOpenRanking={handleOpenRanking}
              onToggleSound={handleToggleSound}
            />
          )}

          {/* 2. PLAYING ROUND */}
          {screen === "playing" && currentPlayer && (
            <div className="w-full max-w-4xl mx-auto space-y-3.5 sm:space-y-4 animate-in fade-in duration-200">
              {/* 1º PRIMARY SPOTLIGHT: DICAS DA RODADA */}
              <HintCard
                player={currentPlayer}
                revealedHintTypes={revealedHints}
                onRequestHint={handleRequestHint}
                disabled={revealedHints.length >= ALL_HINT_TYPES.length}
                soundEnabled={stats.soundEnabled}
              />

              {/* 2º ACTION & GUESS AREA + SECONDARY SUPPORT INFO */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4 items-start">
                <div className="md:col-span-7">
                  <GuessInput
                    onGuess={handleGuess}
                    onRequestHint={handleRequestHint}
                    canRequestHint={revealedHints.length < ALL_HINT_TYPES.length}
                    onSkipPlayer={handleSkipPlayer}
                    skipsRemaining={skipsRemaining}
                    onGiveUpRound={handleGiveUpRound}
                    message={message}
                    soundEnabled={stats.soundEnabled}
                  />
                </div>

                <div className="md:col-span-5 space-y-2.5 sm:space-y-3">
                  <GuessHistory guesses={guesses} />
                  <HiddenPlayerCard
                    revealedCount={revealedHints.length}
                    totalHints={ALL_HINT_TYPES.length}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. ROUND VICTORY */}
          {screen === "round_victory" && currentPlayer && (
            <RoundVictory
              player={currentPlayer}
              roundScore={lastRoundScore}
              sessionScore={sessionScore}
              wrongGuesses={guesses.length}
              revealedHintsCount={revealedHints.length}
              streak={streak}
              onNextRound={handleNextRound}
              soundEnabled={stats.soundEnabled}
            />
          )}

          {/* 4. ROUND SURRENDER (DESISTÊNCIA) */}
          {screen === "round_surrender" && currentPlayer && (
            <RoundSurrender
              player={currentPlayer}
              sessionScore={sessionScore}
              skipsRemaining={skipsRemaining}
              onNextRound={handleNextRound}
              onEndGame={handleEndGameFromSurrender}
              soundEnabled={stats.soundEnabled}
            />
          )}

          {/* 5. GAME OVER */}
          {screen === "game_over" && currentPlayer && (
            <GameOver
              player={currentPlayer}
              sessionScore={sessionScore}
              correctPlayers={correctPlayers}
              streak={streak}
              difficulty={selectedDifficulty}
              rankPosition={gameOverResult.rankPosition}
              isTop10={gameOverResult.isTop10}
              isTop3={gameOverResult.isTop3}
              isNewRecord={gameOverResult.isNewRecord}
              onPlayAgain={handlePlayAgain}
              onOpenRanking={handleOpenRanking}
              onGoToMenu={handleGoToMenu}
              soundEnabled={stats.soundEnabled}
            />
          )}

          {/* 6. RANKING VIEW */}
          {screen === "ranking" && (
            <Ranking
              rankings={rankings}
              onClose={handleCloseRanking}
              soundEnabled={stats.soundEnabled}
            />
          )}
        </main>
      </div>

      {/* Footer info banner */}
      <footer className="relative z-10 py-3 text-center text-xs text-slate-500 border-t border-slate-900/80 bg-slate-950/80">
        <p>ADIVINHE O JOGADOR ⚽ • Edição 2026 • Mais de 200 jogadores reais de futebol</p>
      </footer>
    </div>
  );
}
