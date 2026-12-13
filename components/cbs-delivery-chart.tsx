"use client";

import { useId, useState } from "react";
import { ChartToolbar } from "@/components/chart-toolbar";
import {
  cbsSizeYears,
  classSumGwh,
  euComparisonMissingCountries,
  euShares2024,
  type CbsSizeYear,
} from "@/lib/data/cbs-datacenters";
import { formatNumber } from "@/lib/format";

const sizeHeader = ["Year", "Provisional", "Under 10 GWh", "At least 10 GWh", "Sum of classes", "Reported total GWh", "Difference GWh", "Share of consumption percent"];

function sizeRows(rows: CbsSizeYear[]) {
  return rows.map((row) => {
    const sum = classSumGwh(row);
    return [
      row.year,
      row.provisional ? "yes" : "no",
      row.under10Gwh,
      row.atLeast10Gwh,
      sum,
      row.reportedTotalGwh,
      row.reportedTotalGwh - sum,
      row.shareOfConsumptionPercent,
    ];
  });
}

export function CbsDeliveryChart() {
  const [place, setPlace] = useState<"netherlands" | "comparison">("netherlands");
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Geography">
        <button
          type="button"
          aria-pressed={place === "netherlands"}
          className={`inline-flex h-11 items-center border px-3 text-sm ${place === "netherlands" ? "border-[#141414] bg-[#141414] text-white" : "border-[#c5cad3] bg-white"}`}
          onClick={() => setPlace("netherlands")}
        >
          Netherlands, by size
        </button>
        <button
          type="button"
          aria-pressed={place === "comparison"}
          className={`inline-flex h-11 items-center border px-3 text-sm ${place === "comparison" ? "border-[#141414] bg-[#141414] text-white" : "border-[#c5cad3] bg-white"}`}
          onClick={() => setPlace("comparison")}
        >
          2024 shares
        </button>
      </div>
      {place === "netherlands" ? <NetherlandsSizeChart /> : <ShareComparisonChart />}
    </div>
  );
}

