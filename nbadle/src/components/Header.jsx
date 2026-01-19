import React, { useState } from 'react';

function Header() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <header className="app-header">
      <h1 className="app-title">NBAdle</h1>
      <button className="help-button" onClick={() => setShowHelp(true)}>?</button>

      {showHelp && (
        <div className="modal-overlay" onClick={() => setShowHelp(false)}>
          <div className="modal-content help-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowHelp(false)}>&times;</button>
            <h2>How to Play</h2>
            <p>Guess the mystery NBA player!</p>

            <h3>Color Guide</h3>
            <ul className="help-list">
              <li><span className="color-box correct"></span> <strong>Green</strong> - Correct!</li>
              <li><span className="color-box close"></span> <strong>Yellow</strong> - Close</li>
              <li><span className="color-box wrong"></span> <strong>Red</strong> - Wrong</li>
            </ul>

            <h3>Yellow Means...</h3>
            <ul className="help-list">
              <li><strong>Team:</strong> Same conference</li>
              <li><strong>Division:</strong> Same conference</li>
              <li><strong>Position:</strong> Shares a position letter (G, F, C)</li>
              <li><strong>Height:</strong> Within 2 inches</li>
              <li><strong>Draft Year:</strong> Within 2 years</li>
              <li><strong>Jersey #:</strong> Within 5</li>
            </ul>

            <h3>Arrows</h3>
            <p>Arrows indicate if the target value is higher or lower.</p>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
