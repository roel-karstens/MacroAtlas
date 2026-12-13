/**
 * Single quarter-hours re-derived from Energy-Charts on 13 December 2026.
 * The series is not stored. SMARD, named on the response as the licence source,
 * says wholesale-price licensing is under review. See sources.
 */
export const citedDayAhead = {
  retrieved: "2026-12-13",
  nlQuarter: {
    start: "2026-12-03T16:45:00+01:00",
    end: "2026-12-03T17:00:00+01:00",
    eurPerMwh: 925.32,
  },
  nlHighestQuarter: {
    start: "2026-12-03T18:00:00+01:00",
    eurPerMwh: 929.57,
  },
  dk1SameQuarter: {
    start: "2026-12-03T16:45:00+01:00",
    eurPerMwh: 1004.02,
  },
  /** Hourly means of the quarter-hour price, 3–7 December 2026 inclusive, Europe/Amsterdam. */
  hoursAbove500: 29,
  hoursInEvent: 120,
} as const;
