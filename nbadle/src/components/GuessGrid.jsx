import React from 'react';
import GuessRow from './GuessRow';

function GuessGrid({ guesses }) {
  const headers = ['Player', 'Team', 'Conf', 'Div', 'Pos', 'Height', 'Draft', 'Jersey'];

  return (
    <div className="guess-grid">
      <div className="grid-header">
        {headers.map((header) => (
          <div key={header} className="header-cell">
            {header}
          </div>
        ))}
      </div>
      <div className="grid-body">
        {guesses.map((guess, index) => (
          <GuessRow
            key={guess.playerId}
            guess={guess}
            animationDelay={index === guesses.length - 1 ? 0 : 0}
          />
        ))}
      </div>
    </div>
  );
}

export default GuessGrid;
