import fetch from "node-fetch";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// ========================
// CONFIG
// ========================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to your React app public folder
const REACT_PUBLIC_PATH = path.join(__dirname, "../nbadle/public");

// Get your API key from environment variable
const API_KEY = process.env.BALDONTLIE_API_KEY;

if (!API_KEY) {
  console.error(
    "ERROR: API key not set. Please set BALDONTLIE_API_KEY environment variable."
  );
  process.exit(1);
}

// Conference and division mappings
const TEAM_INFO = {
  // Eastern Conference - Atlantic
  "Boston Celtics": { conference: "East", division: "Atlantic" },
  "Brooklyn Nets": { conference: "East", division: "Atlantic" },
  "New York Knicks": { conference: "East", division: "Atlantic" },
  "Philadelphia 76ers": { conference: "East", division: "Atlantic" },
  "Toronto Raptors": { conference: "East", division: "Atlantic" },
  // Eastern Conference - Central
  "Chicago Bulls": { conference: "East", division: "Central" },
  "Cleveland Cavaliers": { conference: "East", division: "Central" },
  "Detroit Pistons": { conference: "East", division: "Central" },
  "Indiana Pacers": { conference: "East", division: "Central" },
  "Milwaukee Bucks": { conference: "East", division: "Central" },
  // Eastern Conference - Southeast
  "Atlanta Hawks": { conference: "East", division: "Southeast" },
  "Charlotte Hornets": { conference: "East", division: "Southeast" },
  "Miami Heat": { conference: "East", division: "Southeast" },
  "Orlando Magic": { conference: "East", division: "Southeast" },
  "Washington Wizards": { conference: "East", division: "Southeast" },
  // Western Conference - Northwest
  "Denver Nuggets": { conference: "West", division: "Northwest" },
  "Minnesota Timberwolves": { conference: "West", division: "Northwest" },
  "Oklahoma City Thunder": { conference: "West", division: "Northwest" },
  "Portland Trail Blazers": { conference: "West", division: "Northwest" },
  "Utah Jazz": { conference: "West", division: "Northwest" },
  // Western Conference - Pacific
  "Golden State Warriors": { conference: "West", division: "Pacific" },
  "Los Angeles Clippers": { conference: "West", division: "Pacific" },
  "Los Angeles Lakers": { conference: "West", division: "Pacific" },
  "Phoenix Suns": { conference: "West", division: "Pacific" },
  "Sacramento Kings": { conference: "West", division: "Pacific" },
  // Western Conference - Southwest
  "Dallas Mavericks": { conference: "West", division: "Southwest" },
  "Houston Rockets": { conference: "West", division: "Southwest" },
  "Memphis Grizzlies": { conference: "West", division: "Southwest" },
  "New Orleans Pelicans": { conference: "West", division: "Southwest" },
  "San Antonio Spurs": { conference: "West", division: "Southwest" },
};

// ========================
// UTILITY FUNCTIONS
// ========================

// Convert height string "6-2" to inches
function heightToInches(heightStr) {
  if (!heightStr) return null;
  const parts = heightStr.split("-");
  if (parts.length !== 2) return null;
  const feet = parseInt(parts[0], 10);
  const inches = parseInt(parts[1], 10);
  if (isNaN(feet) || isNaN(inches)) return null;
  return feet * 12 + inches;
}

// ========================
// FETCH ALL PLAYERS WITH PAGINATION
// ========================

async function fetchAllPlayers() {
  let players = [];
  let cursor = null;
  const per_page = 100; // max allowed

  console.log("Fetching players from API...");

  while (true) {
    let url = `https://api.balldontlie.io/v1/players?per_page=${per_page}`;
    if (cursor) url += `&cursor=${cursor}`;

    const res = await fetch(url, {
      headers: {
        Authorization: API_KEY,
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    players = players.concat(data.data);

    console.log(`Fetched ${players.length} players so far...`);

    // Check if there's more data
    if (data.meta && data.meta.next_cursor) {
      cursor = data.meta.next_cursor;
    } else {
      break;
    }
  }

  return players;
}

// ========================
// TRANSFORM PLAYER DATA
// ========================

function transformPlayers(rawPlayers) {
  return rawPlayers
    .filter((player) => {
      // Filter to players with valid team data (active players)
      return (
        player.team &&
        player.team.full_name &&
        TEAM_INFO[player.team.full_name]
      );
    })
    .map((player) => {
      const teamName = player.team.full_name;
      const teamInfo = TEAM_INFO[teamName];

      return {
        id: player.id,
        name: `${player.first_name} ${player.last_name}`,
        team: teamName,
        conference: teamInfo.conference,
        division: teamInfo.division,
        position: player.position || "N/A",
        heightInches: heightToInches(player.height),
        heightDisplay: player.height || "N/A",
        draftYear: player.draft_year || null,
        jerseyNumber: player.jersey_number
          ? parseInt(player.jersey_number, 10)
          : null,
      };
    })
    .filter((player) => {
      // Filter out players with missing critical data
      return (
        player.position !== "N/A" &&
        player.heightInches !== null &&
        player.draftYear !== null &&
        player.jerseyNumber !== null
      );
    });
}

// ========================
// MAIN
// ========================

async function main() {
  try {
    const rawPlayers = await fetchAllPlayers();
    console.log(`\nTotal players from API: ${rawPlayers.length}`);

    const players = transformPlayers(rawPlayers);
    console.log(`Players after filtering: ${players.length}`);

    // Write to public folder
    const outputPath = path.join(REACT_PUBLIC_PATH, "players.json");
    fs.writeFileSync(outputPath, JSON.stringify(players, null, 2));

    console.log(`\nSuccessfully wrote ${players.length} players to:`);
    console.log(outputPath);

    // Show some sample data
    console.log("\nSample players:");
    players.slice(0, 3).forEach((p) => {
      console.log(`  - ${p.name} (${p.team}) - ${p.position}, ${p.heightDisplay}`);
    });
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

main();
