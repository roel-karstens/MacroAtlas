import { BaseloadChart, DunkelflauteChart, DurationChart, GenerationMixChart } from "@/components/electricity-charts";
import { citedDayAhead } from "@/lib/data/cited-day-ahead";
import { chartHours, durationHours, electricityFacts, generationByYear, renewableByYear, shareOf, type HourRow } from "@/lib/data/electricity";
import { sources } from "@/lib/content/sources";
import { formatNumber } from "@/lib/format";

const methodSourceIds = [
  "cbs-86266",
  "cbs-82610",
  "cbs-renewable-summary-2025",
  "energy-charts-public-power",
  "energy-charts-day-ahead-not-shown",
  "cbs-data-centres-2025",
  "tennet-mvz-2026",
  "nl-capacity-mechanism-2026",
  "eu-electricity-market-design-2024",
  "iea-batteries-2026",
  "tennet-norned",
  "entsoe-eraa-2025",
];

function gw(value: number | null) {
  return value == null ? null : value / 1000;
}

function toPoint(row: HourRow) {
  return {
    t: row.t,
    windGw: gw(row.windMw),
    solarGw: gw(row.solarMw),
    gasGw: gw(row.gasMw),
    coalGw: gw(row.coalMw),
    nuclearGw: gw(row.nuclearMw),
    biomassGw: gw(row.biomassMw),
    loadGw: gw(row.loadMw),
    residualGw: gw(row.residualMw),
  };
}

function one(value: number | null | undefined, digits = 2) {
  if (value == null) return "—";
  return formatNumber(value, digits);
}

const solutionRows: { option: string; duration: string; cost: string; co2: string; scale: string; label: string }[] = [
  {
    option: "Gas plant, peak and mid-merit",
    duration: "Observed at 9.73 GW through the five days. It can stay on when wind and solar cannot.",
    cost: "Fewer running hours weaken the energy-market case. A capacity mechanism would pay for availability on top of energy income. No euro-per-kilowatt is stated.",
    co2: "Burning gas emits CO2. The government letter lets gas in, including with CCS, and keeps coal out. No gram-per-kWh factor is quoted.",
    scale: "Official scenario: dispatchable capacity falls, and part of the gas fleet may not stay viable.",
    label: "Observation for the week. Official scenario for the outlook.",
  },
  {
    option: "Batteries",
    duration: "IEA: most new projects still cluster around two hours; more reach four. Projects commissioned in 2025 averaged about three hours. CBS 2025: 753 MW and 315 GWh in the year.",
    cost: "IEA: global battery costs fell by more than 90% from 2010 to 2025. That is not a Dutch contract price.",
    co2: "No stack emission is stated. A lifecycle factor was not retrieved.",
    scale: "In TenneT’s scenarios, batteries do not replace the loss of dispatchable plant in a long shortage.",
    label: "Observation for duration and the Dutch stock. Official scenario for adequacy.",
  },
  {
    option: "Demand response",
    duration: "The government letter says it can cut use when wind and sun are low. It does not describe a multi-day store.",
    cost: "No euro figure in the sources used. A capacity payment could cover fixed costs, as for a plant.",
    co2: "It moves demand. It does not itself burn a fuel. No factor was retrieved.",
    scale: "Glasshouses and part of industry already respond. Data centres and inflexible industry have little room. Not enough on its own.",
    label: "Official assessment.",
  },
  {
    option: "Interconnection",
    duration: "A cable delivers power in the hour, if the other side has surplus. It does not store the five days.",
    cost: "NorNed’s operating cost is not stated. LionLink is named, without a megawatt figure.",
    co2: "It depends on what the neighbour is burning. No single factor.",
    scale: "NorNed is 700 MW. Dutch residual load in the five days averaged 14.4 GW. TenneT’s scenarios also show shortages in Belgium, Germany and Denmark.",
    label: "Observation, plus an official scenario.",
  },
  {
    option: "Hydrogen-ready plant, and other long stores",
    duration: "TenneT counts a converted gas plant at the same capacity, whatever the fuel. It expects little hydrogen to be burned, because hydrogen is relatively expensive. A duration in days is not stated.",
    cost: "The high price of hydrogen is the reason TenneT gives. No euro price is copied.",
    co2: "The letter allows hydrogen and biomass plants, with CCS or BECCS. Coal is excluded. No factor.",
    scale: "Norwegian hydropower reaches the Netherlands through the 700 MW NorNed cable. This edition does not state a Norwegian pumped-storage capacity.",
    label: "Official scenario assumption. Several cells are deliberately empty of numbers.",
  },
  {
    option: "Nuclear and other firm low-carbon plant",
    duration: "Observed output in the five days was 0.48 GW, including the nights. A cost at a few hundred hours a year is not stated.",
    cost: "Not stated. The letter lists nuclear fuel rods as a physical requirement, not as a price.",
    co2: "No gram factor was retrieved.",
    scale: "Nuclear was 2.9% of Dutch gross generation in 2025. It is not the size of the 14 GW residual.",
    label: "Observation. The low-utilisation cost is omitted.",
  },
  {
    option: "More wind and solar",
    duration: "In the five days they averaged 0.63 GW. More of the same weather does not generate in those hours.",
    cost: "No build cost is stated. The letter says wind and solar cut the running hours of gas plants.",
    co2: "They are the low-carbon volume in the annual mix. They were not the volume in the week.",
    scale: "TenneT: growth of solar, wind, batteries and demand response does not offset the loss of dispatchable capacity in the scenarios.",
    label: "Observation for the week. Official scenario for adequacy.",
  },
];

