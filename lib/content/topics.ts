import type { ContentLink } from "@/lib/content/articles";

export type TopicSection = {
  id: string;
  kicker: string;
  heading: string;
  paragraphs: string[];
  links?: ContentLink[];
};

export type Topic = {
  id: "energy" | "rates-inflation" | "digital-infrastructure" | "food-agriculture";
  title: string;
  navLabel: string;
  kicker: string;
  deck: string;
  /** A few sentences on why the theme matters. The theme page shows this, then the articles. */
  intro: string[];
  sections: TopicSection[];
};

export const topics: Topic[] = [
  {
    id: "energy",
    title: "Energy",
    navLabel: "Energy",
    kicker: "Oil",
    deck: "The oil chain, from the Gulf to a margin, and the week Dutch wind and sun dropped.",
    intro: [
      "Oil runs from the Gulf to an operating margin. A separate essay follows the week Dutch wind and sun dropped.",
      "The oil articles separate a ship, a tonne and a barrel. The calculator uses a price you type. It does not read a price off the map.",
    ],
    sections: [
      {
        id: "understand",
        kicker: "Understand",
        heading: "A barrel is a physical object before it is a price",
        paragraphs: [
          "This topic follows crude and related liquids through production, processing, transport, storage, and use. The worked geography is the Persian Gulf and the Gulf of Oman approach, because that is where the Hormuz passage sits. The question is not “what will Brent do”. It is which count you are looking at, who is unhedged, and which assumptions would make the story fail.",
        ],
        links: [
          { href: "/topics/energy/the-hormuz-question", label: "Read the Hormuz question" },
          { href: "/topics/digital-infrastructure", label: "Digital infrastructure" },
        ],
      },
      {
        id: "explore",
        kicker: "Explore",
        heading: "The atlas is this topic, drawn",
        paragraphs: [
          "The atlas uses the same place and connection records as the oil articles. Terminals, pipeline endpoints, and the Hormuz corridor can be filtered and selected. Capacities and flows are blank on purpose. The coastline is Natural Earth, clipped and simplified. It is not a chart for navigation, and there is no live traffic. The same page colours European countries by the 2025 share of generation from wind and solar, gas, nuclear, or coal. The Netherlands is selected when that layer opens.",
        ],
        links: [
          { href: "/atlas#gulf", label: "Open the Gulf places" },
          { href: "/atlas#power", label: "Open the European power mix" },
        ],
      },
      {
        id: "track",
        kicker: "Track",
        heading: "One observed benchmark",
        paragraphs: [
          "The Pink Sheet Brent column is not plotted. The workbook cites Bloomberg, EIG, OPEC and the World Bank, and the license for that column is unconfirmed. No replacement price series is shown. The oil model does not read a price from a chart. You type the change.",
        ],
      },
      {
        id: "research",
        kicker: "Research",
        heading: "The essays",
        paragraphs: [
          "The Hormuz question separates vessel passage, tonnage, and estimated oil volume, and lists what would invalidate a direct jump to price. From barrel to margin walks the same places into the operating-profit identity, with a numerical example that matches the tests. Dunkelflaute is the electricity essay: the week of 3–7 December 2026, and what can cover a shortage that lasts days rather than hours.",
        ],
      },
      {
        id: "model",
        kicker: "Model",
        heading: "Type the price. Do not infer it.",
        paragraphs: [
          "The oil exposure model takes a horizon, a price change, an unhedged barrel position, a pass-through factor, an exchange rate, and extra costs. It returns a change in operating profit. Positive barrels are a net producer. Negative barrels are a net consumer.",
        ],
        links: [{ href: "/models/oil-exposure", label: "Open the oil model" }],
      },
      {
        id: "challenge",
        kicker: "Challenge",
        heading: "Spare capacity, stocks, delay, and hedges",
        paragraphs: [
          "A bypass with real spare capacity, a stock draw, or a demand response can offset a lost flow. A delay can raise costs without destroying the barrel. Hedges mean the unhedged volume is smaller than production. None of those offsets is estimated in this edition. The way to challenge the thesis is to bring a sourced number, or to refuse the price scenario until you have one.",
        ],
        links: [{ href: "/topics/energy/the-hormuz-question#what-could-invalidate", label: "Read the invalidation section" }],
      },
    ],
  },
  {
    id: "rates-inflation",
    title: "Rates and inflation",
    navLabel: "Rates & inflation",
    kicker: "Bond yields",
    deck: "A limited file: one explainer, and a sensitivity calculator. No plotted yield series.",
    intro: [
      "A yield you type changes a bond price by a formula you can check. Inflation matters once you have decided what it does to that yield.",
      "This edition does not plot a consumer-price series, and it does not plot the ECB 10-year yield. The calculator starts from an illustrative 3 percent.",
    ],
    sections: [
      {
        id: "understand",
        kicker: "Understand",
        heading: "What does a yield you type do to a bond price?",
        paragraphs: [
          "Inflation matters for bonds because it is one reason yields move, not because a policy announcement is itself the market yield. This edition does not publish a consumer-price series and does not convert an inflation guess into a yield. The ECB euro-area 10-year series is not plotted. The calculator uses a yield you type. The opening example is 3 percent, labelled as an illustration, not a market print.",
        ],
      },
      {
        id: "explore",
        kicker: "Explore",
        heading: "There is no rates atlas",
        paragraphs: [
          "The atlas in this edition is the Gulf oil map. Yields do not have a geography here. The thing to explore is the definition of the series: euro area 10-year government benchmark bond yield, monthly, percent per annum, from the ECB, distinct from the policy rate.",
        ],
        links: [{ href: "/sources#ecb-ea-10y", label: "Open the series note" }],
      },
      {
        id: "track",
        kicker: "Track",
        heading: "The benchmark yield we actually retrieved",
        paragraphs: [
          "The ECB euro area 10-year benchmark yield is not plotted. The series source is ECB/FINANCIAL PROVIDERS, and the third-party exception is not closed. No replacement yield is shown. The calculator uses an illustrative starting yield of 3 percent, not a market print.",
        ],
      },
      {
        id: "research",
        kicker: "Research",
        heading: "One explainer",
        paragraphs: [
          "When yields move walks through modified duration, the minus 7 percent case, convexity scaling, simple carry, and the list of things the approximation ignores.",
        ],
        links: [{ href: "/topics/rates-inflation/when-yields-move", label: "Read when yields move" }],
      },
      {
        id: "model",
        kicker: "Model",
        heading: "A scenario, not a quote",
        paragraphs: [
          "You set the starting yield, modified duration, the shift in basis points or percentage points, the horizon, costs, and optional convexity. The page recomputes the duration effect, the price effect, carry, and a total-return sketch. Defaults are an example. They are not the latest print.",
        ],
        links: [{ href: "/models/bond-sensitivity", label: "Open the bond model" }],
      },
      {
        id: "challenge",
        kicker: "Challenge",
        heading: "Where the sketch fails",
        paragraphs: [
          "Large moves, the wrong convexity units, a Macaulay number used as modified duration, a credit spread ignored, or a policy rate typed in as the yield. Any of those breaks the interpretation even when the arithmetic is internally consistent.",
        ],
        links: [
          { href: "/topics/rates-inflation/when-yields-move#limits", label: "Read the limits" },
          { href: "/topics/digital-infrastructure", label: "Digital infrastructure: power, chips and the grid" },
        ],
      },
    ],
  },
  {
    id: "digital-infrastructure",
    title: "Digital infrastructure",
    navLabel: "Digital infrastructure",
    kicker: "The question",
    deck: "Computing now runs into electricity and into the wait for a grid connection. The Netherlands is the worked example.",
    intro: [
      "Computing now runs into electricity and into the wait for a grid connection. The Netherlands is where that constraint shows up in the statistics.",
      "One article asks whether the grid can keep up. The other keeps the units apart: orders, wafers, capacity and energy.",
    ],
    sections: [
      {
        id: "overview",
        kicker: "Overview",
        heading: "Can the grid keep up with computing?",
        paragraphs: [
          "Computing now grows as fast as power and grid connections allow. The Netherlands shows it early. That is an interpretation of the records below. It is not a forecast.",
          "Three records sit under the sentence. A national delivery, a queue for grid capacity, and a global scenario. They do not say which project will be built. Capacity is still not utilisation, and neither is energy.",
        ],
      },
      {
        id: "system",
        kicker: "System",
        heading: "How the chain fits together",
        paragraphs: [
          "The drawing is a schematic of roles. A solid line is a physical link or a money link. Cause and policy are dashed, and they stay off until you switch them on. Nothing on the drawing is a measured flow of electrons, wafers, or euros.",
          "Select a node, or press Enter on it. The panel states the role, what goes in, what comes out, one indicator, and the Dutch anchor. Escape closes the panel.",
        ],
      },
      {
        id: "value",
        kicker: "Value capture",
        heading: "Who earns what",
        paragraphs: [
          "Gross margin is what a filing prints: revenue minus the cost of revenue, as a share of revenue. It is not an order book, not a wafer count, and not the return a Dutch data-centre operator earns. The table has three printed margins. It has no market sizes. The last two rows are gaps.",
        ],
      },
      {
        id: "dynamics",
        kicker: "Dynamics",
        heading: "Why it is changing",
        paragraphs: [
          "Demand, the price of a fixed test, the density of a rack, the queue, and the rules do different work.",
          "Demand is the IEA path: about 415 TWh in 2024, an estimate, and about 945 TWh in 2030 in the base case, an official scenario. The chart is in the outlook.",
          "Efficiency is the published price of passing one fixed test. A lower token price is not a lower electricity bill for a Dutch hall.",
          "Power density is missing. There is no Dutch figure here in kilowatts per rack or watts per square metre. Nameplate megawatts remain a capacity, not energy.",
          "The mid-2026 offtake queue is 15,498 businesses. The share that belongs to data centres is unknown, so the queue is a constraint on connections, not a measure of computing.",
          "Draft cabinet decision of 10 June 2022 limiting hyperscale data centres to two areas; current legal status not verified. The EU energy-efficiency directive requires reporting from halls with installed IT power of at least 500 kW. CBS describes a Dutch reporting duty that follows that article. This page does not copy those reports.",
        ],
        links: [
          { href: "/topics/digital-infrastructure/the-physical-digital-chain", label: "What physically limits computing" },
        ],
      },
      {
        id: "economy",
        kicker: "Wider economy",
        heading: "Who else is affected",
        paragraphs: [
          "A hall buys power, borrows to build, and takes land, water and a place in a queue that other businesses are also standing in.",
          "Electricity demand and the price of power are the energy question. The fuel mix behind a Dutch data-centre kilowatt-hour is not on this page.",
          "Financing a multi-year hall is a yield you type. The bond sketch is that calculation. Rates and inflation is the page that says what the yield is and is not.",
          "Space, water and residual heat are not quantified here. Congestion is. The 15,498 businesses waiting for offtake capacity include firms that are not data centres. A data centre that takes a connection is a connection those other firms do not get yet. The data-centre share of the queue is unknown.",
        ],
        links: [
          { href: "/topics/energy", label: "What power do Dutch data centres run on?" },
          { href: "/models/bond-sensitivity", label: "Bond sensitivity, a financing sketch" },
          { href: "/topics/rates-inflation", label: "Rates and inflation" },
        ],
      },
      {
        id: "outlook",
        kicker: "Outlook",
        heading: "What is projected, and what is not",
        paragraphs: [
          "The world chart is the IEA’s scenarios. The United States chart is the LBNL range. Both are official scenarios, or estimates where the source says so. The Netherlands has no official forecast in the sources this page uses. CBS publishes the history and marks 2025 as provisional.",
          "The slider applies a growth rate you choose to the 2025 CBS total of 5,664 GWh and carries it five years. The label on the chart says what that mark is. It is not a forecast.",
        ],
      },
      {
        id: "indicators",
        kicker: "Indicators",
        heading: "What to watch",
        paragraphs: [
          "A figure stays only if the unit, the date, the source and the label are visible. Observation, estimate, official scenario and illustrative are different claims. Rows with no number are on the list so the absence is visible. Activity and traffic are missing. Memory prices are missing.",
        ],
        links: [{ href: "/methodology", label: "How observed, estimate and scenario are labelled" }],
      },
    ],
  },
  {
    id: "food-agriculture",
    title: "Food and agriculture",
    navLabel: "Food & agriculture",
    kicker: "From a cargo price to a receipt",
    deck: "Why food gets more expensive, and why the grocery bill does not fall just because a world price does.",
    intro: [
      "A world commodity price and a grocery bill are different objects. One can fall while the other stays high.",
      "The articles keep an eight-month commodity table, euro-area shop prices, and the geography of wheat exports in separate pieces.",
    ],
    sections: [
      {
        id: "observed",
        kicker: "Observed",
        heading: "Two prices, two axes",
        paragraphs: [
          "The table is the world commodity index, eight months, 2014–2016 = 100. The charts are euro-area shop prices, 2015 = 100, and the annual rates Eurostat publishes. A euro-area index is not a Dutch receipt. The two are not drawn as one line.",
        ],
        links: [
          { href: "/topics/food-agriculture/why-the-grocery-bill-lags", label: "Why the grocery bill does not fall" },
          { href: "/topics/food-agriculture/where-wheat-comes-from", label: "Where the world’s wheat comes from" },
        ],
      },
      {
        id: "mechanisms",
        kicker: "Mechanisms",
        heading: "The path is physical, and it is not a flow diagram",
        paragraphs: [
          "Read any shock in one order: where it is grown, what can be exported, which route and which importers, what can absorb it, then the bill. A drought, an export ban, an energy-cost shock, a closed route, and a war each open a different question. The tonnes for wheat, maize, and sunflower are on the atlas and on the wheat question, not on this hub. The buttons themselves are not a dataset. The Black Sea corridor of 2022–2023 is context for that wheat question, not the frame of the whole topic.",
        ],
        links: [
          { href: "/topics/energy", label: "Energy" },
          { href: "/atlas", label: "Atlas" },
          { href: "/models/oil-exposure", label: "Oil model" },
        ],
      },
      {
        id: "implications",
        kicker: "Limits",
        heading: "A slower rise can still be a higher bill",
        paragraphs: [
          "Inflation is the speed. The level is the price. Easing inflation does not mean the shop got cheaper. There is no pass-through coefficient on this page, and no forecast. The bond sketch is for a yield you type if you want to think about financing inventory. It does not price food.",
        ],
        links: [
          { href: "/topics/food-agriculture/why-the-grocery-bill-lags#level", label: "Try the level sketch" },
          { href: "/models/bond-sensitivity", label: "Bond sensitivity" },
          { href: "/topics/rates-inflation", label: "Rates and inflation" },
        ],
      },
    ],
  },
];

export function topicById(id: string) {
  return topics.find((topic) => topic.id === id);
}
