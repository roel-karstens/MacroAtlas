import Link from "next/link";
import { CbsDeliveryChart } from "@/components/cbs-delivery-chart";
import { ElectricityCharts, InferenceCostChart, TokenMixCalculator } from "@/components/digital-charts";
import { IllustrativeGrowthChart } from "@/components/illustrative-growth-chart";
import { TextLink } from "@/components/editorial";
import { SystemMap } from "@/components/system-map";
import { digitalIndicators } from "@/lib/content/digital-indicators";
import { sourceById } from "@/lib/content/sources";
import { topicById } from "@/lib/content/topics";
import { cbsSideActivityGwh, cbsSizeYears, classSumGwh } from "@/lib/data/cbs-datacenters";
import { grossMarginFilings } from "@/lib/data/gross-margins";
import { formatNumber } from "@/lib/format";

const aliases: Record<string, string[]> = {
  overview: ["data-centers"],
  system: ["networks"],
  value: ["chips"],
  dynamics: ["capabilities"],
  indicators: ["activity"],
};

export function DigitalHub() {
  const topic = topicById("digital-infrastructure");
  if (!topic) return null;
  const latest = cbsSizeYears[cbsSizeYears.length - 1];
  const previous = cbsSizeYears[cbsSizeYears.length - 2];

  return (
    <div className="mt-10">
      <nav aria-label="On this page" className="max-w-3xl">
        <ol className="space-y-1 text-sm">
          {topic.sections.map((section, index) => (
            <li key={section.id}>
              <a className="underline-offset-4 hover:underline" href={`#${section.id}`}>
                {index + 1}. {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-10 space-y-12">
        {topic.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 border-t border-[#e4e6ea] pt-8">
            {(aliases[section.id] ?? []).map((alias) => (
              <span key={alias} id={alias} className="sr-only">
                {alias}
              </span>
            ))}
            <p className="text-sm text-[#3f4651]">{section.kicker}</p>
            <h2 className="mt-2 max-w-3xl font-display text-4xl leading-none font-semibold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-3xl leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.id === "overview" ? <OverviewEvidence latestTotal={latest.reportedTotalGwh} previousTotal={previous.reportedTotalGwh} classSum={classSumGwh(latest)} /> : null}
            {section.id === "system" ? (
              <div className="mt-6">
                <SystemMap />
              </div>
            ) : null}
            {section.id === "value" ? <MarginTable /> : null}
            {section.id === "dynamics" ? (
              <div className="mt-6 max-w-3xl">
                <InferenceCostChart />
                <TokenMixCalculator />
              </div>
            ) : null}
            {section.id === "outlook" ? (
              <div className="mt-6 max-w-3xl space-y-8">
                <ElectricityCharts />
                <IllustrativeGrowthChart />
              </div>
            ) : null}
            {section.id === "indicators" ? <IndicatorTable /> : null}
            {section.links && section.links.length > 0 ? (
              <ul className="mt-4 space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <TextLink href={link.href}>{link.label}</TextLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </div>
  );
}

function OverviewEvidence({
  latestTotal,
  previousTotal,
  classSum,
}: {
  latestTotal: number;
  previousTotal: number;
  classSum: number;
}) {
  return (
    <div className="mt-6 max-w-3xl">
      <ol className="space-y-5">
        <li>
          <p className="text-sm font-medium">Observation, provisional for 2025</p>
          <p className="mt-1 leading-relaxed">
            Statistics Netherlands, 18 November 2026, CC BY 4.0. Electricity delivered to Dutch data centres whose main activity is the data centre was {formatNumber(latestTotal, 0)} GWh in 2025. The news release states that this was 5.0 percent of national electricity consumption, against 4.6 percent in 2024, and that deliveries rose 12 percent from 2024. The workbook prints the shares as 5.02 percent and 4.55 percent, and the totals as {formatNumber(latestTotal, 0)} GWh and {formatNumber(previousTotal, 0)} GWh. The news release says about 50 large sites, each taking at least 10 GWh a year, account for more than 90 percent. The workbook counts connections in that class, rounded to a multiple of five, and prints 50 for 2025. One firm can have more than one connection. The Netherlands has the second-highest share in the EU on CBS’s 2024 comparison. The size classes in 2025 sum to {formatNumber(classSum, 0)} GWh. CBS notes that rounding can leave the total off the sum of the parts.
          </p>
        </li>
        <li>
          <p className="text-sm font-medium">Observation. Licence unknown.</p>
          <p className="mt-1 leading-relaxed">
            Netbeheer Nederland,{" "}
            <a className="underline underline-offset-4" href="https://www.netbeheernederland.nl/feiten-en-cijfers">
              Feiten en cijfers
            </a>
            , read 13 December 2026. 15,498 businesses were waiting for offtake grid capacity in mid-2026. The page defines these as unique applications for a new or heavier large-user connection that had not yet been granted. The figure is cited with that link. The underlying dataset is not redistributed, and no licence is stated here. How many of the 15,498 are data centres is not stated.
          </p>
        </li>
        <li>
          <p className="text-sm font-medium">2024 is an estimate. 2030 is an official scenario.</p>
          <p className="mt-1 leading-relaxed">
            IEA, Energy and AI, CC BY 4.0. Data centres used around 415 TWh in 2024. In the base case they use around 945 TWh in 2030. The 2024 figure is the IEA’s estimate. The 2030 figure is a scenario, not a Dutch forecast and not a meter reading.
          </p>
        </li>
      </ol>
      <div className="mt-8">
        <CbsDeliveryChart />
      </div>
      <details className="mt-6 border border-[#e4e6ea] p-4">
        <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">How the CBS figure is built</summary>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#3f4651]">
          <p>
            The chart uses main-activity deliveries. Sites where the data centre is not the main activity, such as a hospital or a university, are a separate CBS estimate: {cbsSideActivityGwh.year2025} GWh in 2025 and {cbsSideActivityGwh.year2024} GWh in 2024. CBS builds that estimate from a 500 kW floor, 8,766 full-load hours and an average power-usage effectiveness of 1.25 among sites that reported to the Netherlands Enterprise Agency. That estimate is not in the {formatNumber(latestTotal, 0)} and not in the chart.
          </p>
          <p>
            The workbook says the uncertain edge of the population is the smaller centres. Counts of connections are rounded to multiples of five so a single firm is not disclosed, and one firm can have several connections. Fifty connections in 2025 is that rounded count for the class of at least 10 GWh. It is not a verified count of fifty buildings. The column header is “at least 10 GWh”. A note in the workbook also says “greater than 10 GWh”.
          </p>
          <p>
            Deliveries are not net consumption. After on-site solar and electricity returned to the grid, the workbook’s net consumption for main-activity sites is 5,666 GWh in 2025, provisional, against 5,664 GWh delivered. Physical capacity and contract capacity, both in counts of connections from 2023, are a different unit and are not plotted. An earlier CBS news item put 2024 near 5,100 GWh. This page uses the 18 November 2026 workbook, which prints 5,060 GWh.
          </p>
        </div>
      </details>
    </div>
  );
}

function MarginTable() {
  return (
    <div className="mt-6 max-w-3xl">
      <div className="overflow-x-auto border border-[#e4e6ea]">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Reported gross margins from company filings, and the gaps left open</caption>
          <thead>
            <tr className="border-b border-[#e4e6ea]">
              <th className="px-3 py-2 font-medium">Company</th>
              <th className="px-3 py-2 font-medium">Period</th>
              <th className="px-3 py-2 font-medium">Gross margin</th>
              <th className="px-3 py-2 font-medium">Label</th>
              <th className="px-3 py-2 font-medium">Filing</th>
            </tr>
          </thead>
          <tbody>
            {grossMarginFilings.map((row) => {
              const source = sourceById(row.sourceId);
              return (
                <tr key={row.id} className="border-b border-[#e4e6ea]">
                  <th scope="row" className="px-3 py-2 font-normal">{row.company}</th>
                  <td className="px-3 py-2">{row.period}</td>
                  <td className="px-3 py-2 tabular-nums">{formatNumber(row.printedPercent, row.printedPercent % 1 === 0 ? 0 : 1)}%</td>
                  <td className="px-3 py-2">Observation. {row.standard}.</td>
                  <td className="px-3 py-2">
                    {source ? (
                      <a className="underline underline-offset-4" href={source.url}>
                        Primary filing
                      </a>
                    ) : null}
                  </td>
                </tr>
              );
            })}
            <tr className="border-b border-[#e4e6ea]">
              <th scope="row" className="px-3 py-2 font-normal">Data-centre operators</th>
              <td className="px-3 py-2">Not sourced</td>
              <td className="px-3 py-2">Not sourced</td>
              <td className="px-3 py-2">Missing</td>
              <td className="px-3 py-2">No filing selected</td>
            </tr>
            <tr>
              <th scope="row" className="px-3 py-2 font-normal">Regulated grid return</th>
              <td className="px-3 py-2">Not sourced</td>
              <td className="px-3 py-2">Not sourced</td>
              <td className="px-3 py-2">Missing. No ACM WACC is quoted.</td>
              <td className="px-3 py-2">No decision selected</td>
            </tr>
          </tbody>
        </table>
      </div>
      <details className="mt-4 border border-[#e4e6ea] p-4">
        <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">How the percentages were checked</summary>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">
          {grossMarginFilings.map((row) => (
            <p key={row.id}>
              {row.company}. {row.printedHow} {row.lineRatioNote}
            </p>
          ))}
          <p>The three margins use different accounting standards. They are not comparable with each other, and none of them is a Dutch data-centre operator’s margin or a regulated grid return.</p>
        </div>
      </details>
    </div>
  );
}

function IndicatorTable() {
  return (
    <div className="mt-6 overflow-x-auto border border-[#e4e6ea]">
      <table className="w-full min-w-[52rem] text-left text-sm">
        <caption className="sr-only">Indicators for digital infrastructure, including the ones this edition does not have</caption>
        <thead>
          <tr className="border-b border-[#e4e6ea]">
            <th className="px-3 py-2 font-medium">Indicator</th>
            <th className="px-3 py-2 font-medium">Unit</th>
            <th className="px-3 py-2 font-medium">Frequency</th>
            <th className="px-3 py-2 font-medium">Source</th>
            <th className="px-3 py-2 font-medium">Licence</th>
            <th className="px-3 py-2 font-medium">Label</th>
            <th className="px-3 py-2 font-medium">Why it matters</th>
          </tr>
        </thead>
        <tbody>
          {digitalIndicators.map((indicator) => {
            const source = indicator.sourceId ? sourceById(indicator.sourceId) : undefined;
            return (
              <tr key={indicator.id} className="border-b border-[#e4e6ea] align-top">
                <th scope="row" className="px-3 py-2 font-normal">
                  {indicator.name}
                  <span className="mt-1 block text-[#3f4651]">{indicator.value}</span>
                </th>
                <td className="px-3 py-2">{indicator.unit}</td>
                <td className="px-3 py-2">{indicator.frequency}</td>
                <td className="px-3 py-2">
                  {source ? (
                    <Link href={`/sources#${source.id}`} className="underline underline-offset-4">
                      {source.publisher}
                    </Link>
                  ) : (
                    "None"
                  )}
                </td>
                <td className="px-3 py-2">{indicator.licence}</td>
                <td className="px-3 py-2">{indicator.label}</td>
                <td className="px-3 py-2">{indicator.why}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