export function ElectricityFigure({ sectionId }: { sectionId: string }) {
  if (sectionId === "happened") {
    const renewable = new Map(renewableByYear().map((row) => [row.year, row.normalisedShareOfConsumptionPct]));
    const rows = generationByYear().map((row) => {
      const total = row.total ?? 0;
      const part = (value: number | null) => (value == null || !(total > 0) ? 0 : shareOf(value, total));
      return {
        year: row.year,
        status: row.status === "revised-provisional" ? "Revised provisional" : "Final",
        wind: part(row.wind),
        solar: part(row.solar),
        gas: part(row.gas),
        coal: part(row.coal),
        fossil: part(row.fossil),
        renewable: part(row.renewable),
        nuclear: row.nuclear == null ? null : part(row.nuclear),
        biomass: row.biomass == null ? null : part(row.biomass),
        totalGwh: total,
        renewableShareOfConsumption: renewable.get(row.year) ?? null,
      };
    });
    const hours = chartHours().map(toPoint);
    const facts = electricityFacts();
    return (
      <>
        <GenerationMixChart rows={rows} />
        <DunkelflauteChart
          hours={hours}
          caption={`Observation. Hourly means of Energy-Charts public net generation and load. Coal averaged ${one(facts.nl.eventCoalGw)} GW in the shaded days, nuclear ${one(facts.nl.eventNuclearGw)} GW, biomass ${one(facts.nl.eventBiomassGw)} GW. Those three are in the table, not on the lines. A blank hour is a missing quarter, not zero.`}
        />
      </>
    );
  }

  if (sectionId === "capacity") {
    const hours = chartHours().map(toPoint);
    const observed = hours.map((hour) => hour.residualGw).filter((value): value is number => value != null);
    const flat = observed.reduce((sum, value) => sum + value, 0) / observed.length;
    const facts = electricityFacts();
    const at = (dayHour: string) => hours.find((hour) => hour.t.startsWith(dayHour));
    const points = durationHours().map((row, index) => ({
      rank: index + 1,
      gw: (row.residualMw as number) / 1000,
      t: row.t,
    }));
    const gap = facts.nl.quarterPeakGw - facts.nl.quarterAt500HoursGw;
    return (
      <>
        <BaseloadChart
          hours={hours}
          flatGw={flat}
          caption={`The solid line is observed residual load. The dashed line is illustrative: the mean of the observed hours on this chart, ${one(flat, 1)} GW. On 7 December the hourly residual was ${one(at("2026-12-07T15:")?.residualGw, 1)} GW at 15:00 and ${one(at("2026-12-07T17:")?.residualGw, 1)} GW at 17:00. The lowest night hour in the five days was ${one(facts.nl.nightMinGw)} GW.`}
        />
        <DurationChart
          points={points}
          caption={`Observation, derived. ${formatNumber(facts.nl.completeHours, 0)} complete hours. The highest is ${one(facts.nl.hourlyPeakGw)} GW at ${facts.nl.hourlyPeakAt}. The 500th-highest hour is ${one(facts.nl.hourlyAt500Gw)} GW. The gap is ${one((facts.nl.hourlyPeakGw ?? 0) - (facts.nl.hourlyAt500Gw ?? 0))} GW, so the top slice is under 500 hours. Counted in quarter-hours, the gap at 500 hours is ${one(gap)} GW. The horizontal axis is the rank, highest first.`}
        />
      </>
    );
  }

  if (sectionId === "solutions") {
    return (
      <div className="mt-6 min-w-0 max-w-full overflow-x-auto border border-[#e4e6ea]">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <caption className="px-3 py-3 text-left text-sm leading-relaxed text-[#3f4651]">
            Comparison of ways to cover a dunkelflaute. Each cell is tied to a source in the method section, or it says the number was not retrieved. The €300–600 million illustration is the government letter’s, not a tariff.
          </caption>
          <thead className="bg-white">
            <tr className="border-b border-[#e4e6ea]">
              {["Option", "Duration", "Cost structure", "CO2", "Scale", "Label"].map((cell) => (
                <th key={cell} scope="col" className="px-3 py-2 align-bottom font-medium">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {solutionRows.map((row) => (
              <tr key={row.option} className="border-b border-[#e4e6ea]">
                <th scope="row" className="px-3 py-3 align-top font-medium">
                  {row.option}
                </th>
                <td className="px-3 py-3 align-top">{row.duration}</td>
                <td className="px-3 py-3 align-top">{row.cost}</td>
                <td className="px-3 py-3 align-top">{row.co2}</td>
                <td className="px-3 py-3 align-top">{row.scale}</td>
                <td className="px-3 py-3 align-top">{row.label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (sectionId === "method") {
    const used = methodSourceIds.map((id) => sources.find((source) => source.id === id)).filter((source) => source != null);
    return (
      <details className="mt-4 border border-[#d9d3c6] p-4">
        <summary className="cursor-pointer text-base font-medium">Retrieval dates and licences</summary>
        <ul className="mt-4 space-y-4">
          {used.map((source) => (
            <li key={source.id} className="text-sm leading-relaxed">
              <a className="underline underline-offset-4" href={`/sources#${source.id}`}>
                {source.title}
              </a>
              <span className="text-[#3f4651]">
                {" "}
                · {source.publisher} · retrieved {source.retrieved}. {source.rights}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-[#3f4651]">
          Cited day-ahead facts, not a series: Netherlands {citedDayAhead.nlQuarter.start}, €{formatNumber(citedDayAhead.nlQuarter.eurPerMwh, 2)}/MWh; DK1 the same quarter, €{formatNumber(citedDayAhead.dk1SameQuarter.eurPerMwh, 2)}/MWh; highest Netherlands quarter {citedDayAhead.nlHighestQuarter.start}, €{formatNumber(citedDayAhead.nlHighestQuarter.eurPerMwh, 2)}/MWh. {citedDayAhead.hoursAbove500} of {citedDayAhead.hoursInEvent} hourly means were above €500/MWh.
        </p>
      </details>
    );
  }

  return null;
}
