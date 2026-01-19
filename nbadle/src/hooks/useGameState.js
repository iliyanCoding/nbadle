import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { getTodayKey, getDailyPlayer } from '../utils/seedRandom';
import { compareAllAttributes } from '../utils/compareAttributes';

export function useGameState(players) {
  const todayKey = getTodayKey();

  // Load saved game state from localStorage
  const [savedState, setSavedState] = useLocalStorage(todayKey, {
    guesses: [],
    won: false,
  });

  const [guesses, setGuesses] = useState(savedState.guesses || []);
  const [won, setWon] = useState(savedState.won || false);
  const [targetPlayer, setTargetPlayer] = useState(null);

  // Set target player when players are loaded
  useEffect(() => {
    if (players && players.length > 0) {
      const daily = getDailyPlayer(players);
      setTargetPlayer(daily);
    }
  }, [players]);

  // Sync state to localStorage
  useEffect(() => {
    setSavedState({ guesses, won });
  }, [guesses, won, setSavedState]);

  // Make a guess
  const makeGuess = useCallback((guessPlayer) => {
    if (!targetPlayer || won) return null;

    // Check if already guessed
    if (guesses.some(g => g.playerId === guessPlayer.id)) {
      return null;
    }

    const comparison = compareAllAttributes(guessPlayer, targetPlayer);
    const isCorrect = guessPlayer.id === targetPlayer.id;

    const newGuess = {
      playerId: guessPlayer.id,
      playerName: guessPlayer.name,
      comparison,
      isCorrect,
    };

    setGuesses(prev => [...prev, newGuess]);

    if (isCorrect) {
      setWon(true);
    }

    return newGuess;
  }, [targetPlayer, won, guesses]);

  // Get list of guessed player IDs
  const guessedPlayerIds = guesses.map(g => g.playerId);

  return {
    guesses,
    won,
    targetPlayer,
    makeGuess,
    guessedPlayerIds,
    guessCount: guesses.length,
  };
}
