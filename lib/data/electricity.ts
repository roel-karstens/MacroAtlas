import generationFile from "@/data/energy/cbs-generation.json";
import renewableFile from "@/data/energy/cbs-renewable.json";
import emberFile from "@/data/energy/ember-europe-2025.json";
import nlFile from "@/data/energy/energy-charts-nl.json";
import deFile from "@/data/energy/energy-charts-de-hourly.json";

export type GenerationRow = (typeof generationFile.rows)[number];
export type RenewableRow = (typeof renewableFile.rows)[number];
export type EmberCountry = (typeof emberFile.countries)[number];

const EVENT_START = "2026-12-03";
const EVENT_END = "2026-12-07";
const CHART_START = "2026-11-28";
const CHART_END = "2026-12-12";

function mean(values: number[]) {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function shareOf(part: number, total: number) {
  return (part / total) * 100;
}

export function generationByYear() {
  return generationFile.rows;
}

export function generationYear(year: number) {
  const row = generationFile.rows.find((item) => item.year === year);
  if (!row || row.total == null || row.wind == null || row.solar == null || row.fossil == null || row.gas == null || row.coal == null) {
    throw new Error(`CBS generation row ${year} is incomplete`);
  }
  return row;
}

export function renewableByYear() {
  return renewableFile.rows;
}

export function renewableYear(year: number) {
  const row = renewableFile.rows.find((item) => item.year === year);
  if (!row) throw new Error(`CBS renewable row ${year} is missing`);
  return row;
}

export const emberYear = emberFile.year;
export const emberEu = emberFile.eu;
export const emberCountries = emberFile.countries;

export function euMembers() {
  return emberFile.countries.filter((country) => country.euMember);
}

type Quarter = {
  t: string;
  wind: number | null;
  solar: number | null;
  gas: number | null;
  coal: number | null;
  nuclear: number | null;
  biomass: number | null;
  load: number | null;
};

function quarters(): Quarter[] {
  const { timestamps, windMw, solarMw, gasMw, coalMw, nuclearMw, biomassMw, loadMw } = nlFile;
  return timestamps.map((t, index) => ({
    t,
    wind: windMw[index],
    solar: solarMw[index],
    gas: gasMw[index],
    coal: coalMw[index],
    nuclear: nuclearMw[index],
    biomass: biomassMw[index],
    load: loadMw[index],
  }));
}

function complete(row: Quarter) {
  return (
    row.wind != null &&
    row.solar != null &&
    row.gas != null &&
    row.coal != null &&
    row.nuclear != null &&
    row.biomass != null &&
    row.load != null
  );
}

function hourKey(timestamp: string) {
  const match = timestamp.match(/^(\d{4}-\d{2}-\d{2}T\d{2}):\d{2}:\d{2}([+-]\d{2}:\d{2})$/);
  if (!match) throw new Error(`Bad timestamp ${timestamp}`);
  return `${match[1]}${match[2]}`;
}

export type HourRow = {
  t: string;
  windMw: number | null;
  solarMw: number | null;
  gasMw: number | null;
  coalMw: number | null;
  nuclearMw: number | null;
  biomassMw: number | null;
  loadMw: number | null;
  residualMw: number | null;
};

function averageHour(rows: Quarter[]): HourRow {
  const ready = rows.filter(complete);
  if (ready.length !== 4) {
    return {
      t: rows[0]?.t ?? "",
      windMw: null,
      solarMw: null,
      gasMw: null,
      coalMw: null,
      nuclearMw: null,
      biomassMw: null,
      loadMw: null,
      residualMw: null,
    };
  }
  const avg = (pick: (row: Quarter) => number) => mean(ready.map(pick)) as number;
  const wind = avg((row) => row.wind as number);
  const solar = avg((row) => row.solar as number);
  const load = avg((row) => row.load as number);
  return {
    t: ready[0].t.replace(/:\d{2}:\d{2}/, ":00:00"),
    windMw: wind,
    solarMw: solar,
    gasMw: avg((row) => row.gas as number),
    coalMw: avg((row) => row.coal as number),
    nuclearMw: avg((row) => row.nuclear as number),
    biomassMw: avg((row) => row.biomass as number),
    loadMw: load,
    residualMw: load - wind - solar,
  };
}

export function hourlyRows(): HourRow[] {
  const groups = new Map<string, Quarter[]>();
  for (const row of quarters()) {
    const key = hourKey(row.t);
    const list = groups.get(key);
    if (list) list.push(row);
    else groups.set(key, [row]);
  }
  return [...groups.keys()].sort().map((key) => averageHour(groups.get(key) ?? []));
}

function inDates(timestamp: string, start: string, end: string) {
  const day = timestamp.slice(0, 10);
  return day >= start && day <= end;
}

function meanField(rows: Quarter[], pick: (row: Quarter) => number | null) {
  const values: number[] = [];
  for (const row of rows) {
    if (!complete(row)) continue;
    const value = pick(row);
    if (value != null) values.push(value);
  }
  return mean(values);
}

export function electricityFacts() {
  const y2025 = generationYear(2025);
  const y2024 = generationYear(2024);
  const total = y2025.total as number;
  const renewable2025 = renewableYear(2025);
  const renewable2024 = renewableYear(2024);
  const all = quarters();
  const event = all.filter((row) => inDates(row.t, EVENT_START, EVENT_END));
  const gw = (value: number | null) => (value == null ? null : value / 1000);

  const hours = hourlyRows().filter((row) => row.residualMw != null);
  const ranked = [...hours].sort((a, b) => (b.residualMw as number) - (a.residualMw as number));
  const peak = ranked[0];
  const at500 = ranked[499];

  const quarterResiduals = all
    .filter(complete)
    .map((row) => (row.load as number) - (row.wind as number) - (row.solar as number))
    .sort((a, b) => b - a);

  const eventHours = hourlyRows().filter(
    (row) => row.residualMw != null && inDates(row.t, EVENT_START, EVENT_END),
  );
  const night = eventHours.filter((row) => Number(row.t.slice(11, 13)) < 6);
  const nightMin = night.reduce((best, row) => ((row.residualMw as number) < (best.residualMw as number) ? row : best));

  const deEvent = deFile.timestamps
    .map((t, index) => ({ t, ws: deFile.windSolarMw[index], gas: deFile.gasMw[index], load: deFile.loadMw[index] }))
    .filter((row) => inDates(row.t, EVENT_START, EVENT_END));

  return {
    cbs: {
      year: 2025,
      totalGwh: total,
      windSolarShare: shareOf((y2025.wind as number) + (y2025.solar as number), total),
      windShare: shareOf(y2025.wind as number, total),
      solarShare: shareOf(y2025.solar as number, total),
      fossilShare: shareOf(y2025.fossil as number, total),
      gasShare: shareOf(y2025.gas as number, total),
      coalShare: shareOf(y2025.coal as number, total),
      renewableGrossShare: shareOf(y2025.renewable as number, total),
      batteriesGwh: y2025.batteries,
      gasGwh: y2025.gas,
      coalGwh: y2025.coal,
      fossil2024Share: shareOf(y2024.fossil as number, y2024.total as number),
    },
    renewable: {
      normalisedMlnKwh: renewable2025.normalisedGrossMlnKwh,
      normalisedShare2025: renewable2025.normalisedShareOfConsumptionPct,
      normalisedShare2024: renewable2024.normalisedShareOfConsumptionPct,
      grossMlnKwh: renewable2025.grossMlnKwh,
      grossShareOfConsumption: renewable2025.grossShareOfConsumptionPct,
    },
    ember: {
      euWindSolar: emberFile.eu.windSolarShare,
      nlWindSolar: emberCountries.find((country) => country.iso3 === "NLD")?.windSolarShare ?? null,
      nlWind: emberCountries.find((country) => country.iso3 === "NLD")?.windShare ?? null,
      nlFossil: emberCountries.find((country) => country.iso3 === "NLD")?.fossilShare ?? null,
      nlGas: emberCountries.find((country) => country.iso3 === "NLD")?.gasShare ?? null,
    },
    nl: {
      quarters: all.length,
      quartersUsed: all.filter(complete).length,
      eventWindSolarGw: gw(meanField(event, (row) => (row.wind as number) + (row.solar as number))),
      eventGasGw: gw(meanField(event, (row) => row.gas)),
      eventCoalGw: gw(meanField(event, (row) => row.coal)),
      eventNuclearGw: gw(meanField(event, (row) => row.nuclear)),
      eventBiomassGw: gw(meanField(event, (row) => row.biomass)),
      eventLoadGw: gw(meanField(event, (row) => row.load)),
      eventResidualGw: gw(meanField(event, (row) => (row.load as number) - (row.wind as number) - (row.solar as number))),
      yearWindSolarGw: gw(meanField(all, (row) => (row.wind as number) + (row.solar as number))),
      yearGasGw: gw(meanField(all, (row) => row.gas)),
      yearResidualGw: gw(meanField(all, (row) => (row.load as number) - (row.wind as number) - (row.solar as number))),
      hourlyPeakGw: (peak.residualMw as number) / 1000,
      hourlyPeakAt: peak.t,
      hourlyAt500Gw: (at500.residualMw as number) / 1000,
      hourlyAt500At: at500.t,
      completeHours: ranked.length,
      quarterPeakGw: quarterResiduals[0] / 1000,
      quarterAt500HoursGw: quarterResiduals[1999] / 1000,
      nightMinGw: (nightMin.residualMw as number) / 1000,
      nightMinAt: nightMin.t,
    },
    de: {
      yearWindSolarGw: (mean(deFile.windSolarMw) as number) / 1000,
      yearGasGw: (mean(deFile.gasMw) as number) / 1000,
      yearResidualGw: (mean(deFile.loadMw.map((load, index) => load - deFile.windSolarMw[index])) as number) / 1000,
      eventWindSolarGw: (mean(deEvent.map((row) => row.ws)) as number) / 1000,
      eventGasGw: (mean(deEvent.map((row) => row.gas)) as number) / 1000,
      eventResidualGw: (mean(deEvent.map((row) => row.load - row.ws)) as number) / 1000,
      eventHours: deEvent.length,
    },
  };
}

export function chartHours() {
  return hourlyRows().filter((row) => inDates(row.t, CHART_START, CHART_END));
}

export function durationHours() {
  return hourlyRows()
    .filter((row) => row.residualMw != null)
    .sort((a, b) => (b.residualMw as number) - (a.residualMw as number));
}

export function electricityShortAnswer() {
  const facts = electricityFacts();
  return `On 3–7 December 2026, Dutch wind and solar averaged ${facts.nl.eventWindSolarGw?.toFixed(2)} GW and gas ${facts.nl.eventGasGw?.toFixed(2)} GW. The gap is firm, flexible capacity for days, not a flat block of average energy. Prices are cited, not graphed.`;
}

export const energyChartsMeta = {
  retrieved: nlFile.retrieved,
  license: nlFile.license,
  timezone: nlFile.timezone,
  generatedAt: nlFile.generatedAt,
  window: "2025-12-13T00:00:00+01:00 to 2026-12-12T23:45:00+01:00",
};

export const germanMeta = {
  retrieved: deFile.retrieved,
  license: deFile.license,
  timezone: deFile.timezone,
  resolution: deFile.resolution,
};
