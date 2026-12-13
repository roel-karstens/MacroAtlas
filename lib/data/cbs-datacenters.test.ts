import { describe, expect, it } from "vitest";
import {
  cbs2025MainActivityGwh,
  cbsSizeYears,
  classSumGwh,
  euComparisonMissingCountries,
  euShares2024,
  illustrativeFiveYearGwh,
} from "@/lib/data/cbs-datacenters";
import { grossMarginFilings } from "@/lib/data/gross-margins";

describe("CBS data-centre deliveries", () => {
  it("keeps the 2025 class sum 1 GWh under the reported total", () => {
    const year = cbsSizeYears.find((row) => row.year === 2025);
    expect(year?.reportedTotalGwh).toBe(5664);
    expect(year && classSumGwh(year)).toBe(5663);
    expect(year?.provisional).toBe(true);
    expect(cbs2025MainActivityGwh).toBe(5664);
  });

  it("records the other rounding gaps and the years that match", () => {
    const gaps = cbsSizeYears.filter((row) => classSumGwh(row) !== row.reportedTotalGwh).map((row) => row.year);
    expect(gaps).toEqual([2017, 2020, 2025]);
    expect(cbsSizeYears.find((row) => row.year === 2024)?.reportedTotalGwh).toBe(5060);
    expect(cbsSizeYears.find((row) => row.year === 2024)?.shareOfConsumptionPercent).toBe(4.55);
    expect(cbsSizeYears.find((row) => row.year === 2025)?.shareOfConsumptionPercent).toBe(5.02);
  });

  it("names the countries CBS left out of the 2024 comparison", () => {
    expect(euShares2024[0]).toMatchObject({ country: "Ireland", sharePercent: 21.3 });
    expect(euShares2024[1]).toMatchObject({ country: "Netherlands", sharePercent: 4.6 });
    expect(euComparisonMissingCountries).toEqual([
      "Bulgaria",
      "Denmark",
      "Croatia",
      "Italy",
      "Luxembourg",
      "Malta",
      "Serbia",
    ]);
  });

  it("treats a five-year growth rate as arithmetic on the 2025 base", () => {
    expect(illustrativeFiveYearGwh(0)).toBe(5664);
    expect(illustrativeFiveYearGwh(12)).toBeCloseTo(5664 * 1.12 ** 5, 6);
  });
});

describe("reported gross margins", () => {
  it("uses the percent the filing prints, and checks TSMC from the two lines", () => {
    expect(grossMarginFilings.map((row) => [row.company, row.printedPercent])).toEqual([
      ["NVIDIA", 74.8],
      ["TSMC", 66],
      ["ASML", 57.5],
    ]);
    const tsmc = grossMarginFilings.find((row) => row.company === "TSMC");
    expect(tsmc && Math.round(tsmc.lineRatioPercent * 10) / 10).toBe(66.4);
    const nvidia = grossMarginFilings.find((row) => row.company === "NVIDIA");
    expect(nvidia && Math.round(nvidia.lineRatioPercent * 10) / 10).toBe(74.8);
  });
});