function NetherlandsSizeChart() {
  const [showTable, setShowTable] = useState(false);
  const tableId = useId();
  const max = Math.max(...cbsSizeYears.map((row) => Math.max(classSumGwh(row), row.reportedTotalGwh)));
  const summary = `Electricity delivered to Dutch data centres by size class, 2017 to 2025, gigawatt-hours. ${cbsSizeYears
    .map((row) => `${row.year}${row.provisional ? " provisional" : ""}: under 10 GWh ${row.under10Gwh}, at least 10 GWh ${row.atLeast10Gwh}, reported total ${row.reportedTotalGwh}`)
    .join(". ")}. Bars start at zero. 2025 is provisional.`;

  return (
    <figure className="min-w-0">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-base font-medium">Deliveries to Dutch data centres by size</h3>
          <p className="text-sm text-[#3f4651]">Main activity. GWh per year. Observation. 2025 is provisional.</p>
        </div>
        <ChartToolbar
          showTable={showTable}
          tableId={tableId}
          onToggle={() => setShowTable((value) => !value)}
          filename="cbs-nl-datacentre-deliveries-by-size.csv"
          header={sizeHeader}
          rows={sizeRows(cbsSizeYears)}
        />
      </div>
      <div role="img" aria-label={summary} className="border border-[#e4e6ea] p-3">
        <div className="flex h-56 items-end gap-1">
          {cbsSizeYears.map((row) => {
            const sum = classSumGwh(row);
            const largeShare = sum === 0 ? 0 : row.atLeast10Gwh / sum;
            return (
              <div key={row.year} className="flex h-full min-w-0 flex-1 flex-col justify-end">
                <div className="flex w-full flex-col justify-end" style={{ height: `${(sum / max) * 100}%` }}>
                  <div className="w-full bg-[#0072B2]" style={{ height: `${largeShare * 100}%` }} />
                  <div className="w-full bg-[#D55E00]" style={{ height: `${(1 - largeShare) * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-xs text-[#3f4651]">
          <span>2017</span>
          <span>2025 provisional</span>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <li>Blue, upper: at least 10 GWh</li>
        <li>Vermilion, lower: under 10 GWh</li>
        <li>Bars start at zero. Scale maximum {formatNumber(max, 0)} GWh.</li>
      </ul>
      <ul className="mt-3 space-y-1 text-sm">
        {cbsSizeYears.map((row) => {
          const sum = classSumGwh(row);
          return (
            <li key={row.year}>
              {row.year}
              {row.provisional ? " provisional" : ""}: under 10 GWh {formatNumber(row.under10Gwh, 0)}, at least 10 GWh {formatNumber(row.atLeast10Gwh, 0)}, classes {formatNumber(sum, 0)}, reported total {formatNumber(row.reportedTotalGwh, 0)}
              {sum === row.reportedTotalGwh ? "" : ` (difference ${formatNumber(row.reportedTotalGwh - sum, 0)} GWh)`}.
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-3 text-sm leading-relaxed text-[#3f4651]">
        Statistics Netherlands, workbook “Levering van elektriciteit aan datacenters, 2017–2025”, published 18 November 2026, retrieved 13 December 2026. CC BY 4.0. The chart is a Macro Atlas drawing of the two size columns. It is not a CBS graphic. CBS states that rounding can leave a total off the sum of the parts. In 2025 the classes sum to 5,663 GWh and the reported total is 5,664. The same 1 GWh gap appears in 2017 and 2020. 2025 is provisional.
      </figcaption>
      <div id={tableId} hidden={!showTable} className="mt-4 overflow-x-auto border border-[#e4e6ea]">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="sr-only">Deliveries to Dutch data centres by size class</caption>
          <thead>
            <tr className="border-b border-[#e4e6ea]">
              {sizeHeader.map((cell) => (
                <th key={cell} className="px-3 py-2 font-medium">{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cbsSizeYears.map((row) => {
              const sum = classSumGwh(row);
              return (
                <tr key={row.year} className="border-b border-[#e4e6ea]">
                  <th scope="row" className="px-3 py-2 font-normal">{row.year}</th>
                  <td className="px-3 py-2">{row.provisional ? "yes" : "no"}</td>
                  <td className="px-3 py-2 tabular-nums">{row.under10Gwh}</td>
                  <td className="px-3 py-2 tabular-nums">{row.atLeast10Gwh}</td>
                  <td className="px-3 py-2 tabular-nums">{sum}</td>
                  <td className="px-3 py-2 tabular-nums">{row.reportedTotalGwh}</td>
                  <td className="px-3 py-2 tabular-nums">{row.reportedTotalGwh - sum}</td>
                  <td className="px-3 py-2 tabular-nums">{row.shareOfConsumptionPercent}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function ShareComparisonChart() {
  const [showTable, setShowTable] = useState(false);
  const tableId = useId();
  const max = Math.max(...euShares2024.map((row) => row.sharePercent));
  const outside = euShares2024.filter((row) => !row.inEu).map((row) => row.country);
  const summary = `Data-centre share of electricity consumption in 2024, percent, as printed by CBS. ${euShares2024
    .map((row) => `${row.country} ${row.sharePercent}`)
    .join(", ")}. No bar is drawn for ${euComparisonMissingCountries.join(", ")}.`;
  const header = ["Country", "Share of electricity consumption percent", "EU member", "Year"];
  const rows = euShares2024.map((row) => [row.country, row.sharePercent, row.inEu ? "yes" : "no", 2024]);

  return (
    <figure className="min-w-0">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-base font-medium">Data-centre share of electricity, 2024</h3>
          <p className="text-sm text-[#3f4651]">Percent of that country’s consumption. Observation. 2025 is not in this comparison.</p>
        </div>
        <ChartToolbar
          showTable={showTable}
          tableId={tableId}
          onToggle={() => setShowTable((value) => !value)}
          filename="cbs-datacentre-electricity-shares-2024.csv"
          header={header}
          rows={rows}
        />
      </div>
      <div role="img" aria-label={summary} className="space-y-1 border border-[#e4e6ea] p-3">
        {euShares2024.map((row) => (
          <div key={row.country} className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)_auto] items-center gap-2">
            <span className="text-sm leading-tight">{row.country}</span>
            <span className="block h-3 bg-[#e4e6ea]">
              <span className="block h-3 bg-[#0072B2]" style={{ width: `${(row.sharePercent / max) * 100}%` }} />
            </span>
            <span className="text-sm tabular-nums">{formatNumber(row.sharePercent, 1)}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm text-[#3f4651]">Bars start at zero. The scale runs to Ireland at {formatNumber(max, 1)} percent, so the other bars are short. A printed 0.0 is what CBS printed, which can be rounding.</p>
      <figcaption className="mt-3 text-sm leading-relaxed text-[#3f4651]">
        Statistics Netherlands news release, 18 November 2026, retrieved 13 December 2026. CC BY 4.0. CBS states that the Netherlands had the second-highest share in the EU in 2024, after Ireland, and that Germany was third at 4.2 percent. The Dutch bar is the news figure 4.6 percent. The national workbook prints 4.55 percent for 2024. Countries outside the EU in this printed table: {outside.join(", ")}. No data in the release for {euComparisonMissingCountries.join(", ")}. 2025 is not available for this comparison. The chart is a Macro Atlas drawing of the printed percentages, not a CBS graphic.
      </figcaption>
      <div id={tableId} hidden={!showTable} className="mt-4 overflow-x-auto border border-[#e4e6ea]">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Data-centre share of electricity consumption, 2024</caption>
          <thead>
            <tr className="border-b border-[#e4e6ea]">
              <th className="px-3 py-2 font-medium">Country</th>
              <th className="px-3 py-2 font-medium">Percent</th>
              <th className="px-3 py-2 font-medium">EU member</th>
            </tr>
          </thead>
          <tbody>
            {euShares2024.map((row) => (
              <tr key={row.country} className="border-b border-[#e4e6ea]">
                <th scope="row" className="px-3 py-2 font-normal">{row.country}</th>
                <td className="px-3 py-2 tabular-nums">{formatNumber(row.sharePercent, 1)}</td>
                <td className="px-3 py-2">{row.inEu ? "Yes" : "No, printed by CBS in the same table"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
