"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { paddedDomain, ticks } from "@/lib/charts/scale";
import { formatNumber } from "@/lib/format";

type Cell = string | number | null;

export type ChartSeries = {
  id: string;
  label: string;
  color: string;
  pattern: "solid" | "dashed";
  status: string;
  points: { x: number; y: number | null }[];
};

function downloadCsv(filename: string, header: string[], rows: Cell[][]) {
  const lines = [header, ...rows].map((row) => row.map((cell) => (cell == null ? "" : String(cell))).join(","));
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function segments(points: { x: number; y: number | null }[]) {
  const runs: { x: number; y: number }[][] = [];
  let current: { x: number; y: number }[] = [];
  for (const point of points) {
    if (point.y == null) {
      if (current.length) runs.push(current);
      current = [];
      continue;
    }
    current.push({ x: point.x, y: point.y });
  }
  if (current.length) runs.push(current);
  return runs;
}

function percentX(value: number, domain: { min: number; max: number }) {
  const span = domain.max - domain.min || 1;
  return ((value - domain.min) / span) * 100;
}

function percentY(value: number, domain: { min: number; max: number }) {
  const span = domain.max - domain.min || 1;
  return (1 - (value - domain.min) / span) * 100;
}

export function LineFigure({
  title,
  unit,
  label,
  caption,
  series,
  xLabels,
  xTickIndexes,
  formatY,
  csvName,
  csvHeader,
  csvRows,
  band,
}: {
  title: string;
  unit: string;
  label: string;
  caption: string;
  series: ChartSeries[];
  xLabels: string[];
  xTickIndexes: number[];
  formatY: (value: number) => string;
  csvName: string;
  csvHeader: string[];
  csvRows: Cell[][];
  band?: { from: number; to: number; label: string };
}) {
  const [showTable, setShowTable] = useState(false);
  const tableId = useId();
  const finite = series.flatMap((item) => item.points.filter((point) => point.y != null).map((point) => point.y as number));
  const yDomain = paddedDomain(finite);
  const yTicks = ticks(yDomain.min, yDomain.max, 4);
  const lastIndex = Math.max(0, xLabels.length - 1);
  const xDomain = { min: 0, max: lastIndex };
  const summary = `${label} ${series
    .map((item) => `${item.label}, ${item.pattern} line, ${item.status}`)
    .join(". ")}.`;

  return (
    <figure className="mt-6 min-w-0">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-medium">{title}</h3>
          <p className="text-sm text-[#3f4651]">{unit}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-none px-3"
            aria-expanded={showTable}
            aria-controls={tableId}
            aria-label={`${showTable ? "Hide" : "Show"} table for ${title}`}
            onClick={() => setShowTable((value) => !value)}
          >
            {showTable ? "Hide table" : "Show table"}
          </Button>
          <Button type="button" variant="outline" className="h-11 rounded-none px-3" aria-label={`Download CSV for ${title}`} onClick={() => downloadCsv(csvName, csvHeader, csvRows)}>
            Download CSV
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-[4.5rem_minmax(0,1fr)] gap-2">
        <div className="relative h-72 md:h-80" aria-hidden="true">
          {yTicks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2 text-[12px] leading-none text-[#3f4651] tabular-nums"
              style={{ top: `${percentY(tick, yDomain)}%` }}
            >
              {formatY(tick)}
            </span>
          ))}
        </div>
        <div className="min-w-0">
          <div className="relative h-72 md:h-80">
            {band ? (
              <div
                className="absolute top-0 bottom-0 bg-[#d55e00]/15"
                style={{
                  left: `${percentX(band.from, xDomain)}%`,
                  width: `${Math.max(percentX(band.to, xDomain) - percentX(band.from, xDomain), 0)}%`,
                }}
                aria-hidden="true"
              />
            ) : null}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={summary} className="absolute inset-0 h-full w-full">
              {yTicks.map((tick) => (
                <line
                  key={tick}
                  x1="0"
                  x2="100"
                  y1={percentY(tick, yDomain)}
                  y2={percentY(tick, yDomain)}
                  stroke="#e4e6ea"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {series.map((item) =>
                segments(item.points).map((run, index) => (
                  <path
                    key={`${item.id}-${index}`}
                    d={run
                      .map((point, pointIndex) => `${pointIndex === 0 ? "M" : "L"}${percentX(point.x, xDomain).toFixed(2)} ${percentY(point.y, yDomain).toFixed(2)}`)
                      .join(" ")}
                    fill="none"
                    stroke={item.color}
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={item.pattern === "dashed" ? "6 4" : undefined}
                  />
                )),
              )}
            </svg>
          </div>
          <div className="relative mt-2 h-4 text-[12px] leading-none text-[#3f4651]">
            {xTickIndexes.map((index) => {
              const atStart = index <= 0;
              const atEnd = index >= lastIndex;
              return (
                <span
                  key={index}
                  className="absolute top-0 whitespace-nowrap tabular-nums"
                  style={{
                    left: `${percentX(index, xDomain)}%`,
                    transform: atStart ? "translateX(0)" : atEnd ? "translateX(-100%)" : "translateX(-50%)",
                  }}
                >
                  {xLabels[index] ?? ""}
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {series.map((item) => (
          <li key={item.id} className="flex items-center gap-2">
            <svg width="36" height="12" aria-hidden="true">
              <line x1="0" x2="28" y1="6" y2="6" stroke={item.color} strokeWidth="2" strokeDasharray={item.pattern === "dashed" ? "5 3" : undefined} />
            </svg>
            <span>
              {item.label} · {item.pattern} · {item.status}
            </span>
          </li>
        ))}
        {band ? <li className="text-[#3f4651]">Shaded band · {band.label}</li> : null}
      </ul>
      <figcaption className="mt-3 text-sm leading-relaxed text-[#3f4651]">{caption}</figcaption>
      {showTable ? (
        <div id={tableId} className="mt-4 max-h-80 overflow-auto border border-[#e4e6ea]">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">
              {title}. {unit}.
            </caption>
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-[#e4e6ea]">
                {csvHeader.map((cell) => (
                  <th key={cell} scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {csvRows.map((row, index) => (
                <tr key={index} className="border-b border-[#e4e6ea]">
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th key={cellIndex} scope="row" className="px-3 py-2 font-normal whitespace-nowrap text-[#3f4651]">
                        {cell ?? "—"}
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-3 py-2 tabular-nums whitespace-nowrap">
                        {cell ?? "—"}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div id={tableId} hidden />
      )}
    </figure>
  );
}

export type MixRow = {
  year: number;
  status: string;
  wind: number;
  solar: number;
  gas: number;
  coal: number;
  fossil: number;
  renewable: number;
  nuclear: number | null;
  biomass: number | null;
  totalGwh: number;
  renewableShareOfConsumption: number | null;
};

export function GenerationMixChart({ rows }: { rows: MixRow[] }) {
  const labels = rows.map((row) => String(row.year));
  const line = (id: string, label: string, color: string, pick: (row: MixRow) => number): ChartSeries => ({
    id,
    label,
    color,
    pattern: "solid",
    status: "Observation",
    points: rows.map((row, index) => ({ x: index, y: pick(row) })),
  });
  const digits = (value: number) => formatNumber(value, 1);
  return (
    <LineFigure
      title="Gross generation mix, the Netherlands"
      unit="Percent of gross electricity production"
      label="Dutch gross electricity generation by source, 2015 to 2025. Observation. 2025 is revised provisional."
      caption="Observation. Shares are computed from CBS table 86266NED gross GWh, central and decentral together. 2025 is revised provisional. Wind, solar, gas and coal are drawn. Fossil, the renewable total, and the consumption ratio are in the table: they are different denominators and are not extra lines. Vertical axis includes zero."
      series={[
        line("wind", "Wind", "#0072B2", (row) => row.wind),
        line("solar", "Solar", "#E69F00", (row) => row.solar),
        line("gas", "Gas", "#D55E00", (row) => row.gas),
        line("coal", "Coal", "#141414", (row) => row.coal),
      ]}
      xLabels={labels}
      xTickIndexes={[0, Math.round((labels.length - 1) / 2), labels.length - 1]}
      formatY={(value) => formatNumber(value, 0)}
      csvName="cbs-nl-gross-generation-mix.csv"
      csvHeader={["Year", "Status", "Wind %", "Solar %", "Gas %", "Coal %", "Fossil %", "Renewable % of generation", "Nuclear %", "Biomass %", "Total GWh", "Normalised renewable % of consumption"]}
      csvRows={rows.map((row) => [
        row.year,
        row.status,
        digits(row.wind),
        digits(row.solar),
        digits(row.gas),
        digits(row.coal),
        digits(row.fossil),
        digits(row.renewable),
        row.nuclear == null ? null : digits(row.nuclear),
        row.biomass == null ? null : digits(row.biomass),
        row.totalGwh,
        row.renewableShareOfConsumption == null ? null : digits(row.renewableShareOfConsumption),
      ])}
    />
  );
}

export type HourPoint = {
  t: string;
  windGw: number | null;
  solarGw: number | null;
  gasGw: number | null;
  coalGw: number | null;
  nuclearGw: number | null;
  biomassGw: number | null;
  loadGw: number | null;
  residualGw: number | null;
};

function hourLabel(timestamp: string) {
  const day = timestamp.slice(0, 10);
  const [, month, date] = day.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(date)} ${months[Number(month) - 1]}`;
}

export function DunkelflauteChart({ hours, caption }: { hours: HourPoint[]; caption: string }) {
  const labels = hours.map((hour) => hourLabel(hour.t));
  const ticksAt = ["2026-11-28", "2026-12-03", "2026-12-08", "2026-12-12"]
    .map((day) => hours.findIndex((hour) => hour.t.startsWith(day) && hour.t.includes("T00:")))
    .filter((index) => index >= 0);
  const bandFrom = hours.findIndex((hour) => hour.t.startsWith("2026-12-03"));
  const bandTo = hours.findIndex((hour) => hour.t.startsWith("2026-12-08"));
  const line = (id: string, label: string, color: string, pattern: "solid" | "dashed", pick: (hour: HourPoint) => number | null): ChartSeries => ({
    id,
    label,
    color,
    pattern,
    status: "Observation",
    points: hours.map((hour, index) => ({ x: index, y: pick(hour) })),
  });
  return (
    <LineFigure
      title="Generation and load around the lull"
      unit="Gigawatts, hourly mean"
      label="Dutch public net wind, solar, gas and load, 28 November to 12 December 2026. The shaded band is 3 to 7 December. Observation."
      caption={caption}
      series={[
        line("wind", "Wind", "#0072B2", "solid", (hour) => hour.windGw),
        line("solar", "Solar", "#E69F00", "solid", (hour) => hour.solarGw),
        line("gas", "Gas", "#D55E00", "solid", (hour) => hour.gasGw),
        line("load", "Load", "#141414", "dashed", (hour) => hour.loadGw),
      ]}
      xLabels={labels}
      xTickIndexes={ticksAt}
      formatY={(value) => formatNumber(value, 0)}
      csvName="energy-charts-nl-28-nov-12-dec-2026.csv"
      csvHeader={["Hour start", "Wind GW", "Solar GW", "Gas GW", "Coal GW", "Nuclear GW", "Biomass GW", "Load GW", "Residual GW"]}
      csvRows={hours.map((hour) => [
        hour.t,
        hour.windGw,
        hour.solarGw,
        hour.gasGw,
        hour.coalGw,
        hour.nuclearGw,
        hour.biomassGw,
        hour.loadGw,
        hour.residualGw,
      ])}
      band={bandFrom >= 0 && bandTo > bandFrom ? { from: bandFrom, to: bandTo, label: "3–7 December 2026" } : undefined}
    />
  );
}

export function BaseloadChart({ hours, flatGw, caption }: { hours: HourPoint[]; flatGw: number; caption: string }) {
  const labels = hours.map((hour) => hourLabel(hour.t));
  const ticksAt = ["2026-11-28", "2026-12-03", "2026-12-08", "2026-12-12"]
    .map((day) => hours.findIndex((hour) => hour.t.startsWith(day) && hour.t.includes("T00:")))
    .filter((index) => index >= 0);
  const bandFrom = hours.findIndex((hour) => hour.t.startsWith("2026-12-03"));
  const bandTo = hours.findIndex((hour) => hour.t.startsWith("2026-12-08"));
  return (
    <LineFigure
      title="Residual load and a flat block of equal energy"
      unit="Gigawatts, hourly mean"
      label="Dutch residual load, load minus wind minus solar, with an illustrative flat line at the mean of the hours shown."
      caption={caption}
      series={[
        {
          id: "residual",
          label: "Residual load",
          color: "#141414",
          pattern: "solid",
          status: "Observation",
          points: hours.map((hour, index) => ({ x: index, y: hour.residualGw })),
        },
        {
          id: "flat",
          label: "Flat block, equal energy",
          color: "#D55E00",
          pattern: "dashed",
          status: "Illustrative",
          points: hours.map((_, index) => ({ x: index, y: flatGw })),
        },
      ]}
      xLabels={labels}
      xTickIndexes={ticksAt}
      formatY={(value) => formatNumber(value, 0)}
      csvName="nl-residual-and-flat-block.csv"
      csvHeader={["Hour start", "Residual GW", "Flat block GW"]}
      csvRows={hours.map((hour) => [hour.t, hour.residualGw, flatGw])}
      band={bandFrom >= 0 && bandTo > bandFrom ? { from: bandFrom, to: bandTo, label: "3–7 December 2026" } : undefined}
    />
  );
}

export function DurationChart({
  points,
  caption,
}: {
  points: { rank: number; gw: number; t: string }[];
  caption: string;
}) {
  const mark = points.findIndex((point) => point.rank === 500);
  return (
    <LineFigure
      title="Residual-load duration, twelve months"
      unit="Gigawatts, highest hour first"
      label="Duration curve of Dutch hourly residual load from 13 December 2025 through 12 December 2026. Observation."
      caption={caption}
      series={[
        {
          id: "duration",
          label: "Residual load",
          color: "#0072B2",
          pattern: "solid",
          status: "Observation",
          points: points.map((point, index) => ({ x: index, y: point.gw })),
        },
      ]}
      xLabels={points.map((point) => String(point.rank))}
      xTickIndexes={[0, mark >= 0 ? mark : 0, points.length - 1]}
      formatY={(value) => formatNumber(value, 0)}
      csvName="nl-residual-duration-hourly.csv"
      csvHeader={["Rank", "Hour start", "Residual GW"]}
      csvRows={points.map((point) => [point.rank, point.t, point.gw])}
    />
  );
}

