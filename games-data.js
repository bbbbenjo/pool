/* Football Pool Simulator — NFL game state.
   This is the frequently updated file: matchups, probabilities, finals, and winners. */

const GAMES_DATA = {
  "games": [
    {
      "id": "KC-LAR",
      "away": "KC",
      "home": "LAR",
      "time": "THU 8:15 PM",
      "kickoff": "2026-12-04T01:15Z",
      "favorite": "KC",
      "pAway": 0.536961,
      "final": true,
      "winner": "KC",
      "apiStatus": "final",
      "awayScore": 17,
      "homeScore": 10,
      "apiStatusCheckedAt": "2026-12-04T10:10:09.301347Z"
    },
    {
      "id": "DET-ATL",
      "away": "DET",
      "home": "ATL",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "DET",
      "pAway": 0.685393,
      "final": true,
      "winner": "DET",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 20,
      "homeScore": 12
    },
    {
      "id": "JAX-CHI",
      "away": "JAX",
      "home": "CHI",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "CHI",
      "pAway": 0.403472,
      "final": true,
      "winner": "CHI",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 9,
      "homeScore": 27
    },
    {
      "id": "CIN-CLE",
      "away": "CIN",
      "home": "CLE",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "CIN",
      "pAway": 0.765438,
      "final": true,
      "winner": "CLE",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 10,
      "homeScore": 27
    },
    {
      "id": "WAS-TEN",
      "away": "WAS",
      "home": "TEN",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "WAS",
      "pAway": 0.630102,
      "final": true,
      "winner": "TEN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 20,
      "homeScore": 27
    },
    {
      "id": "GB-NO",
      "away": "GB",
      "home": "NO",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "GB",
      "pAway": 0.717454,
      "final": true,
      "winner": "GB",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 33,
      "homeScore": 20
    },
    {
      "id": "SF-NYG",
      "away": "SF",
      "home": "NYG",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "SF",
      "pAway": 0.732824,
      "final": true,
      "winner": "SF",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 33,
      "homeScore": 23
    },
    {
      "id": "LAC-TB",
      "away": "LAC",
      "home": "TB",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-06T18:00Z",
      "favorite": "TB",
      "pAway": 0.278746,
      "final": true,
      "winner": "TB",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-06T21:22:02.578803Z",
      "awayScore": 12,
      "homeScore": 20
    },
    {
      "id": "MIA-DEN",
      "away": "MIA",
      "home": "DEN",
      "time": "SUN 4:05 PM",
      "kickoff": "2026-12-06T21:05Z",
      "favorite": "DEN",
      "pAway": 0.080139,
      "final": true,
      "winner": "DEN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-07T00:02:01.406626Z",
      "awayScore": 10,
      "homeScore": 41
    },
    {
      "id": "PHI-ARI",
      "away": "PHI",
      "home": "ARI",
      "time": "SUN 4:05 PM",
      "kickoff": "2026-12-06T21:05Z",
      "favorite": "PHI",
      "pAway": 0.661304,
      "final": true,
      "winner": "ARI",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-07T00:27:23.669984Z",
      "awayScore": 38,
      "homeScore": 39
    },
    {
      "id": "CAR-MIN",
      "away": "CAR",
      "home": "MIN",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-12-06T21:25Z",
      "favorite": "MIN",
      "pAway": 0.259779,
      "final": true,
      "winner": "MIN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-07T00:36:30.425138Z",
      "awayScore": 17,
      "homeScore": 30
    },
    {
      "id": "BUF-NE",
      "away": "BUF",
      "home": "NE",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-12-06T21:25Z",
      "favorite": "BUF",
      "pAway": 0.799456,
      "final": true,
      "winner": "NE",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-07T00:34:54.131973Z",
      "awayScore": 24,
      "homeScore": 26
    },
    {
      "id": "HOU-PIT",
      "away": "HOU",
      "home": "PIT",
      "time": "SUN 8:20 PM",
      "kickoff": "2026-12-07T01:20Z",
      "favorite": "HOU",
      "pAway": 0.550657,
      "final": true,
      "winner": "PIT",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-07T04:17:58.140982Z",
      "awayScore": 10,
      "homeScore": 13
    },
    {
      "id": "DAL-SEA",
      "away": "DAL",
      "home": "SEA",
      "time": "MON 8:15 PM",
      "kickoff": "2026-12-08T01:15Z",
      "favorite": "SEA",
      "pAway": 0.259779,
      "final": true,
      "winner": "SEA",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-08T04:34:03.034326Z",
      "awayScore": 10,
      "homeScore": 36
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
    "url": "https://www.fanduel.com/research/nfl-odds-this-week-schedule-betting-odds-week-13",
    "scheduleUrl": "https://www.nfl.com/schedules/2026/by-week/week-13",
    "retrievedAt": "2026-12-04T01:59:20.183Z",
    "method": "FanDuel two-sided moneylines normalized to remove bookmaker margin. Chiefs–Rams uses the pregame line.",
    "moneylines": [
      {
        "id": "KC-LAR",
        "awayML": -126,
        "homeML": 108
      },
      {
        "id": "DET-ATL",
        "awayML": -250,
        "homeML": 205
      },
      {
        "id": "JAX-CHI",
        "awayML": 138,
        "homeML": -164
      },
      {
        "id": "CIN-CLE",
        "awayML": -390,
        "homeML": 310
      },
      {
        "id": "WAS-TEN",
        "awayML": -190,
        "homeML": 160
      },
      {
        "id": "GB-NO",
        "awayML": -295,
        "homeML": 240
      },
      {
        "id": "SF-NYG",
        "awayML": -320,
        "homeML": 260
      },
      {
        "id": "LAC-TB",
        "awayML": 245,
        "homeML": -300
      },
      {
        "id": "MIA-DEN",
        "awayML": 1100,
        "homeML": -2200
      },
      {
        "id": "PHI-ARI",
        "awayML": -220,
        "homeML": 184
      },
      {
        "id": "CAR-MIN",
        "awayML": 270,
        "homeML": -335
      },
      {
        "id": "BUF-NE",
        "awayML": -490,
        "homeML": 380
      },
      {
        "id": "HOU-PIT",
        "awayML": -134,
        "homeML": 114
      },
      {
        "id": "DAL-SEA",
        "awayML": 270,
        "homeML": -335
      }
    ]
  }
};
