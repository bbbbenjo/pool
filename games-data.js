/* Football Pool Simulator — NFL game state.
   This is the frequently updated file: matchups, probabilities, finals, and winners. */

const GAMES_DATA = {
  "games": [
    {
      "id": "MIN-NE",
      "away": "MIN",
      "home": "NE",
      "time": "THU 8:15 PM",
      "kickoff": "2026-12-11T01:15Z",
      "favorite": "MIN",
      "pAway": 0.6791,
      "final": true,
      "winner": "MIN",
      "awayScore": 10,
      "homeScore": 9,
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-11T10:04:34.874876Z"
    },
    {
      "id": "KC-CIN",
      "away": "KC",
      "home": "CIN",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "KC",
      "pAway": 0.519824,
      "final": true,
      "winner": "CIN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 20,
      "homeScore": 30
    },
    {
      "id": "ATL-CLE",
      "away": "ATL",
      "home": "CLE",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "CLE",
      "pAway": 0.363096,
      "final": true,
      "winner": "CLE",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 13,
      "homeScore": 27
    },
    {
      "id": "TEN-DET",
      "away": "TEN",
      "home": "DET",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "DET",
      "pAway": 0.178019,
      "final": true,
      "winner": "DET",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 24,
      "homeScore": 31
    },
    {
      "id": "CHI-MIA",
      "away": "CHI",
      "home": "MIA",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "CHI",
      "pAway": 0.931264,
      "final": true,
      "winner": "CHI",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 29,
      "homeScore": 23
    },
    {
      "id": "DEN-NYJ",
      "away": "DEN",
      "home": "NYJ",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "DEN",
      "pAway": 0.618321,
      "final": true,
      "winner": "DEN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 24,
      "homeScore": 22
    },
    {
      "id": "IND-PHI",
      "away": "IND",
      "home": "PHI",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "PHI",
      "pAway": 0.377981,
      "final": true,
      "winner": "IND",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 27,
      "homeScore": 0
    },
    {
      "id": "HOU-WAS",
      "away": "HOU",
      "home": "WAS",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "HOU",
      "pAway": 0.596528,
      "final": true,
      "winner": "WAS",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 19,
      "homeScore": 22
    },
    {
      "id": "NO-CAR",
      "away": "NO",
      "home": "CAR",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "CAR",
      "pAway": 0.299838,
      "final": true,
      "winner": "CAR",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 35,
      "homeScore": 52
    },
    {
      "id": "TB-BAL",
      "away": "TB",
      "home": "BAL",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-13T18:00Z",
      "favorite": "BAL",
      "pAway": 0.453267,
      "final": true,
      "winner": "TB",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-13T21:25:05.739049Z",
      "awayScore": 33,
      "homeScore": 32
    },
    {
      "id": "LAC-LV",
      "away": "LAC",
      "home": "LV",
      "time": "SUN 4:05 PM",
      "kickoff": "2026-12-13T21:05Z",
      "favorite": "LV",
      "pAway": 0.358852,
      "final": true,
      "winner": "LAC",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-14T00:34:16.837402Z",
      "awayScore": 41,
      "homeScore": 18
    },
    {
      "id": "LAR-SF",
      "away": "LAR",
      "home": "SF",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-12-13T21:25Z",
      "favorite": "SF",
      "pAway": 0.348471,
      "final": true,
      "winner": "SF",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-14T00:34:16.837402Z",
      "awayScore": 12,
      "homeScore": 27
    },
    {
      "id": "NYG-SEA",
      "away": "NYG",
      "home": "SEA",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-12-13T21:25Z",
      "favorite": "SEA",
      "pAway": 0.267176,
      "final": true,
      "winner": "SEA",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-14T00:34:16.837402Z",
      "awayScore": 10,
      "homeScore": 38
    },
    {
      "id": "BUF-GB",
      "away": "BUF",
      "home": "GB",
      "time": "SUN 8:20 PM",
      "kickoff": "2026-12-14T01:20Z",
      "favorite": "BUF",
      "pAway": 0.570711,
      "final": true,
      "winner": "BUF",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-14T10:35:53.145681Z",
      "awayScore": 40,
      "homeScore": 37
    },
    {
      "id": "PIT-JAX",
      "away": "PIT",
      "home": "JAX",
      "time": "MON 8:15 PM",
      "kickoff": "2026-12-15T01:15Z",
      "favorite": "JAX",
      "pAway": 0.295567,
      "final": true,
      "winner": "JAX",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-15T08:00:01.756362Z",
      "awayScore": 9,
      "homeScore": 27
    }
  ],
  "colors": {
    "ARI": "#97233F",
    "ATL": "#A71930",
    "BAL": "#241773",
    "BUF": "#00338D",
    "CAR": "#0085CA",
    "CHI": "#0B162A",
    "CIN": "#FB4F14",
    "CLE": "#311D00",
    "DAL": "#003594",
    "DEN": "#FB4F14",
    "DET": "#0076B6",
    "GB": "#203731",
    "HOU": "#03202F",
    "IND": "#002C5F",
    "JAX": "#006778",
    "KC": "#E31837",
    "LV": "#000000",
    "LAC": "#007BC7",
    "LAR": "#003594",
    "MIA": "#008E97",
    "MIN": "#4F2683",
    "NE": "#002244",
    "NO": "#101820",
    "NYG": "#0B2265",
    "NYJ": "#125740",
    "PHI": "#004C54",
    "PIT": "#101820",
    "SF": "#AA0000",
    "SEA": "#002244",
    "TB": "#A71930",
    "TEN": "#0C2340",
    "WAS": "#5A1414"
  },
  "oddsSource": {
    "url": "https://www.fanduel.com/research/nfl-odds-week-14-schedule-betting-odds-for-every-game",
    "scheduleUrl": "https://www.nfl.com/schedules/2026/by-week/week-14",
    "retrievedAt": "2026-12-11T01:16:17.076Z",
    "method": "Published FanDuel Research two-sided moneylines normalized to remove bookmaker margin.",
    "moneylines": [
      {
        "id": "MIN-NE",
        "awayML": -245,
        "homeML": 198
      },
      {
        "id": "KC-CIN",
        "awayML": -118,
        "homeML": 100
      },
      {
        "id": "ATL-CLE",
        "awayML": 164,
        "homeML": -198
      },
      {
        "id": "TEN-DET",
        "awayML": 440,
        "homeML": -590
      },
      {
        "id": "CHI-MIA",
        "awayML": -3000,
        "homeML": 1300
      },
      {
        "id": "DEN-NYJ",
        "awayML": -180,
        "homeML": 152
      },
      {
        "id": "IND-PHI",
        "awayML": 154,
        "homeML": -184
      },
      {
        "id": "HOU-WAS",
        "awayML": -164,
        "homeML": 138
      },
      {
        "id": "NO-CAR",
        "awayML": 220,
        "homeML": -270
      },
      {
        "id": "TB-BAL",
        "awayML": 112,
        "homeML": -132
      },
      {
        "id": "LAC-LV",
        "awayML": 168,
        "homeML": -200
      },
      {
        "id": "LAR-SF",
        "awayML": 176,
        "homeML": -210
      },
      {
        "id": "NYG-SEA",
        "awayML": 260,
        "homeML": -320
      },
      {
        "id": "BUF-GB",
        "awayML": -146,
        "homeML": 124
      },
      {
        "id": "PIT-JAX",
        "awayML": 225,
        "homeML": -275
      }
    ]
  }
};
