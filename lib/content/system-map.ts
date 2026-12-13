export type EdgeType = "physical" | "money" | "cause" | "policy";

export type EdgeEvidence = "observation" | "mechanism" | "rule" | "scenario";

export type SystemNode = {
  id: string;
  layer: string;
  label: string;
  short: string;
  role: string;
  inputs: string;
  outputs: string;
  nlAnchor: { text: string; sourceId: string };
  indicatorIds: string[];
  /** Position in the schematic, 0–100 across and 0–120 down. */
  x: number;
  y: number;
};

export type SystemEdge = {
  from: string;
  to: string;
  type: EdgeType;
  label: string;
  evidence: EdgeEvidence;
  sourceId?: string;
  notThis?: string;
};

export const systemNodes: SystemNode[] = [
  {
    id: "lithography",
    layer: "equipment",
    label: "Lithography and equipment",
    short: "Lithography",
    role: "ASML builds the lithography tools that fabs use to print chips. The company is based in Veldhoven.",
    inputs: "Designs, optics, and the orders customers place.",
    outputs: "Delivered lithography systems. A system is not a wafer and not revenue.",
    nlAnchor: {
      text: "The 14 October 2026 results release is datelined Veldhoven, the Netherlands.",
      sourceId: "asml-q3-2026",
    },
    indicatorIds: ["asml-systems", "asml-margin"],
    x: 18,
    y: 16,
  },
  {
    id: "chips",
    layer: "chips",
    label: "Chips and memory",
    short: "Chips",
    role: "Logic and memory are different chips that later sit in the same server. This page has no memory price.",
    inputs: "Wafers, equipment, and process chemicals.",
    outputs: "Finished chips. A 12-inch-equivalent shipment is an area, not a count of good chips and not a dollar total.",
    nlAnchor: {
      text: "No Dutch wafer-shipment series is in this edition. The area measure this page points to is TSMC’s, not a Dutch meter.",
      sourceId: "tsmc-consolidated-2026-q3",
    },
    indicatorIds: ["memory-prices", "tsmc-margin"],
    x: 50,
    y: 16,
  },
  {
    id: "servers",
    layer: "servers",
    label: "Servers",
    short: "Servers",
    role: "Boards, accelerators and the racks that hold them. A rack is a piece of equipment.",
    inputs: "Chips, memory and boards.",
    outputs: "A machine that draws power once it is switched on. The draw is not the purchase price.",
    nlAnchor: {
      text: "CBS meters electricity at the connection. It does not count servers shipped into a Dutch hall.",
      sourceId: "cbs-datacenter-electricity",
    },
    indicatorIds: ["power-density"],
    x: 82,
    y: 16,
  },
  {
    id: "capital",
    layer: "capital",
    label: "Capital and finance",
    short: "Capital",
    role: "Someone finances the tool, the chip and the hall. A gross margin upstream is not the cost of that capital.",
    inputs: "Equity and debt.",
    outputs: "A claim on cash flows. The bond sketch uses a yield you type. It does not value a hall.",
    nlAnchor: {
      text: "No regulated Dutch grid return is quoted, and no Dutch data-centre operator margin is quoted.",
      sourceId: "digital-open-gaps",
    },
    indicatorIds: ["operator-margin", "acm-wacc"],
    x: 18,
    y: 44,
  },
  {
    id: "cooling",
    layer: "cooling",
    label: "Cooling",
    short: "Cooling",
    role: "Moves heat out of the hall. Cooling uses electricity, and sometimes water.",
    inputs: "Electricity, and water where the design uses it.",
    outputs: "Heat, rejected or, where a project says so, reused. Reuse is not measured here.",
    nlAnchor: {
      text: "No Dutch series for data-centre water use or residual heat is in this edition.",
      sourceId: "digital-open-gaps",
    },
    indicatorIds: ["water-heat"],
    x: 50,
    y: 44,
  },
  {
    id: "hall",
    layer: "hall",
    label: "Data-centre hall",
    short: "Hall",
    role: "The building where servers, power and cooling meet.",
    inputs: "Servers, electricity, cooling and a grid connection.",
    outputs: "Compute for users. Capacity is the rating. Utilisation is the share in use. Energy is what the meter records.",
    nlAnchor: {
      text: "5,664 GWh were delivered to main-activity data centres in the Netherlands in 2025. CBS marks that year provisional.",
      sourceId: "cbs-datacenter-electricity",
    },
    indicatorIds: ["nl-dc-gwh", "nl-dc-share"],
    x: 82,
    y: 44,
  },
  {
    id: "generation",
    layer: "generation",
    label: "Electricity generation",
    short: "Generation",
    role: "Power plants and other generation feed the grid. The fuel behind a particular hall is not on this page.",
    inputs: "Fuel, wind, sun and imports. The mix serving data centres is not copied here.",
    outputs: "Electricity on the grid. That is not yet the kilowatt-hour a hall meter records.",
    nlAnchor: {
      text: "The Dutch delivery is known. The fuel mix behind it is not. The energy topic is where that question is going.",
      sourceId: "cbs-datacenter-electricity",
    },
    indicatorIds: ["fuel-mix"],
    x: 18,
    y: 72,
  },
  {
    id: "grid",
    layer: "grid",
    label: "Grid connection and transport",
    short: "Grid",
    role: "TenneT runs the national high-voltage grid. Regional grid operators connect large users. A request that cannot be granted waits.",
    inputs: "Generation, and applications for transport capacity.",
    outputs: "A connection, or a place in the queue. The queue counts businesses, not data-centre megawatts.",
    nlAnchor: {
      text: "15,498 businesses were waiting for offtake capacity in mid-2026. The page does not say how many are data centres.",
      sourceId: "netbeheer-queue",
    },
    indicatorIds: ["grid-queue", "queue-dc-share"],
    x: 50,
    y: 72,
  },
  {
    id: "training",
    layer: "use",
    label: "Training and inference",
    short: "Training",
    role: "Training and inference are the use. A benchmark, a token price and a latency are three readings of that use.",
    inputs: "Servers, power and a network path.",
    outputs: "Answers, trained models and a bill. Not a percent of a general system, and not a delivery date.",
    nlAnchor: {
      text: "No Dutch token-price series is in this edition. The prices shown are four endpoints Stanford publishes.",
      sourceId: "stanford-ai-index",
    },
    indicatorIds: ["inference-price", "activity-traffic"],
    x: 82,
    y: 72,
  },
  {
    id: "water",
    layer: "land",
    label: "Water, land and heat",
    short: "Water & land",
    role: "The hall occupies land, may use water, and produces heat.",
    inputs: "Land and water.",
    outputs: "Occupied ground and residual heat. Neither is quantified here.",
    nlAnchor: {
      text: "Water, land take and residual heat for Dutch data centres are not quantified in this edition.",
      sourceId: "digital-open-gaps",
    },
    indicatorIds: ["water-heat"],
    x: 34,
    y: 104,
  },
  {
    id: "policy",
    layer: "policy",
    label: "Policy and permits",
    short: "Policy",
    role: "Siting rules and reporting rules change where a hall can go and what it must publish.",
    inputs: "Drafts, statutes and permits.",
    outputs: "A limit on where a hyperscale hall may be planned, if that rule is in force, and a reporting duty. This page does not verify the siting rule’s current legal status.",
    nlAnchor: {
      text: "Draft cabinet decision of 10 June 2022 limiting hyperscale data centres to two areas; current legal status not verified.",
      sourceId: "nl-hyperscale-draft-2022",
    },
    indicatorIds: ["nl-forecast"],
    x: 68,
    y: 104,
  },
];

