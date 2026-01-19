// Date-seeded random number generator for consistent daily player selection
export function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function getDateSeed() {
  const today = new Date();
  const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  let seed = 0;
  for (let i = 0; i < dateString.length; i++) {
    seed = ((seed << 5) - seed) + dateString.charCodeAt(i);
    seed = seed & seed;
  }
  return Math.abs(seed);
}

export function getTodayKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `nbadle-${year}-${month}-${day}`;
}

export function getDailyPlayer(players) {
  if (!players || players.length === 0) return null;
  const seed = getDateSeed();
  const index = Math.floor(seededRandom(seed) * players.length);
  return players[index];
}
