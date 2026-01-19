import React from 'react';
import AttributeCell from './AttributeCell';

function GuessRow({ guess, animationDelay = 0 }) {
  const { playerName, comparison } = guess;

  return (
    <div className="guess-row" style={{ animationDelay: `${animationDelay}ms` }}>
      <AttributeCell value={playerName} isName={true} />
      <AttributeCell
        value={comparison.team.value}
        result={comparison.team.result}
      />
      <AttributeCell
        value={comparison.conference.value}
        result={comparison.conference.result}
      />
      <AttributeCell
        value={comparison.division.value}
        result={comparison.division.result}
      />
      <AttributeCell
        value={comparison.position.value}
        result={comparison.position.result}
      />
      <AttributeCell
        value={comparison.height.value}
        result={comparison.height.result}
        direction={comparison.height.direction}
      />
      <AttributeCell
        value={comparison.draftYear.value}
        result={comparison.draftYear.result}
        direction={comparison.draftYear.direction}
      />
      <AttributeCell
        value={comparison.jerseyNumber.value}
        result={comparison.jerseyNumber.result}
        direction={comparison.jerseyNumber.direction}
      />
    </div>
  );
}

export default GuessRow;
