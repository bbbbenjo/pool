/* Football Pool Simulator — NFL game state.
   This is the frequently updated file: matchups, probabilities, finals, and winners. */

const GAMES_DATA = {
  "games": [
    {
      "id": "GB-LAR",
      "away": "GB",
      "home": "LAR",
      "time": "WED 8:00 PM",
      "kickoff": "2026-11-26T01:00:00Z",
      "pAway": 0.436508,
      "favorite": "LAR",
      "final": true,
      "winner": "LAR",
      "awayScore": 13,
      "homeScore": 26,
      "apiStatus": "final"
    },
    {
      "id": "CHI-DET",
      "away": "CHI",
      "home": "DET",
      "time": "THU 1:00 PM",
      "kickoff": "2026-11-26T18:00:00Z",
      "pAway": 0.532788,
      "favorite": "CHI",
      "final": true,
      "winner": "CHI",
      "awayScore": 39,
      "homeScore": 35,
      "apiStatus": "final"
    },
    {
      "id": "PHI-DAL",
      "away": "PHI",
      "home": "DAL",
      "time": "THU 4:30 PM",
      "kickoff": "2026-11-26T21:30:00Z",
      "pAway": 0.204455,
      "favorite": "DAL",
      "final": true,
      "winner": "PHI",
      "awayScore": 39,
      "homeScore": 38,
      "apiStatus": "final"
    },
    {
      "id": "KC-BUF",
      "away": "KC",
      "home": "BUF",
      "time": "THU 8:20 PM",
      "kickoff": "2026-11-27T01:20:00Z",
      "pAway": 0.40663,
      "favorite": "BUF",
      "final": true,
      "winner": "BUF",
      "awayScore": 10,
      "homeScore": 13,
      "apiStatus": "final"
    },
    {
      "id": "DEN-PIT",
      "away": "DEN",
      "home": "PIT",
      "time": "FRI 3:00 PM",
      "kickoff": "2026-11-27T20:00:00Z",
      "pAway": 0.685393,
      "favorite": "DEN",
      "final": true,
      "winner": "PIT",
      "awayScore": 5,
      "homeScore": 27,
      "apiStatus": "final"
    },
    {
      "id": "NO-CIN",
      "away": "NO",
      "home": "CIN",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-11-29T18:00Z",
      "pAway": 0.177947,
      "favorite": "CIN",
      "final": true,
      "winner": "CIN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-29T22:08:45.522358Z",
      "awayScore": 9,
      "homeScore": 19
    },
    {
      "id": "NYG-IND",
      "away": "NYG",
      "home": "IND",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-11-29T18:00Z",
      "pAway": 0.685393,
      "favorite": "NYG",
      "final": true,
      "winner": "NYG",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-29T22:08:45.522358Z",
      "awayScore": 34,
      "homeScore": 30
    },
    {
      "id": "NYJ-MIA",
      "away": "NYJ",
      "home": "MIA",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-11-29T18:00Z",
      "pAway": 0.700162,
      "favorite": "NYJ",
      "final": true,
      "winner": "NYJ",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-29T22:08:45.522358Z",
      "awayScore": 23,
      "homeScore": 12
    },
    {
      "id": "ATL-MIN",
      "away": "ATL",
      "home": "MIN",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-11-29T18:00Z",
      "pAway": 0.263077,
      "favorite": "MIN",
      "final": true,
      "winner": "MIN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-29T22:08:45.522358Z",
      "awayScore": 14,
      "homeScore": 28
    },
    {
      "id": "TEN-JAX",
      "away": "TEN",
      "home": "JAX",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-11-29T18:00Z",
      "pAway": 0.120008,
      "favorite": "JAX",
      "final": true,
      "winner": "JAX",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-29T22:08:45.522358Z",
      "awayScore": 20,
      "homeScore": 37
    },
    {
      "id": "BAL-HOU",
      "away": "BAL",
      "home": "HOU",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-11-29T18:00Z",
      "pAway": 0.278746,
      "favorite": "HOU",
      "final": true,
      "winner": "HOU",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-29T22:08:45.522358Z",
      "awayScore": 23,
      "homeScore": 26
    },
    {
      "id": "NE-LAC",
      "away": "NE",
      "home": "LAC",
      "time": "SUN 4:05 PM",
      "kickoff": "2026-11-29T21:05Z",
      "pAway": 0.614035,
      "favorite": "NE",
      "final": true,
      "winner": "NE",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-30T00:24:12.044987Z",
      "awayScore": 35,
      "homeScore": 10
    },
    {
      "id": "WAS-ARI",
      "away": "WAS",
      "home": "ARI",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-11-29T21:25Z",
      "pAway": 0.732678,
      "favorite": "WAS",
      "final": true,
      "winner": "WAS",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-30T00:24:12.044987Z",
      "awayScore": 27,
      "homeScore": 17
    },
    {
      "id": "SEA-SF",
      "away": "SEA",
      "home": "SF",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-11-29T21:25Z",
      "pAway": 0.521739,
      "favorite": "SEA",
      "final": true,
      "winner": "SF",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-30T00:36:58.008240Z",
      "awayScore": 17,
      "homeScore": 20
    },
    {
      "id": "LV-CLE",
      "away": "LV",
      "home": "CLE",
      "time": "SUN 8:20 PM",
      "kickoff": "2026-11-30T01:20Z",
      "pAway": 0.309908,
      "favorite": "CLE",
      "final": true,
      "winner": "LV",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-11-30T11:31:35.648761Z",
      "awayScore": 16,
      "homeScore": 13
    },
    {
      "id": "CAR-TB",
      "away": "CAR",
      "home": "TB",
      "time": "MON 8:15 PM",
      "kickoff": "2026-12-01T01:15Z",
      "pAway": 0.390291,
      "favorite": "TB",
      "final": true,
      "winner": "CAR",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-01T04:54:38.736499Z",
      "awayScore": 38,
      "homeScore": 20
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
    "url": "https://www.fanduel.com/research/nfl-games-week-12-odds-predictions-picks-tv-info-2026",
    "alternateUrl": "https://gridironandwine.com/nfl/games/odds",
    "scheduleUrl": "https://www.nfl.com/schedules/2026/by-week/week-12",
    "retrievedAt": "2026-11-29T13:12:01.678Z",
    "method": "Two-sided moneylines normalized to remove bookmaker margin. FanDuel Research matchup previews, with Gridiron & Wine’s November 29 snapshot for NE-LAC and SEA-SF.",
    "moneylines": [
      {
        "id": "GB-LAR",
        "awayML": 120,
        "homeML": -142
      },
      {
        "id": "CHI-DET",
        "awayML": -124,
        "homeML": 106
      },
      {
        "id": "PHI-DAL",
        "awayML": 370,
        "homeML": -481
      },
      {
        "id": "KC-BUF",
        "awayML": 136,
        "homeML": -162
      },
      {
        "id": "DEN-PIT",
        "awayML": -250,
        "homeML": 205
      },
      {
        "id": "NO-CIN",
        "awayML": 440,
        "homeML": -592
      },
      {
        "id": "NYG-IND",
        "awayML": -250,
        "homeML": 205
      },
      {
        "id": "NYJ-MIA",
        "awayML": -270,
        "homeML": 220
      },
      {
        "id": "ATL-MIN",
        "awayML": 265,
        "homeML": -330
      },
      {
        "id": "TEN-JAX",
        "awayML": 700,
        "homeML": -1099
      },
      {
        "id": "BAL-HOU",
        "awayML": 245,
        "homeML": -300
      },
      {
        "id": "NE-LAC",
        "awayML": -175,
        "homeML": 150
      },
      {
        "id": "WAS-ARI",
        "awayML": -319,
        "homeML": 260
      },
      {
        "id": "SEA-SF",
        "awayML": -120,
        "homeML": -100
      },
      {
        "id": "LV-CLE",
        "awayML": 210,
        "homeML": -255
      },
      {
        "id": "CAR-TB",
        "awayML": 146,
        "homeML": -174
      }
    ]
  }
};