export const systemEdges: SystemEdge[] = [
  {
    from: "lithography",
    to: "chips",
    type: "physical",
    label: "Tools print the wafer",
    evidence: "mechanism",
    notThis: "Not ASML revenue and not a count of finished chips.",
  },
  {
    from: "chips",
    to: "servers",
    type: "physical",
    label: "Chips go into servers",
    evidence: "mechanism",
    notThis: "Not a good-die count and not a sales total.",
  },
  {
    from: "servers",
    to: "hall",
    type: "physical",
    label: "Racks are installed in the hall",
    evidence: "mechanism",
    notThis: "Not nameplate megawatts and not a benchmark score.",
  },
  {
    from: "cooling",
    to: "hall",
    type: "physical",
    label: "Cooling serves the hall",
    evidence: "mechanism",
    notThis: "Cooling electricity is not the IT load.",
  },
  {
    from: "generation",
    to: "grid",
    type: "physical",
    label: "Generation feeds the grid",
    evidence: "mechanism",
    notThis: "Not a directed circuit and not the Brent series.",
  },
  {
    from: "grid",
    to: "hall",
    type: "physical",
    label: "Electricity delivered to the connection",
    evidence: "observation",
    sourceId: "cbs-datacenter-electricity",
    notThis: "A delivery in GWh is energy. It is not nameplate capacity and not utilisation. Not a single arrow from generation to the model.",
  },
  {
    from: "water",
    to: "cooling",
    type: "physical",
    label: "Water can be a cooling input",
    evidence: "mechanism",
    notThis: "Not a measured Dutch water flow.",
  },
  {
    from: "hall",
    to: "training",
    type: "physical",
    label: "The hall runs the job",
    evidence: "mechanism",
    notThis: "Not an AGI meter and not a delivery date. Not a Cloudflare series, and not a count of people online.",
  },
  {
    from: "capital",
    to: "lithography",
    type: "money",
    label: "Customers pay for tools",
    evidence: "mechanism",
    notThis: "Orders are not revenue, and revenue is not a system delivered.",
  },
  {
    from: "capital",
    to: "hall",
    type: "money",
    label: "Finance pays for the hall",
    evidence: "mechanism",
    notThis: "A bond sketch is not the value of a hall.",
  },
  {
    from: "training",
    to: "capital",
    type: "money",
    label: "Users pay for compute",
    evidence: "mechanism",
    notThis: "A token price is not a gross margin and not a gigawatt-hour.",
  },
  {
    from: "training",
    to: "hall",
    type: "cause",
    label: "Use is a reason halls are proposed",
    evidence: "mechanism",
    notThis: "A scenario for global electricity is not a count of Dutch projects.",
  },
  {
    from: "hall",
    to: "grid",
    type: "cause",
    label: "A new hall is a reason to ask for capacity",
    evidence: "mechanism",
    notThis: "The queue is businesses waiting. It is not a count of data centres.",
  },
  {
    from: "servers",
    to: "cooling",
    type: "cause",
    label: "Denser equipment asks more of cooling",
    evidence: "mechanism",
    notThis: "No Dutch power-density figure is attached to this arrow.",
  },
  {
    from: "policy",
    to: "hall",
    type: "policy",
    label: "Draft limit on hyperscale siting",
    evidence: "rule",
    sourceId: "nl-hyperscale-draft-2022",
    notThis: "Current legal status is not verified in this edition.",
  },
  {
    from: "policy",
    to: "hall",
    type: "policy",
    label: "Reporting under the EU energy-efficiency rule",
    evidence: "rule",
    sourceId: "eu-eed-2023-1791",
    notThis: "A reporting duty is not a measurement this page has audited, and not a forecast.",
  },
];

export const edgeTypes: { id: EdgeType; label: string; defaultOn: boolean }[] = [
  { id: "physical", label: "Physical", defaultOn: true },
  { id: "money", label: "Money", defaultOn: true },
  { id: "cause", label: "Cause", defaultOn: false },
  { id: "policy", label: "Policy", defaultOn: false },
];

export function nodeById(id: string) {
  return systemNodes.find((node) => node.id === id);
}
