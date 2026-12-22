/* Football Pool Simulator — NFL game state.
   This is the frequently updated file: matchups, probabilities, finals, and winners. */

const GAMES_DATA = {
  "games": [
    {
      "id": "SF-LAC",
      "away": "SF",
      "home": "LAC",
      "time": "THU 8:15 PM",
      "kickoff": "2026-12-18T01:15Z",
      "favorite": "SF",
      "pAway": 0.807453,
      "final": true,
      "winner": "SF",
      "apiStatus": "final",
      "awayScore": 31,
      "homeScore": 21,
      "apiStatusCheckedAt": "2026-12-18T08:51:08.619072Z"
    },
    {
      "id": "SEA-PHI",
      "away": "SEA",
      "home": "PHI",
      "time": "SAT 5:00 PM",
      "kickoff": "2026-12-19T22:00Z",
      "favorite": "SEA",
      "pAway": 0.856564,
      "final": true,
      "winner": "SEA",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T00:59:51.645870Z",
      "awayScore": 25,
      "homeScore": 17
    },
    {
      "id": "CHI-BUF",
      "away": "CHI",
      "home": "BUF",
      "time": "SAT 8:20 PM",
      "kickoff": "2026-12-20T01:20Z",
      "favorite": "BUF",
      "pAway": 0.417626,
      "final": true,
      "winner": "BUF",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T04:44:18.054028Z",
      "awayScore": 28,
      "homeScore": 34
    },
    {
      "id": "MIA-GB",
      "away": "MIA",
      "home": "GB",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "GB",
      "pAway": 0.115794,
      "final": true,
      "winner": "GB",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 7,
      "homeScore": 28
    },
    {
      "id": "IND-TEN",
      "away": "IND",
      "home": "TEN",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "IND",
      "pAway": 0.519824,
      "final": true,
      "winner": "TEN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 14,
      "homeScore": 20
    },
    {
      "id": "CLE-NYG",
      "away": "CLE",
      "home": "NYG",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "NYG",
      "pAway": 0.417626,
      "final": true,
      "winner": "NYG",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 13,
      "homeScore": 21
    },
    {
      "id": "BAL-PIT",
      "away": "BAL",
      "home": "PIT",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "PIT",
      "pAway": 0.42101,
      "final": true,
      "winner": "TIE",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 13,
      "homeScore": 13
    },
    {
      "id": "NO-TB",
      "away": "NO",
      "home": "TB",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "TB",
      "pAway": 0.278746,
      "final": true,
      "winner": "NO",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 32,
      "homeScore": 20
    },
    {
      "id": "ATL-WAS",
      "away": "ATL",
      "home": "WAS",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "WAS",
      "pAway": 0.295567,
      "final": true,
      "winner": "ATL",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 22,
      "homeScore": 21
    },
    {
      "id": "CIN-CAR",
      "away": "CIN",
      "home": "CAR",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "CIN",
      "pAway": 0.609709,
      "final": true,
      "winner": "CAR",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 20,
      "homeScore": 45
    },
    {
      "id": "JAX-HOU",
      "away": "JAX",
      "home": "HOU",
      "time": "SUN 1:00 PM",
      "kickoff": "2026-12-20T18:00Z",
      "favorite": "HOU",
      "pAway": 0.400361,
      "final": true,
      "winner": "JAX",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-20T21:58:02.192618Z",
      "awayScore": 16,
      "homeScore": 10
    },
    {
      "id": "NYJ-ARI",
      "away": "NYJ",
      "home": "ARI",
      "time": "SUN 4:05 PM",
      "kickoff": "2026-12-20T21:05Z",
      "favorite": "NYJ",
      "pAway": 0.694656,
      "final": true,
      "winner": "NYJ",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-21T00:44:38.829809Z",
      "awayScore": 35,
      "homeScore": 14
    },
    {
      "id": "DEN-LV",
      "away": "DEN",
      "home": "LV",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-12-20T21:25Z",
      "favorite": "DEN",
      "pAway": 0.725753,
      "final": true,
      "winner": "DEN",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-21T00:44:38.829809Z",
      "awayScore": 31,
      "homeScore": 30
    },
    {
      "id": "DAL-LAR",
      "away": "DAL",
      "home": "LAR",
      "time": "SUN 4:25 PM",
      "kickoff": "2026-12-20T21:25Z",
      "favorite": "LAR",
      "pAway": 0.353582,
      "final": true,
      "winner": "LAR",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-21T00:44:38.829809Z",
      "awayScore": 23,
      "homeScore": 30
    },
    {
      "id": "DET-MIN",
      "away": "DET",
      "home": "MIN",
      "time": "SUN 8:20 PM",
      "kickoff": "2026-12-21T01:20Z",
      "favorite": "MIN",
      "pAway": 0.353582,
      "final": true,
      "winner": "DET",
      "apiStatus": "final",
      "apiStatusCheckedAt": "2026-12-21T07:46:57.671350Z",
      "awayScore": 27,
      "homeScore": 24
    },
    {
      "id": "NE-KC",
      "away": "NE",
      "home": "KC",
      "time": "MON 8:15 PM",
      "kickoff": "2026-12-22T01:15Z",
      "favorite": "KC",
      "pAway": 0.16,
      "final": false,
      "winner": null,
      "apiStatus": "underway",
      "apiStatusCheckedAt": "2026-12-22T04:07:50.890606Z",
      "awayScore": 16,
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
    "url": "https://www.fanduel.com/research/nfl-odds-week-15-schedule-betting-odds-for-every-game",
    "scheduleUrl": "https://thesundayboard.com/nfl/2026/week-15",
    "retrievedAt": "2026-12-18T01:14:25.441Z",
    "method": "Published FanDuel Research two-sided moneylines normalized to remove bookmaker margin.",
    "moneylines": [
      {
        "id": "SF-LAC",
        "awayML": -520,
        "homeML": 400
      },
      {
        "id": "SEA-PHI",
        "awayML": -820,
        "homeML": 570
      },
      {
        "id": "CHI-BUF",
        "awayML": 130,
        "homeML": -154
      },
      {
        "id": "MIA-GB",
        "awayML": 730,
        "homeML": -1150
      },
      {
        "id": "IND-TEN",
        "awayML": -118,
        "homeML": 100
      },
      {
        "id": "CLE-NYG",
        "awayML": 130,
        "homeML": -154
      },
      {
        "id": "BAL-PIT",
        "awayML": 128,
        "homeML": -152
      },
      {
        "id": "NO-TB",
        "awayML": 245,
        "homeML": -300
      },
      {
        "id": "ATL-WAS",
        "awayML": 225,
        "homeML": -275
      },
      {
        "id": "CIN-CAR",
        "awayML": -174,
        "homeML": 146
      },
      {
        "id": "JAX-HOU",
        "awayML": 140,
        "homeML": -166
      },
      {
        "id": "NYJ-ARI",
        "awayML": -260,
        "homeML": 215
      },
      {
        "id": "DEN-LV",
        "awayML": -310,
        "homeML": 250
      },
      {
        "id": "DAL-LAR",
        "awayML": 172,
        "homeML": -205
      },
      {
        "id": "DET-MIN",
        "awayML": 172,
        "homeML": -205
      },
      {
        "id": "NE-KC",
        "awayML": 500,
        "homeML": -700
      }
    ]
  }
};
