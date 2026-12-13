"use client";

import { useId, useState } from "react";
import { ChartToolbar } from "@/components/chart-toolbar";
import { cbs2025MainActivityGwh, illustrativeFiveYearGwh } from "@/lib/data/cbs-datacenters";
import { formatNumber } from "@/lib/format";

export function IllustrativeGrowthChart() {
  const [growth, setGrowth] = useState(0);
  const [showTable, setShowTable] = useState(false);
  const tableId = useId();
  const level = illustrativeFiveYearGwh(growth);
  const max = Math.max(cbs2025MainActivityGwh, level, 1) * 1.12;
  const width = 720;
  const height = 280;
  const left = 16;
  const right = 16;
  const top = 48;
  const bottom = 28;
  const yOf = (value: number) => top + (1 - value / max) * (height - top - bottom);
  const x2025 = left + (width - left - right) * 0.28;
  const x2030 = left + (width - left - right) * 0.72;
  const header = ["Year", "GWh", "Label", "Annual growth percent", "Base GWh", "Base year"];
  const rows = [
    [2025, cbs2025MainActivityGwh, "observation, provisional", "", cbs2025MainActivityGwh, 2025],
    [2030, Number(level.toFixed(1)), "illustrative, not a forecast", growth, cbs2025MainActivityGwh, 2025],
  ];
  const summary = `Illustrative five-year level. Not a forecast. Base ${cbs2025MainActivityGwh} gigawatt-hours in 2025, provisional observation. At ${growth} percent a year the 2030 mark is ${formatNumber(level, 1)} gigawatt-hours. Only those two years are marked.`;

  return (
    <figure className="min-w-0">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-base font-medium">Five years on the 2025 total</h3>
          <p className="text-sm text-[#3f4651]">GWh. The 2025 point is an observation. The 2030 point is illustrative.</p>
        </div>
        <ChartToolbar
          showTable={showTable}
          tableId={tableId}
          onToggle={() => setShowTable((value) => !value)}
          filename="illustrative-nl-datacentre-growth.csv"
          header={header}
          rows={rows}
        />
      </div>
      <div className="max-w-md">
        <label htmlFor="nl-growth" className="text-sm font-medium">
          Annual growth applied for five years, percent
        </label>
        <input
          id="nl-growth"
          type="range"
          min={-10}
          max={30}
          step={1}
          value={growth}
          onChange={(event) => setGrowth(Number(event.target.value))}
          className="mt-2 h-11 w-full"
        />
        <p className="text-sm tabular-nums">{growth}% a year, from {formatNumber(cbs2025MainActivityGwh, 0)} GWh.</p>
      </div>
      <div className="relative mt-4 border border-[#e4e6ea]">
        <p className="pointer-events-none absolute top-3 left-3 z-10 bg-white px-1 text-sm font-medium">Illustrative, not a forecast</p>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={summary} className="block w-full">
          <line x1={left} x2={width - right} y1={yOf(0)} y2={yOf(0)} stroke="#e4e6ea" />
          <line x1={x2025} y1={yOf(cbs2025MainActivityGwh)} x2={x2030} y2={yOf(level)} stroke="#141414" strokeDasharray="7 5" strokeWidth="2" />
          <circle cx={x2025} cy={yOf(cbs2025MainActivityGwh)} r="6" fill="#0072B2" />
          <circle cx={x2030} cy={yOf(level)} r="6" fill="none" stroke="#141414" strokeWidth="2" />
        </svg>
      </div>
      <p className="mt-2 flex justify-between text-xs text-[#3f4651]">
        <span>2025</span>
        <span>2030</span>
      </p>
      <ul className="mt-2 space-y-1 text-sm">
        <li>2025: {formatNumber(cbs2025MainActivityGwh, 0)} GWh. Observation, provisional. Main-activity deliveries.</li>
        <li>2030: {formatNumber(level, 1)} GWh. Illustrative. {growth}% a year, compounded for five years, rounded in the sentence to one decimal.</li>
      </ul>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <li>Blue circle: 2025 observation</li>
        <li>Open circle: 2030 illustrative mark</li>
        <li>Dashed line: the arithmetic between those two marks, not a history</li>
      </ul>
      <figcaption className="mt-2 text-sm leading-relaxed text-[#3f4651]">
        The base is the CBS reported total for 2025, 5,664 GWh, provisional. The formula is base × (1 + growth) to the power of five. No official Dutch forecast is drawn. The vertical axis starts at zero and runs to {formatNumber(max, 0)} GWh for this setting. Years between 2025 and 2030 are not marked.
      </figcaption>
      <div id={tableId} hidden={!showTable} className="mt-4 overflow-x-auto border border-[#e4e6ea]">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Illustrative five-year level on the 2025 CBS total</caption>
          <thead>
            <tr className="border-b border-[#e4e6ea]">
              <th className="px-3 py-2 font-medium">Year</th>
              <th className="px-3 py-2 font-medium">GWh</th>
              <th className="px-3 py-2 font-medium">Label</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#e4e6ea]">
              <th scope="row" className="px-3 py-2 font-normal">2025</th>
              <td className="px-3 py-2 tabular-nums">{cbs2025MainActivityGwh}</td>
              <td className="px-3 py-2">Observation, provisional</td>
            </tr>
            <tr className="border-b border-[#e4e6ea]">
              <th scope="row" className="px-3 py-2 font-normal">2030</th>
              <td className="px-3 py-2 tabular-nums">{formatNumber(level, 1)}</td>
              <td className="px-3 py-2">Illustrative, not a forecast. {growth}% a year.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </figure>
  );
}
