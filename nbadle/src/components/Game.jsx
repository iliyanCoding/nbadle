import React, { useState, useEffect } from 'react';
import Header from './Header';
import PlayerSearch from './PlayerSearch';
import GuessGrid from './GuessGrid';
import WinModal from './WinModal';
import { useGameState } from '../hooks/useGameState';

function Game() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showWinModal, setShowWinModal] = useState(false);

  const {
    guesses,
    won,
    targetPlayer,
    makeGuess,
    guessedPlayerIds,
    guessCount,
  } = useGameState(players);

  // Load players data
  useEffect(() => {
    fetch('/players.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load players');
        return res.json();
      })
      .then(data => {
        setPlayers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Show win modal when game is won
  useEffect(() => {
    if (won && !showWinModal) {
      // Small delay for the last guess animation
      const timer = setTimeout(() => setShowWinModal(true), 500);
      return () => clearTimeout(timer);
    }
  }, [won, showWinModal]);

  const handlePlayerSelect = (player) => {
    makeGuess(player);
  };

  if (loading) {
    return (
      <div className="game-container">
        <Header />
        <div className="loading">Loading players...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="game-container">
        <Header />
        <div className="error">
          <p>Error: {error}</p>
          <p>Make sure to run the backend script to populate players.json</p>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <Header />

      <main className="game-main">
        <PlayerSearch
          players={players}
          onSelect={handlePlayerSelect}
          guessedPlayerIds={guessedPlayerIds}
          disabled={won}
        />

        {guesses.length > 0 && <GuessGrid guesses={guesses} />}

        {guesses.length === 0 && (
          <div className="instructions">
            <p>Search for an NBA player to start guessing!</p>
          </div>
        )}

        {won && (
          <div className="win-message">
            Correct! You got it in {guessCount} {guessCount === 1 ? 'guess' : 'guesses'}!
          </div>
        )}
      </main>

      {showWinModal && targetPlayer && (
        <WinModal
          guesses={guesses}
          targetPlayer={targetPlayer}
          onClose={() => setShowWinModal(false)}
        />
      )}
    </div>
  );
}

export default Game;
