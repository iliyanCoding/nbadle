// Comparison result constants
export const CORRECT = 'correct';
export const CLOSE = 'close';
export const WRONG = 'wrong';

// Conference mapping for teams
const TEAM_CONFERENCES = {
  // Eastern Conference
  "Boston Celtics": "East",
  "Brooklyn Nets": "East",
  "New York Knicks": "East",
  "Philadelphia 76ers": "East",
  "Toronto Raptors": "East",
  "Chicago Bulls": "East",
  "Cleveland Cavaliers": "East",
  "Detroit Pistons": "East",
  "Indiana Pacers": "East",
  "Milwaukee Bucks": "East",
  "Atlanta Hawks": "East",
  "Charlotte Hornets": "East",
  "Miami Heat": "East",
  "Orlando Magic": "East",
  "Washington Wizards": "East",
  // Western Conference
  "Denver Nuggets": "West",
  "Minnesota Timberwolves": "West",
  "Oklahoma City Thunder": "West",
  "Portland Trail Blazers": "West",
  "Utah Jazz": "West",
  "Golden State Warriors": "West",
  "Los Angeles Clippers": "West",
  "Los Angeles Lakers": "West",
  "Phoenix Suns": "West",
  "Sacramento Kings": "West",
  "Dallas Mavericks": "West",
  "Houston Rockets": "West",
  "Memphis Grizzlies": "West",
  "New Orleans Pelicans": "West",
  "San Antonio Spurs": "West",
};

// Compare team: correct if same, close if same conference
export function compareTeam(guess, target) {
  if (guess === target) return CORRECT;
  const guessConf = TEAM_CONFERENCES[guess];
  const targetConf = TEAM_CONFERENCES[target];
  if (guessConf && targetConf && guessConf === targetConf) return CLOSE;
  return WRONG;
}

// Compare conference: correct or wrong only
export function compareConference(guess, target) {
  return guess === target ? CORRECT : WRONG;
}

// Compare division: correct if same, close if same conference
export function compareDivision(guessDiv, targetDiv, guessConf, targetConf) {
  if (guessDiv === targetDiv) return CORRECT;
  if (guessConf === targetConf) return CLOSE;
  return WRONG;
}

// Compare position: correct if same, close if shares any position letter
export function comparePosition(guess, target) {
  if (guess === target) return CORRECT;

  // Check if positions share any letter (e.g., "G" in "PG" and "SG")
  const guessLetters = new Set(guess.split('').filter(c => c !== '-'));
  const targetLetters = new Set(target.split('').filter(c => c !== '-'));

  for (const letter of guessLetters) {
    if (targetLetters.has(letter)) return CLOSE;
  }

  return WRONG;
}

// Compare height: correct if same, close if within 2 inches
export function compareHeight(guessInches, targetInches) {
  if (guessInches === targetInches) return CORRECT;
  if (Math.abs(guessInches - targetInches) <= 2) return CLOSE;
  return WRONG;
}

// Compare draft year: correct if same, close if within 2 years
export function compareDraftYear(guess, target) {
  if (guess === target) return CORRECT;
  if (Math.abs(guess - target) <= 2) return CLOSE;
  return WRONG;
}

// Compare jersey number: correct if same, close if within 5
export function compareJerseyNumber(guess, target) {
  if (guess === target) return CORRECT;
  if (Math.abs(guess - target) <= 5) return CLOSE;
  return WRONG;
}

// Get direction arrow for numeric comparisons
export function getDirection(guess, target) {
  if (guess === target) return null;
  return guess < target ? 'up' : 'down';
}

// Compare all attributes and return results object
export function compareAllAttributes(guessPlayer, targetPlayer) {
  return {
    team: {
      result: compareTeam(guessPlayer.team, targetPlayer.team),
      value: guessPlayer.team,
    },
    conference: {
      result: compareConference(guessPlayer.conference, targetPlayer.conference),
      value: guessPlayer.conference,
    },
    division: {
      result: compareDivision(
        guessPlayer.division,
        targetPlayer.division,
        guessPlayer.conference,
        targetPlayer.conference
      ),
      value: guessPlayer.division,
    },
    position: {
      result: comparePosition(guessPlayer.position, targetPlayer.position),
      value: guessPlayer.position,
    },
    height: {
      result: compareHeight(guessPlayer.heightInches, targetPlayer.heightInches),
      value: guessPlayer.heightDisplay,
      direction: getDirection(guessPlayer.heightInches, targetPlayer.heightInches),
    },
    draftYear: {
      result: compareDraftYear(guessPlayer.draftYear, targetPlayer.draftYear),
      value: guessPlayer.draftYear,
      direction: getDirection(guessPlayer.draftYear, targetPlayer.draftYear),
    },
    jerseyNumber: {
      result: compareJerseyNumber(guessPlayer.jerseyNumber, targetPlayer.jerseyNumber),
      value: `#${guessPlayer.jerseyNumber}`,
      direction: getDirection(guessPlayer.jerseyNumber, targetPlayer.jerseyNumber),
    },
  };
}
