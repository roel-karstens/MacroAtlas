"use client";

import { useState } from "react";
import { ChoroplethMap } from "@/components/choropleth-map";
import emberFile from "@/data/energy/ember-europe-2025.json";
import { formatNumber } from "@/lib/format";

type Metric = "windSolarShare" | "gasShare" | "nuclearShare" | "coalShare";

const metrics: { id: Metric; label: string }[] = [
  { id: "windSolarShare", label: "Wind and solar" },
  { id: "gasShare", label: "Gas" },
  { id: "nuclearShare", label: "Nuclear" },
  { id: "coalShare", label: "Coal" },
];

const countries = emberFile.countries.filter((country) => country.continent === "Europe" || country.euMember);

function downloadCsv() {
  const header = ["Area", "ISO3", "EU member", "Wind and solar %", "Gas %", "Nuclear %", "Coal %", "Fossil %", "Generation TWh"];
  const lines = [
    header.join(","),
    ...countries.map((country) =>
      [
        country.area,
        country.iso3 ?? "",
        country.euMember ? "yes" : "no",
        country.windSolarShare ?? "",
        country.gasShare ?? "",
        country.nuclearShare ?? "",
        country.coalShare ?? "",
        country.fossilShare ?? "",
        country.generationTwh ?? "",
      ].join(","),
    ),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ember-europe-generation-shares-2025.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function PowerAtlas() {
  const [metric, setMetric] = useState<Metric>("windSolarShare");
  const [selectedIso, setSelectedIso] = useState("NLD");
  const [showTable, setShowTable] = useState(false);
  const meta = metrics.find((item) => item.id === metric)!;
  const rows = countries.map((country) => ({ iso3: country.iso3 ?? "", value: country[metric] }));
  const selected = countries.find((country) => country.iso3 === selectedIso);
  const ranked = [...countries].sort((a, b) => (b[metric] ?? -1) - (a[metric] ?? -1));

  return (
    <div className="mt-6 min-w-0">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Share of generation">
        {metrics.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={metric === item.id}
            onClick={() => setMetric(item.id)}
            className={`inline-flex min-h-11 items-center border px-3 text-sm ${metric === item.id ? "border-[#141414] bg-[#141414] text-white" : "border-[#c5cad3] bg-white"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <label className="mt-4 block max-w-md text-sm font-medium">
        Country
        <select
          className="mt-1 h-11 w-full border border-[#c5cad3] bg-white px-3 text-base"
          value={countries.some((country) => country.iso3 === selectedIso) ? selectedIso : "NLD"}
          onChange={(event) => setSelectedIso(event.target.value)}
        >
          {countries
            .slice()
            .sort((a, b) => a.area.localeCompare(b.area))
            .map((country) => (
              <option key={country.iso3 ?? country.area} value={country.iso3 ?? ""}>
                {country.area}
              </option>
            ))}
        </select>
      </label>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3f4651]">
        {meta.label} as a percent of electricity generation, 2025. The Netherlands starts selected. Ember’s EU aggregate is {formatNumber(emberFile.eu.windSolarShare ?? 0, 1)}% wind and solar. That aggregate is not a country on the map.
      </p>
      <div className="mt-3 min-w-0 max-w-full border border-[#d9d3c6] bg-white">
        <ChoroplethMap
          rows={rows}
          total={100}
          frame="europe"
          colorScale="percent"
          selectedIso={selectedIso}
          onSelect={setSelectedIso}
          unit="percent of generation"
          label={`Europe, ${meta.label} as a percent of electricity generation in 2025. Equirectangular. Not equal-area. The Netherlands starts selected. Choose another country from the list.`}
        />
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#3f4651]">
        <li className="flex items-center gap-2"><span className="inline-block size-3 border border-[#d9d3c6] bg-[#efece6]" /> No figure</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 border border-[#d9d3c6] bg-white" /> Zero</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 bg-[#d9e7f1]" /> Above 0 and under 10%</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 bg-[#9fc3de]" /> 10% to under 20%</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 bg-[#4f8bb8]" /> 20% to under 30%</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 bg-[#1f5582]" /> 30% to under 45%</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 bg-[#0b2a4a]" /> 45% or more</li>
        <li className="flex items-center gap-2"><span className="inline-block size-3 border-2 border-[#c8461f] bg-white" /> Selected country</li>
      </ul>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed">
        {selected
          ? `${selected.area}: ${meta.label} ${selected[metric] == null ? "has no figure" : `${formatNumber(selected[metric] as number, 1)}% of generation`}. Wind and solar ${formatNumber(selected.windSolarShare ?? 0, 1)}%, gas ${formatNumber(selected.gasShare ?? 0, 1)}%, nuclear ${formatNumber(selected.nuclearShare ?? 0, 1)}%, coal ${formatNumber(selected.coalShare ?? 0, 1)}%.`
          : "Select a country."}{" "}
        Observation. Ember yearly file, last modified 1 December 2026, retrieved 13 December 2026. CC BY 4.0.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[#3f4651]">
        Equirectangular frame. Area is not true. Natural Earth 1:110m, public domain. Boundaries do not imply endorsement. Countries in the Ember extract with no shape at this scale stay in the table.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="inline-flex h-11 items-center border border-[#c5cad3] bg-white px-3 text-sm" aria-expanded={showTable} aria-label={`${showTable ? "Hide" : "Show"} table for the European power mix`} onClick={() => setShowTable((value) => !value)}>
          {showTable ? "Hide table" : "Show table"}
        </button>
        <button type="button" className="inline-flex h-11 items-center border border-[#c5cad3] bg-white px-3 text-sm" aria-label="Download CSV for the European power mix" onClick={downloadCsv}>
          Download CSV
        </button>
      </div>
      {showTable ? (
        <div className="mt-4 max-h-80 overflow-auto border border-[#e4e6ea]">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">European generation shares in 2025, Ember. Sorted by the selected share.</caption>
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-[#e4e6ea]">
                {["Country", "Wind and solar %", "Gas %", "Nuclear %", "Coal %"].map((cell) => (
                  <th key={cell} scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ranked.map((country) => (
                <tr key={country.iso3 ?? country.area} className="border-b border-[#e4e6ea]">
                  <th scope="row" className="px-3 py-2 font-normal whitespace-nowrap">
                    {country.area}
                  </th>
                  {[country.windSolarShare, country.gasShare, country.nuclearShare, country.coalShare].map((value, index) => (
                    <td key={index} className="px-3 py-2 tabular-nums">
                      {value == null ? "—" : formatNumber(value, 1)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
