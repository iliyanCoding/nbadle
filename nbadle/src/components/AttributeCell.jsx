import React from 'react';
import { CORRECT, CLOSE } from '../utils/compareAttributes';

function AttributeCell({ value, result, direction, isName = false }) {
  const getClassName = () => {
    const base = 'attribute-cell';
    if (isName) return `${base} name-cell`;
    if (result === CORRECT) return `${base} correct`;
    if (result === CLOSE) return `${base} close`;
    return `${base} wrong`;
  };

  const getArrow = () => {
    if (!direction) return null;
    return direction === 'up' ? '\u2191' : '\u2193';
  };

  return (
    <div className={getClassName()}>
      <span className="cell-value">{value}</span>
      {direction && <span className="cell-arrow">{getArrow()}</span>}
    </div>
  );
}

export default AttributeCell;
