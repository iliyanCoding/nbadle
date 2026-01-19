// Convert height string "6-2" to total inches
export function heightToInches(heightStr) {
  if (!heightStr || heightStr === 'N/A') return null;
  const parts = heightStr.split('-');
  if (parts.length !== 2) return null;
  const feet = parseInt(parts[0], 10);
  const inches = parseInt(parts[1], 10);
  if (isNaN(feet) || isNaN(inches)) return null;
  return feet * 12 + inches;
}

// Convert total inches to display string "6'2\""
export function inchesToDisplay(totalInches) {
  if (totalInches === null || totalInches === undefined) return 'N/A';
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

// Format height display from "6-2" to "6'2\""
export function formatHeightDisplay(heightStr) {
  if (!heightStr || heightStr === 'N/A') return 'N/A';
  return heightStr.replace('-', "'") + '"';
}
