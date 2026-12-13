/**
 * Statistics Netherlands (CBS), 18 November 2026.
 * Size classes and reported totals are the maatwerk workbook
 * “Levering van elektriciteit aan datacenters, 2017-2025”.
 * The news release rounds some shares and states the EU comparison.
 * 2025 is provisional. CC BY 4.0.
 */

export type CbsSizeYear = {
  year: number;
  provisional: boolean;
  /** Column “< 10 GWh”, main-activity deliveries, GWh. */
  under10Gwh: number;
  /** Column “>= 10 GWh”, main-activity deliveries, GWh. */
  atLeast10Gwh: number;
  /** Printed total for main-activity deliveries. Rounding can leave this 1 GWh off the class sum. */
  reportedTotalGwh: number;
  /** Share of Dutch electricity consumption, as printed in the workbook. */
  shareOfConsumptionPercent: number;
};

export const cbsSizeYears: CbsSizeYear[] = [
  { year: 2017, provisional: false, under10Gwh: 358, atLeast10Gwh: 1295, reportedTotalGwh: 1652, shareOfConsumptionPercent: 1.48 },
  { year: 2018, provisional: false, under10Gwh: 387, atLeast10Gwh: 1980, reportedTotalGwh: 2367, shareOfConsumptionPercent: 2.09 },
  { year: 2019, provisional: false, under10Gwh: 365, atLeast10Gwh: 2382, reportedTotalGwh: 2747, shareOfConsumptionPercent: 2.42 },
  { year: 2020, provisional: false, under10Gwh: 373, atLeast10Gwh: 2810, reportedTotalGwh: 3184, shareOfConsumptionPercent: 2.82 },
  { year: 2021, provisional: false, under10Gwh: 336, atLeast10Gwh: 3394, reportedTotalGwh: 3730, shareOfConsumptionPercent: 3.29 },
  { year: 2022, provisional: false, under10Gwh: 383, atLeast10Gwh: 3923, reportedTotalGwh: 4306, shareOfConsumptionPercent: 3.98 },
  { year: 2023, provisional: false, under10Gwh: 356, atLeast10Gwh: 4133, reportedTotalGwh: 4489, shareOfConsumptionPercent: 4.19 },
  { year: 2024, provisional: false, under10Gwh: 398, atLeast10Gwh: 4662, reportedTotalGwh: 5060, shareOfConsumptionPercent: 4.55 },
  { year: 2025, provisional: true, under10Gwh: 374, atLeast10Gwh: 5289, reportedTotalGwh: 5664, shareOfConsumptionPercent: 5.02 },
];

export function classSumGwh(row: CbsSizeYear) {
  return row.under10Gwh + row.atLeast10Gwh;
}

/** Side activity is CBS’s estimate, excluded from the 5,664 GWh news total. */
export const cbsSideActivityGwh = {
  year2024: 151,
  year2025: 142,
} as const;

/**
 * Connection counts in the workbook, already rounded by CBS to multiples of five.
 * A company can have more than one connection. These are not energy.
 */
export const cbsLargeConnections = [
  { year: 2017, deliveryAtLeast10Gwh: 35, physicalMwAtLeast10: null, contractMwAtLeast10: null },
  { year: 2018, deliveryAtLeast10Gwh: 35, physicalMwAtLeast10: null, contractMwAtLeast10: null },
  { year: 2019, deliveryAtLeast10Gwh: 40, physicalMwAtLeast10: null, contractMwAtLeast10: null },
  { year: 2020, deliveryAtLeast10Gwh: 40, physicalMwAtLeast10: null, contractMwAtLeast10: null },
  { year: 2021, deliveryAtLeast10Gwh: 50, physicalMwAtLeast10: null, contractMwAtLeast10: null },
  { year: 2022, deliveryAtLeast10Gwh: 50, physicalMwAtLeast10: null, contractMwAtLeast10: null },
  { year: 2023, deliveryAtLeast10Gwh: 45, physicalMwAtLeast10: 45, contractMwAtLeast10: 20 },
  { year: 2024, deliveryAtLeast10Gwh: 45, physicalMwAtLeast10: 50, contractMwAtLeast10: 20 },
  { year: 2025, deliveryAtLeast10Gwh: 50, physicalMwAtLeast10: 50, contractMwAtLeast10: 25 },
] as const;

/** Tabel 2. Deliveries plus on-site solar minus electricity returned to the grid. */
export const cbsNetConsumptionGwh = {
  year2024: 5061,
  year2025: 5666,
} as const;

export type EuShareRow = {
  country: string;
  /** Percent of that country’s electricity consumption, as printed by CBS for 2024. */
  sharePercent: number;
  inEu: boolean;
};

/** Order and percentages as printed in the 18 November 2026 news table. 0.0 is as printed. */
export const euShares2024: EuShareRow[] = [
  { country: "Ireland", sharePercent: 21.3, inEu: true },
  { country: "Netherlands", sharePercent: 4.6, inEu: true },
  { country: "Germany", sharePercent: 4.2, inEu: true },
  { country: "Finland", sharePercent: 3.1, inEu: true },
  { country: "Sweden", sharePercent: 2.1, inEu: true },
  { country: "Belgium", sharePercent: 2.0, inEu: true },
  { country: "Norway", sharePercent: 1.6, inEu: false },
  { country: "France", sharePercent: 1.1, inEu: true },
  { country: "Czechia", sharePercent: 0.6, inEu: true },
  { country: "Austria", sharePercent: 0.3, inEu: true },
  { country: "Spain", sharePercent: 0.3, inEu: true },
  { country: "Poland", sharePercent: 0.3, inEu: true },
  { country: "Hungary", sharePercent: 0.2, inEu: true },
  { country: "Türkiye", sharePercent: 0.2, inEu: false },
  { country: "Slovakia", sharePercent: 0.2, inEu: true },
  { country: "Albania", sharePercent: 0.2, inEu: false },
  { country: "Moldova", sharePercent: 0.2, inEu: false },
  { country: "Portugal", sharePercent: 0.2, inEu: true },
  { country: "Lithuania", sharePercent: 0.1, inEu: true },
  { country: "Latvia", sharePercent: 0.1, inEu: true },
  { country: "Slovenia", sharePercent: 0.1, inEu: true },
  { country: "Greece", sharePercent: 0.1, inEu: true },
  { country: "Montenegro", sharePercent: 0.1, inEu: false },
  { country: "Cyprus", sharePercent: 0.1, inEu: true },
  { country: "Romania", sharePercent: 0.0, inEu: true },
  { country: "Estonia", sharePercent: 0.0, inEu: true },
  { country: "North Macedonia", sharePercent: 0.0, inEu: false },
];

export const euComparisonMissingCountries = [
  "Bulgaria",
  "Denmark",
  "Croatia",
  "Italy",
  "Luxembourg",
  "Malta",
  "Serbia",
] as const;

export const cbs2025MainActivityGwh = 5664;

/** Illustrative arithmetic. Not a forecast and not an official scenario. */
export function illustrativeFiveYearGwh(annualGrowthPercent: number, baseGwh = cbs2025MainActivityGwh) {
  return baseGwh * (1 + annualGrowthPercent / 100) ** 5;
}
