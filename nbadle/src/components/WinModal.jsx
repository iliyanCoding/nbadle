import React, { useState } from 'react';
import { CORRECT, CLOSE } from '../utils/compareAttributes';

function WinModal({ guesses, targetPlayer, onClose }) {
  const [copied, setCopied] = useState(false);

  const generateShareText = () => {
    const date = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const emojiGrid = guesses.map(guess => {
      const { comparison } = guess;
      const attributes = [
        comparison.team,
        comparison.conference,
        comparison.division,
        comparison.position,
        comparison.height,
        comparison.draftYear,
        comparison.jerseyNumber,
      ];

      return attributes
        .map(attr => {
          if (attr.result === CORRECT) return '\uD83D\uDFE9';
          if (attr.result === CLOSE) return '\uD83D\uDFE8';
          return '\u2B1B';
        })
        .join('');
    }).join('\n');

    return `NBAdle ${date}\n${guesses.length} ${guesses.length === 1 ? 'guess' : 'guesses'}\n\n${emojiGrid}`;
  };

  const handleShare = async () => {
    const shareText = generateShareText();

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>You got it!</h2>
        <p className="winner-name">{targetPlayer.name}</p>
        <p className="guess-count">
          {guesses.length} {guesses.length === 1 ? 'guess' : 'guesses'}
        </p>
        <button className="share-button" onClick={handleShare}>
          {copied ? 'Copied!' : 'Share Results'}
        </button>
        <p className="come-back">Come back tomorrow for a new player!</p>
      </div>
    </div>
  );
}

export default WinModal;
