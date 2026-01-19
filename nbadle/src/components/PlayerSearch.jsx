import React, { useState, useRef, useEffect } from 'react';

function PlayerSearch({ players, onSelect, guessedPlayerIds, disabled }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Filter players based on query
  const filteredPlayers = query.length >= 2
    ? players
        .filter(player =>
          player.name.toLowerCase().includes(query.toLowerCase()) &&
          !guessedPlayerIds.includes(player.id)
        )
        .slice(0, 8)
    : [];

  // Update highlight index when filtered list changes
  useEffect(() => {
    setHighlightIndex(0);
  }, [query]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (listRef.current && isOpen) {
      const highlighted = listRef.current.children[highlightIndex];
      if (highlighted) {
        highlighted.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightIndex, isOpen]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setIsOpen(true);
  };

  const handleSelectPlayer = (player) => {
    onSelect(player);
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (!isOpen || filteredPlayers.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightIndex(prev =>
          prev < filteredPlayers.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightIndex(prev => (prev > 0 ? prev - 1 : prev));
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredPlayers[highlightIndex]) {
          handleSelectPlayer(filteredPlayers[highlightIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        break;
      default:
        break;
    }
  };

  const handleBlur = () => {
    // Delay closing to allow click on dropdown item
    setTimeout(() => setIsOpen(false), 150);
  };

  return (
    <div className="player-search">
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => query.length >= 2 && setIsOpen(true)}
        onBlur={handleBlur}
        placeholder="Search for a player..."
        disabled={disabled}
        className="search-input"
        autoComplete="off"
      />
      {isOpen && filteredPlayers.length > 0 && (
        <ul ref={listRef} className="search-dropdown">
          {filteredPlayers.map((player, index) => (
            <li
              key={player.id}
              className={`dropdown-item ${index === highlightIndex ? 'highlighted' : ''}`}
              onMouseDown={() => handleSelectPlayer(player)}
              onMouseEnter={() => setHighlightIndex(index)}
            >
              <span className="player-name">{player.name}</span>
              <span className="player-team">{player.team}</span>
            </li>
          ))}
        </ul>
      )}
      {isOpen && query.length >= 2 && filteredPlayers.length === 0 && (
        <div className="search-dropdown no-results">
          No players found
        </div>
      )}
    </div>
  );
}

export default PlayerSearch;
