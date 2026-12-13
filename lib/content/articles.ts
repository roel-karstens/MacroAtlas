export type ContentLink = { href: string; label: string };

export type ArticleSection = {
  id: string;
  kicker: string;
  heading: string;
  paragraphs: string[];
  links?: ContentLink[];
};

export type Article = {
  id: string;
  slug: string;
  topicId: "energy" | "rates-inflation" | "digital-infrastructure" | "food-agriculture";
  title: string;
  deck: string;
  shortAnswer?: string;
  published: string;
  updated: string;
  imageId?: string;
  modelId?: string;
  locationIds: string[];
  sourceIds: string[];
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    id: "the-hormuz-question",
    slug: "the-hormuz-question",
    topicId: "energy",
    title: "What is actually at stake at Hormuz?",
    deck: "Trace the exposure. Test the assumptions.",
    published: "2026-11-07",
    updated: "2026-12-13",
    imageId: "hormuz-tanker",
    modelId: "oil-exposure",
    locationIds: ["hormuz", "fujairah", "habshan", "abqaiq", "yanbu", "ras-tanura", "kharg", "abot"],
    sourceIds: ["wikipedia-hormuz", "wikipedia-adcop", "wikipedia-east-west", "wikipedia-places", "world-bank-pink-sheet", "eia-chokepoints-unquoted"],
    sections: [
      {
        id: "what-changes",
        kicker: "01",
        heading: "What changes",
        paragraphs: [
          "The Strait of Hormuz is the sea passage between the Persian Gulf and the Gulf of Oman. For geography, and only for geography, this edition uses the Wikipedia article retrieved on 7 November 2026. That article describes a waterway between Iran and the Musandam peninsula, about 167 kilometres long, narrowing to roughly 39 kilometres. The geography is a constraint on transport. It is not, by itself, a price.",
          "Three different counts get collapsed into one story. They should not. A vessel transit is a movement of a ship. The ship can be laden or in ballast. It can be a tanker, a dry-cargo ship, or something else. A transit table counts hulls passing a line. It does not count barrels.",
          "Tonnage is a measure of ship size or of cargo weight. Deadweight is not the oil on board. A tonne of cargo is not a barrel. A large ship in ballast can add tonnage to a transit statistic and add nothing to supply. Treating “more ships” or “more tonnes” as “less oil” skips the only step that would make the sentence true.",
          "An oil-volume estimate is that further step. Someone has to decide which ships were laden, what the cargo was, and how to convert it into barrels. The estimate has a source, a date, and a method. It is not the transit count, and it is not a forecast of the benchmark.",
          "This edition does not publish a transit series, a tonnage series, or a Hormuz volume series. There is no AIS feed and no live traffic layer. The U.S. Energy Information Administration keeps a chokepoint briefing. The page was requested for this build and the response did not include a statistical table, so no EIA volume, share, or ship count is quoted. Secondary write-ups sometimes attach a large share of seaborne oil to the strait. Those percentages are not reproduced here.",
          "What is published is a map of selected places, with coordinates taken from Wikipedia pages retrieved the same day, and a scenario model in which you type a price change in dollars per barrel. The model does not look at the map and decide the price. A disruption narrative and a price scenario are different objects. Keeping them apart is the point.",
        ],
      },
      {
        id: "who-is-exposed",
        kicker: "02",
        heading: "Who is exposed",
        paragraphs: [
          "Exposure in this edition means unhedged barrels, not a list of companies and not a target for a share price. A net producer or exporter who still has barrels to sell, and has not already fixed the price, gains operating profit if the realized price rises and loses it if the price falls. A net buyer has the opposite sign on those same barrels. The buyer might be a refiner, a power generator, a shipper of crude, or a state that imports. The sign is a choice you make in the model. It is not inferred from a headline.",
          "A power station that burns gas is one of those buyers. In the Dutch lull of 3–7 December 2026, gas-fired generation averaged 9.73 GW while wind and solar averaged 0.63 GW. That week is the electricity question. It does not turn a barrel into a megawatt-hour, and it does not plot the day-ahead price.",
          "Pass-through is the share of the benchmark move that reaches that operating profit. A refiner that lifts product prices one-for-one with crude may show little margin change from the crude move itself. The shock then sits with whoever cannot pass it on. A buyer locked into a product price, with crude still open, absorbs more. Contracts, lags, and quality all sit inside the factor. This edition does not estimate it. You type a number between zero and one.",
          "Extra costs are a different channel. Insurance, a longer voyage, demurrage, and the financing of inventory can change profit even when the benchmark does not, and even when the barrel eventually arrives. The model subtracts an extra-cost amount you enter, in the reporting currency, after the price effect has been translated at an exchange rate you also enter. There is no live foreign-exchange rate. If the books are in dollars, the rate is 1.",
          "The places named here are the same records as on the atlas: Ras Tanura, Abqaiq, Al Başrah Oil Terminal, Kharg, Sirri, Ras Laffan, Habshan, the Port of Fujairah, Al Dhannah, and the strait. Roles overlap on purpose. A terminal can store and load. Habshan is both a field area and the reported start of a pipeline. Fujairah is a port on the Gulf of Oman and the reported end of that pipeline. Ras Laffan is an industrial port for gas, liquids, and refining, which is a reminder that not every hull in the Gulf is a crude tanker. None of the markers is a surveyed berth. None carries a capacity or a flow in this edition.",
        ],
        links: [
          { href: "/atlas", label: "Open the Gulf atlas" },
          { href: "/models/oil-exposure", label: "Open the oil exposure model" },
          { href: "/topics/energy/dunkelflaute", label: "Read the dunkelflaute essay" },
        ],
      },
      {
        id: "what-could-invalidate",
        kicker: "03",
        heading: "What could invalidate the thesis",
        paragraphs: [
          "The working hypothesis is narrow. A disruption story does not translate directly into a price forecast. Several facts would weaken even that caution, or would make a price you typed a poor description of the physical event.",
          "Bypass comes first. Wikipedia, retrieved 7 November 2026, describes the East–West pipeline, also called the Petroline, as running about 1,201 kilometres from the Abqaiq area to Yanbu on the Red Sea, so that some Saudi exports need not pass the strait. The same day’s reading of the Habshan–Fujairah article describes that line as running from the Habshan field to Fujairah on the Gulf of Oman. If those routes, and any others, had spare capacity large enough to move the barrels at risk, a closure of the sea passage would not be a loss of supply. This edition does not state those capacities and does not estimate the spare. A reader who has a sourced residual can type that residual as barrels per day. The model will not invent it, and it will not solve a network.",
          "Stocks and demand come next. Inventories can be drawn. Buyers can use less. Either one can offset a lost flow for a while. Neither is estimated here. Substitution is the same kind of gap: another grade, another product, or a draw on a different region is invisible in a single Brent scenario.",
          "Delay is not the same thing as loss. A slower transit, a queue, or a longer route can raise costs and still deliver the barrel. Treating every interrupted voyage as a destroyed barrel overstates the volume shock. The extra-cost input is there for the first case. The price input is not a substitute for a volume you have not established.",
          "The Brent series is not in this edition. The Pink Sheet workbook column cites Bloomberg, EIG, OPEC and the World Bank, and the license for that column is unconfirmed, so no monthly prices are shown and none are invented. It is not a Hormuz volume. The scenario fan on this page is a drawing with no numeric scale. It is not a price series and not a forecast.",
          "The arithmetic of the model can be right while the scenario is wrong. That is acceptable. What is not acceptable is a chart that pretends a ship count has already chosen the price.",
        ],
        links: [
          { href: "/topics/energy#track", label: "See why the Brent series is absent" },
          { href: "/sources#world-bank-pink-sheet", label: "Read the Brent source note" },
          { href: "/methodology", label: "Read the methodology" },
        ],
      },
    ],
  },
  {
    id: "from-barrel-to-margin",
    slug: "from-barrel-to-margin",
    topicId: "energy",
    title: "What does a price change do to operating profit?",
    deck: "Follow a barrel through the chain, then into operating profit.",
    published: "2026-11-07",
    updated: "2026-12-13",
    imageId: "card-tanker",
    modelId: "oil-exposure",
    locationIds: ["kharg", "abqaiq", "ras-tanura", "hormuz", "fujairah", "al-dhannah", "habshan", "ras-laffan"],
    sourceIds: ["wikipedia-places", "wikipedia-adcop", "wikipedia-east-west", "world-bank-pink-sheet"],
    sections: [
      {
        id: "five-steps",
        kicker: "01",
        heading: "Five steps, and nodes that do more than one",
        paragraphs: [
          "The physical oil chain in this edition has five stages: production, processing, transport, storage, and use. A place can sit in more than one of them. That is the ordinary case, not an exception. A marine terminal stores, loads, and is itself a transport node. A refinery is processing and also a user of crude. A pipeline endpoint is transport infrastructure attached to whatever the place already does.",
          "Kharg, in this map, is an island coordinate used as an Iranian export terminal: storage and transport, not a claim that the wellhead is the marker. Abqaiq is a processing place and the eastern end of a pipeline that leaves the map toward Yanbu. Ras Tanura is a Gulf loading area. Al Dhannah, the industrial city formerly widely called Ruwais, stands in for refining and use, at the city coordinate rather than a jetty. Habshan is a field area and the reported start of the line to Fujairah. Fujairah is a port on the Gulf of Oman, outside the strait, and the reported end of that line. Ras Laffan is included because it is easy to misread every Gulf port as a crude terminal. Wikipedia describes it as Qatar’s main site for liquefied natural gas and gas-to-liquids, with a refinery and a port. The product on an edge is part of the record. “Oil” is not a good enough label when the cargo may be condensate, a product, or LNG.",
          "Electricity cables are a mode the data model allows, because a later edition may need them for power. No cable is drawn. A cable is not given oil-pipeline physics, and it is not used as a metaphor for a tanker route. If a connection is not in the registry, it is not on the map. Dutch electricity is a separate question: where the power comes from, and what runs when wind and sun drop.",
        ],
        links: [
          { href: "/atlas", label: "Select these places on the atlas" },
          { href: "/topics/energy/dunkelflaute", label: "Read the dunkelflaute essay" },
        ],
      },
      {
        id: "edges",
        kicker: "02",
        heading: "What an edge is allowed to say",
        paragraphs: [
          "A connection in this edition can carry a mode, a product, a capacity, a flow, a source, an as-of date, and an estimate status. Most of those fields are intentionally empty. Empty is not the same as zero. Zero would be a claim. Empty means this edition will not state the number.",
          "Three connections are in the registry. The Habshan–Fujairah pipeline is mode pipeline, product crude oil, estimate status schematic. The line you see is straight between two Wikipedia coordinates. It is not a surveyed centerline. Capacity and flow are null. The Strait of Hormuz corridor is mode sea, product left as mixed cargo, geometry schematic. The bend is drawn by hand through the strait so the eye can find the passage. It is not a traffic scheme and not a count of ships. The East–West pipeline is in the registry and off the map: Wikipedia describes it as running about 1,201 kilometres from the Abqaiq area to Yanbu, and Yanbu has no coordinate in this window. Again, no capacity.",
          "Nothing on an edge is a forecast, and nothing updates itself. The as-of date is the day the description was retrieved, 7 November 2026, not the day a barrel moved. If a later edition adds a capacity, it has to name the source and the date in the same record the map reads. The article, the atlas, and the model are not allowed to invent a private version of the same fact.",
        ],
      },
      {
        id: "identity",
        kicker: "03",
        heading: "From a barrel to operating profit",
        paragraphs: [
          "The oil model does not price a company and it does not clear a market. It answers a smaller question: if this many unhedged barrels per day face this price change for this many days, and only this share of the change reaches the margin, what happens to operating profit after a currency translation and an extra cost?",
          "The identity is deliberate. Barrels over the horizon equal barrels per day times days. The dollar effect equals those barrels times the price change times the pass-through. The translated effect equals the dollar effect times reporting-currency units per one dollar. Operating profit changes by the translated effect minus extra costs. Positive barrels mean a net seller. Negative barrels mean a net buyer. A price increase is a positive price change. Extra costs are positive when they reduce profit.",
          "The price change is yours. This edition does not plot the World Bank Pink Sheet Brent column: the license for that column is unconfirmed, and no replacement price series is shown. Past averages are not a distribution of future ones, and this page does not draw a probability band around a path. A band would be a claim about odds. There is no odds model here.",
          "Hedges are outside the identity because the barrel input is already net of them. If you type gross production, you have not described the unhedged position, and the sign will be too large. Taxes, royalties, volume responses, and quality discounts beyond the pass-through factor are also outside. Share prices are outside. The result is an operating-profit change in the currency you named.",
        ],
        links: [{ href: "/models/oil-exposure", label: "Use the oil exposure model" }],
      },
      {
        id: "example",
        kicker: "04",
        heading: "An example you can check",
        paragraphs: [
          "Take 1,000 barrels a day, for 10 days, and a price change of plus 10 dollars a barrel. Pass-through is 1, the books are in dollars, and extra costs are zero. A producer’s operating profit rises by 100,000 dollars. A consumer’s, with the same magnitude and the opposite sign, falls by 100,000 dollars. If the price change is minus 10 instead, the two signs flip. If pass-through is 0.25 and the exchange rate is 0.5 reporting-currency units per dollar, the producer’s translated effect is 12,500 before costs. Subtract 1,000 of extra costs and the change is 11,500. Those figures are the unit tests of this edition. They are arithmetic, not a market.",
          "Reset the model and you are back to a round illustration: 10,000 barrels a day, 90 days, plus 10 dollars, full pass-through, dollars. That default is not a recommendation and not a position. Saving a case stores it in this browser only if you ask it to. Nothing about the case is written to a server.",
        ],
        links: [
          { href: "/methodology", label: "Read the formula and its limits" },
          { href: "/topics/energy/the-hormuz-question", label: "Return to the Hormuz question" },
        ],
      },
    ],
  },
  {
    id: "when-yields-move",
    slug: "when-yields-move",
    topicId: "rates-inflation",
    title: "What does a yield rise do to a bond?",
    deck: "A bond yield is not a policy rate. Duration is not a promise.",
    published: "2026-11-07",
    updated: "2026-11-07",
    modelId: "bond-sensitivity",
    locationIds: [],
    sourceIds: ["ecb-ea-10y"],
    sections: [
      {
        id: "not-the-policy-rate",
        kicker: "01",
        heading: "A yield is not a policy rate",
        paragraphs: [
          "The price of a plain bond is the discounted value of coupons and principal. The yield is the discount rate that sets that present value equal to the market price. A central bank’s policy rate is a different instrument: an administered rate on reserves or on a short operation. The two can move together, and they often do not match. Using the policy rate as if it were the yield on a ten-year bond will get the carrying income and the price sensitivity wrong at the same time.",
          "This edition does not include the euro area 10-year series FM.M.U2.EUR.4F.BB.U2_10Y.YLD. Its recorded source is ECB/FINANCIAL PROVIDERS, and the third-party exception is not closed, so the monthly history is not shown and no replacement yield is invented. The official series is a government benchmark bond yield, not the policy rate. The policy rate is not plotted, because plotting it beside a market yield would invite exactly the confusion this page is trying to avoid.",
          "The model starts from a round example, 3 percent, so the arithmetic is visible without a dated market print. There is no control that copies an official observation into the form. You can edit the example. Scenario paths on the model are dashed. They are not market history.",
        ],
        links: [
          { href: "/topics/rates-inflation#track", label: "See why the yield series is absent" },
          { href: "/sources#ecb-ea-10y", label: "Read the ECB source note" },
        ],
      },
      {
        id: "duration",
        kicker: "02",
        heading: "Duration, in one worked case",
        paragraphs: [
          "Modified duration is the local percentage sensitivity of the price to the yield. This form asks for modified duration, not Macaulay duration. For an annual-pay bond the two differ by a factor of one plus the yield, and this edition does not do that conversion in silence. If you paste a Macaulay number into the modified-duration box, you will not get the case below.",
          "The textbook check is duration 7 and a yield increase of 100 basis points. One hundred basis points is 1 percentage point, which is 0.01 in decimal. Minus 7 times 0.01 is minus 0.07. The price effect from duration alone is a fall of 7 percent. The same shift typed as “1” with the unit set to percentage points must produce the same 0.01. The same digits typed as “100” in percentage-point mode mean 100 percentage points, which this form rejects. The unit switch exists so that a decimal is not applied twice and a percent is not forgotten.",
          "Carry over a horizon is approximated as the annual starting yield times the horizon in years. At a 3 percent yield and a one-year horizon, carry is plus 3 percent. Add it to the duration price effect and, with no costs and no convexity, the total-return sketch is minus 4 percent. “Total return” here is that sum. It is not a promise, not a compounded path, and not a quote from a market.",
        ],
      },
      {
        id: "convexity-and-costs",
        kicker: "03",
        heading: "Convexity, carry, and costs",
        paragraphs: [
          "The second-order term is one half times convexity times the square of the yield shift, with the shift in decimal. Convexity of 60 and a shift of 0.01 give one half times 60 times 0.0001, which is 0.003, or 0.30 percentage points. Added to the duration effect of minus 7 percent, the price effect is minus 6.7 percent. The term is omitted until you turn it on. Omitted is not an estimate of zero convexity. The box says so.",
          "Vendor files do not all quote convexity in this scaling. Some quote a number that is already divided by 100. If your source does not satisfy the check above — 60 and 100 basis points making 0.30 percentage points — do not paste it unchanged. A factor-of-100 mistake dominates the duration term and looks like a precise answer.",
          "Costs are a drag on return, entered in basis points. Twenty basis points is 0.002 in decimal, not 0.20 and not 20 percent. They are subtracted after carry and the price effect. A negative cost is allowed and flagged, because a negative cost increases the sketched return and is easy to type by mistake.",
          "The default horizon is one year. Stretch it and the carry term scales in a straight line. That is a poor description of a long holding period: the bond rolls down, coupons are reinvested, and the duration you typed will not still be the duration at the end. Above three years the page warns you. Above thirty it refuses.",
        ],
        links: [{ href: "/models/bond-sensitivity", label: "Open the bond sensitivity model" }],
      },
      {
        id: "limits",
        kicker: "04",
        heading: "What the approximation leaves out",
        paragraphs: [
          "The formula is local. Large yield moves, even with the convexity term, are a sketch. Credit spreads are not in it. A benchmark yield and a corporate yield are not the same object, and this edition has no spread series. Currency is not in it. Taxes are not in it. Calls, defaults, and prepayment are not in it. Inflation enters only if you have already decided what it means for the yield you type. The model will not turn an inflation scenario into a yield for you.",
          "Nothing here is a recommendation to own or to sell a bond, and nothing is a forecast of the ECB. No official yield is copied into the calculator. If you want a downside case, type the shift. The chart will recompute. If you clear the form, the 7-year, 100-basis-point case is one control away, and it should still read minus 7 percent on the duration line before carry and convexity. Duration 8 with the same 100 basis point rise is minus 8 percent on that same line.",
        ],
        links: [
          { href: "/methodology", label: "Methodology and limits" },
          { href: "/topics/energy/the-hormuz-question", label: "The oil question is a different market" },
        ],
      },
    ],
  },
  {
    id: "can-the-grid-keep-up",
    slug: "can-the-grid-keep-up",
    topicId: "digital-infrastructure",
    title: "Can the grid keep up with computing?",
    deck: "Computing now grows as fast as power and grid connections allow. The Netherlands shows it early. An interpretation, not a forecast.",
    published: "2026-12-13",
    updated: "2026-12-13",
    locationIds: [],
    sourceIds: [
      "cbs-datacenter-electricity",
      "netbeheer-queue",
      "iea-energy-and-ai",
      "lbnl-us-data-centers-2024",
      "nvidia-10q-fy2027-q3",
      "tsmc-consolidated-2026-q3",
      "asml-q3-2026",
      "stanford-ai-index",
      "nl-hyperscale-draft-2022",
      "eu-eed-2023-1791",
      "digital-open-gaps",
      "cloudflare-radar-not-used",
    ],
    sections: [
      {
        id: "overview",
        kicker: "01",
        heading: "What the records say",
        paragraphs: [
          "Computing now grows as fast as power and grid connections allow. The Netherlands shows it early. That is an interpretation of the records below. It is not a forecast.",
          "Three records sit under the sentence. A national delivery, a queue for grid capacity, and a global scenario. They do not say which project will be built. Capacity is still not utilisation, and neither is energy.",
          "Observation, provisional for 2025. Statistics Netherlands, 18 November 2026, CC BY 4.0. Electricity delivered to Dutch data centres whose main activity is the data centre was 5,664 GWh in 2025. The news release states that this was 5.0 percent of national electricity consumption, against 4.6 percent in 2024, and that deliveries rose 12 percent from 2024. The workbook prints the shares as 5.02 percent and 4.55 percent, and the totals as 5,664 GWh and 5,060 GWh. The news release says about 50 large sites, each taking at least 10 GWh a year, account for more than 90 percent. The workbook counts connections in that class, rounded to a multiple of five, and prints 50 for 2025. One firm can have more than one connection. The Netherlands has the second-highest share in the EU on CBS’s 2024 comparison. The size classes in 2025 sum to 5,663 GWh. CBS notes that rounding can leave the total off the sum of the parts.",
          "Observation. Licence unknown. Netbeheer Nederland’s facts page, read 13 December 2026, states that 15,498 businesses were waiting for offtake grid capacity in mid-2026. The page defines these as unique applications for a new or heavier large-user connection that had not yet been granted. The figure is cited with a link. The underlying dataset is not redistributed, and no licence is stated here. How many of the 15,498 are data centres is not stated.",
          "2024 is an estimate. 2030 is an official scenario. The IEA’s Energy and AI report, CC BY 4.0, puts data centres at around 415 TWh in 2024 and around 945 TWh in 2030 in the base case. The 2024 figure is the IEA’s estimate. The 2030 figure is a scenario, not a Dutch forecast and not a meter reading.",
        ],
      },
      {
        id: "system",
        kicker: "02",
        heading: "How the chain fits together",
        paragraphs: [
          "The drawing is a schematic of roles. A solid line is a physical link or a money link. Cause and policy are dashed, and they stay off until you switch them on. Nothing on the drawing is a measured flow of electrons, wafers, or euros.",
          "Select a node, or press Enter on it. The panel states the role, what goes in, what comes out, one indicator, and the Dutch anchor. Escape closes the panel.",
        ],
      },
      {
        id: "value",
        kicker: "03",
        heading: "Who earns what",
        paragraphs: [
          "Gross margin is what a filing prints: revenue minus the cost of revenue, as a share of revenue. It is not an order book, not a wafer count, and not the return a Dutch data-centre operator earns. The table has three printed margins. It has no market sizes. The last two rows are gaps.",
          "NVIDIA’s Form 10-Q for the quarter ended 25 October 2026 prints a US GAAP gross margin of 74.8 percent. TSMC’s consolidated statements for the three months ended 30 September 2026 print 66 in the percent column beside gross profit. Dividing the printed gross profit by the printed net revenue gives 66.4 percent to one decimal. That ratio is ours. It is not the percent column, and it is not taken from a slide deck. ASML’s US GAAP statements for the quarter ended 27 September 2026 print a gross margin of 57.5 percent, and 121 lithography systems sold. Those systems exclude metrology and inspection. The release is datelined Veldhoven.",
        ],
      },
      {
        id: "dynamics",
        kicker: "04",
        heading: "Why it is changing",
        paragraphs: [
          "Demand, the price of a fixed test, the density of a rack, the queue, and the rules do different work.",
          "Demand is the IEA path: about 415 TWh in 2024, an estimate, and about 945 TWh in 2030 in the base case, an official scenario. The chart of those scenarios is in the outlook.",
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
        kicker: "05",
        heading: "Who else is affected",
        paragraphs: [
          "A hall buys power, borrows to build, and takes land, water and a place in a queue that other businesses are also standing in.",
          "Electricity demand and the price of power are the energy question. The fuel mix behind a Dutch data-centre kilowatt-hour is not in this article.",
          "Financing a multi-year hall is a yield you type. The bond sketch is that calculation. Rates and inflation is the article that says what the yield is and is not.",
          "Space, water and residual heat are not quantified here. Congestion is. The 15,498 businesses waiting for offtake capacity include firms that are not data centres. A data centre that takes a connection is a connection those other firms do not get yet. The data-centre share of the queue is unknown.",
        ],
        links: [
          { href: "/topics/energy", label: "What power do Dutch data centres run on?" },
          { href: "/models/bond-sensitivity", label: "Bond sensitivity, a financing sketch" },
          { href: "/topics/rates-inflation/when-yields-move", label: "When yields move" },
        ],
      },
      {
        id: "outlook",
        kicker: "06",
        heading: "What is projected, and what is not",
        paragraphs: [
          "The world chart is the IEA’s scenarios. The United States chart is the LBNL range. Both are official scenarios, or estimates where the source says so. The Netherlands has no official forecast in the sources this article uses. CBS publishes the history and marks 2025 as provisional.",
          "The slider applies a growth rate you choose to the 2025 CBS total of 5,664 GWh and carries it five years. The label on the chart says what that mark is. It is not a forecast.",
        ],
      },
      {
        id: "indicators",
        kicker: "07",
        heading: "What to watch",
        paragraphs: [
          "A figure stays only if the unit, the date, the source and the label are visible. Observation, estimate, official scenario and illustrative are different claims. Rows with no number are on the list so the absence is visible. Activity and traffic are missing. Memory prices are missing.",
        ],
        links: [{ href: "/methodology", label: "How observed, estimate and scenario are labelled" }],
      },
    ],
  },
  {
    id: "the-physical-digital-chain",
    slug: "the-physical-digital-chain",
    topicId: "digital-infrastructure",
    title: "What physically limits computing?",
    deck: "Five counts that do not collapse into one progress number.",
    imageId: "digital-hero",
    published: "2026-11-07",
    updated: "2026-11-07",
    locationIds: [],
    sourceIds: [
      "asml-quarterly",
      "tsmc-quarterly-2026-q3",
      "world-bank-internet-users",
      "iea-energy-and-ai",
      "lbnl-us-data-centers-2024",
      "epoch-notable-models",
      "mlperf-inference-datacenter",
      "stanford-ai-index",
      "artificial-analysis-methodology",
      "cloudflare-radar-not-used",
    ],
    sections: [
      {
        id: "chips",
        kicker: "01",
        heading: "Chips and hardware",
        paragraphs: [
          "A chip story usually mixes four different objects: bookings, revenue, machines or wafers, and finished chips that work. They move together only by assumption. This edition does not copy a quarterly table, so it does not print a current order number, a sales total, or a shipment count.",
          "ASML’s quarterly materials separate orders, revenue, and systems that were shipped or recognized as delivered. An order is a claim on a future machine. Revenue is an accounting total. A delivery is a physical system. The investor page for those materials is the quarterly-results index. Reading it is not the same as storing a quarter in this site.",
          "TSMC reports wafer shipments on a 12-inch-equivalent basis. That is an area of wafers, scaled to a 300 millimetre disk. It is not a count of good chips, and it is not sales in dollars. The English quarterly-results page for the third quarter of 2026 is the pointer used here. No row from it is in the snapshot.",
          "Trade-association sales, including a three-month moving average of semiconductor billings, are dollars. They are not volumes of chips. Memory contract prices are a further series, and they are not here: this edition has not reviewed a feed it is willing to republish. Silicon, copper, and process chemicals are materials inputs. Materials is not a published topic, so those prices are not invented beside the oil series.",
        ],
        links: [
          { href: "/sources#asml-quarterly", label: "ASML quarterly results, as a source note" },
          { href: "/sources#tsmc-quarterly-2026-q3", label: "TSMC Q3 2026 results page" },
        ],
      },
      {
        id: "data-centers",
        kicker: "02",
        heading: "Data centers and power",
        paragraphs: [
          "Nameplate power, IT load, and electricity consumed are not the same sentence. A hall rated for a round number of megawatts is a capacity: the kit it was built to hold. Utilization is how much of that rating is actually in use. Energy over a period is power times time, and only a meter or an explicit estimate is energy. A capacity figure used as if it were last year’s consumption overstates the electrons.",
          "The IEA report on energy and AI distinguishes estimated historical demand from scenario pathways. A scenario is a conditional path. An estimate of the past is still an estimate, not a meter this site collected. The chart marks only the years those pages state. The Brent series on the energy topic is a crude price. It is not a data-center load, and the oil calculator does not price a server hall.",
          "Cooling water, backup generation, and the grid connection are physical constraints. They belong next to power, not inside a chip-revenue line. This edition does not publish a global megawatt database.",
        ],
        links: [
          { href: "/sources#iea-energy-and-ai", label: "IEA Energy and AI" },
          { href: "/topics/energy", label: "Energy topic, which is oil, not server load" },
        ],
      },
      {
        id: "networks",
        kicker: "03",
        heading: "Networks and connectivity",
        paragraphs: [
          "A network count can be people, traffic, or the quality of a path. Internet users as a percent of population, World Bank indicator IT.NET.USER.ZS, is people. It is not bytes, not latency, and not the load on a data center. The indicator page is linked. The country series is not copied into a chart.",
          "Traffic needs a definition of what is counted and who operates the vantage point. Cloudflare Radar is a well-known traffic product. Its API is offered on non-commercial terms. A non-commercial feed is the wrong default for pages that may later be reused, so this edition does not draw it.",
          "Subsea cables and terrestrial fiber are transport edges, in the same family as a pipeline: a mode, a route, a capacity, and a flow, each of which can be blank. No cable is drawn on the Gulf atlas. An electricity cable is still not an oil pipeline, and a data cable is not a power line.",
        ],
        links: [
          { href: "/sources#world-bank-internet-users", label: "World Bank internet users indicator" },
          { href: "/sources#cloudflare-radar-not-used", label: "Why Radar is not used" },
          { href: "/atlas", label: "The atlas remains the oil map" },
        ],
      },
      {
        id: "activity",
        kicker: "04",
        heading: "Digital activity",
        paragraphs: [
          "Activity is whatever the chosen unit says it is. A user percentage, a request, a token, and a revenue line answer different questions. None of them is a wafer, and none of them is training compute. Collapsing them into “demand for AI” hides the unit.",
          "This section has no series. There is no live dashboard and no fabricated current KPI. If a later edition files a dated extract, the chart will say observed, estimate, or forecast in the caption, and the file will sit with the other snapshots. Until then the honest graphic is the absence of one.",
        ],
        links: [{ href: "/methodology", label: "How observed, estimate, and scenario are labeled" }],
      },
      {
        id: "capabilities",
        kicker: "05",
        heading: "AI capabilities and costs",
        paragraphs: [
          "A training-compute figure is an estimate of floating-point operations for a named run. Epoch compiles such estimates for notable models. They are not a meter this site has audited, and they are not a date by which a system does something else. This page states no percent of the way to a general system and no deadline.",
          "MLPerf Inference for the data center scores a fixed workload at a stated benchmark version. The result may be throughput, latency, or a power-related variant. A higher score on one version is not comparable to another version without saying so. It is not a single intelligence index.",
          "Stanford’s AI Index is an annual compilation across many measures. Artificial Analysis publishes a methodology for how it benchmarks models. A composite score mixes tasks. Cost and latency belong beside the score, for a named model and a named test. This edition does not reprint a leaderboard.",
          "A cloud price per hour means something only for an exact configuration: which chip, how many, how much memory, which region, and what commitment. A public page can be read. That reading is not a license to resell the vendor’s table. No hourly price is copied here.",
          "What would weaken the chain: using a scenario terawatt-hour path as if it were history, using wafer area as a chip count, using bookings as shipments, using dollar sales as volumes, or using one benchmark as progress. Financing a multi-year build is a yield question. The bond calculator is that sketch. It is not a valuation of a hall, and the yield it starts from is not a policy rate.",
        ],
        links: [
          { href: "/sources#epoch-notable-models", label: "Epoch notable models" },
          { href: "/sources#mlperf-inference-datacenter", label: "MLPerf Inference, data center" },
          { href: "/sources#stanford-ai-index", label: "Stanford AI Index" },
          { href: "/sources#artificial-analysis-methodology", label: "Artificial Analysis methodology" },
          { href: "/models/bond-sensitivity", label: "Bond sketch for a financing assumption" },
          { href: "/topics/rates-inflation", label: "Rates and inflation" },
        ],
      },
    ],
  },
  {
    id: "why-the-grocery-bill-lags",
    slug: "why-the-grocery-bill-lags",
    topicId: "food-agriculture",
    title: "Why doesn’t my grocery bill fall when world food prices do?",
    deck: "A cheaper cargo is not yet a cheaper loaf.",
    shortAnswer:
      "Euro-area food prices, HICP CP011, rose 33.6% from January 2020 to September 2026. In September 2026 the annual rate was 1.1%: slower, not lower. The FAO commodity index is a different basket. The gap is not a measured lag. Snapshot retrieved 7 November 2026.",
    published: "2026-11-07",
    updated: "2026-11-07",
    locationIds: [],
    sourceIds: ["fao-food-price-index", "eurostat-hicp-food", "faostat-qcl", "faostat-tcl"],
    sections: [
      {
        id: "question",
        kicker: "01",
        heading: "The question",
        paragraphs: [
          "Why does food become more expensive, and why does the bill at the shop not fall in the week a world price does?",
          "A world price is what exporters are paid for a commodity. A grocery bill is what a household pays after that commodity has been grown, moved, milled or packed, and sold. They can move together. They are not the same price. A fall in the first is not a fall in the second. A smaller rise is not a fall at all.",
          "The FAO index below is a table of eight named months, not a chart. The shop prices are Eurostat charts on a different base year and a different basket. Nothing here turns one series into the cause of the other.",
        ],
      },
      {
        id: "two-prices",
        kicker: "02",
        heading: "Two prices, not one chart",
        paragraphs: [
          "The world price in this story is the FAO Food Price Index: international prices of cereals, vegetable oils, dairy, meat, and sugar, weighted by 2014–2016 export shares, on a 2014–2016 = 100 scale. The table copies eight months from the 6 November 2026 release. January 2020 is 102.5. March 2022 is 160.2, the high point of the headline from then through October 2026, when the index is 133.9. The groups do not peak together. Oils are highest in that March, cereals in May 2022, dairy in June 2022, sugar in September 2023, and meat only in May 2026. FAO says the newest meat months still mix projected and observed prices, so the headline can be revised. The shop charts underneath are a different object.",
          "The shop side is Eurostat’s food index, code CP011, not the wider “food and non-alcoholic beverages” aggregate. The geography is the euro area’s changing composition: EA21 from 2026, not a fixed list of countries and not the EU-27. The index is 2015 = 100. It is not a Dutch receipt. In this extract the level is 107.2 in January 2020 and 143.22 in September 2026, the last food month. Dividing those two Eurostat points gives a rise of about 33.6 percent. That division is ours. Eurostat is not responsible for it. There is no October 2026 food observation in the file. The dataset was updated on 4 November 2026.",
        ],
        links: [
          { href: "/sources#fao-food-price-index", label: "FAO Food Price Index, source note" },
          { href: "/sources#eurostat-hicp-food", label: "Eurostat food prices, source note" },
        ],
      },
      {
        id: "level",
        kicker: "03",
        heading: "Slower inflation, higher bill",
        paragraphs: [
          "Inflation is a rate of change. The price level is where the index stands. Eurostat’s own annual rate for euro-area food peaks at 17.9 percent in March 2023. All-items inflation in the same euro area peaks earlier, at 10.6 percent in October 2022. The world commodity index peaked in March 2022. Three peaks, three objects. The dates can be put in a sentence. They are not an estimate of how many months a cargo price takes to reach a shelf.",
          "By September 2026 the food inflation rate is 1.1 percent. That is a slow rise, not a fall. The level is still 143.22, above January 2020. Since January 2019, one food month in this extract has a negative rate: April 2021, minus 0.1 percent. The sketch underneath is the same idea with numbers you can edit. It is not the Eurostat index. A bill falls only when the change itself is negative.",
        ],
        links: [{ href: "/topics/rates-inflation/when-yields-move", label: "A yield is not a policy rate, either" }],
      },
      {
        id: "path",
        kicker: "04",
        heading: "Five questions for any shock",
        paragraphs: [
          "The same path reads a drought, an export ban, a fuel or fertilizer shock, a closed route, or a war. First, where production is concentrated, and in which year. Second, how much of that crop can be exported, which is not the harvest. Third, which route carries it and who imports along that route. Fourth, what stocks, substitutes, or the next planting could absorb. Fifth, what still sits in mills, wages, packaging, and old contracts before the receipt moves. Select a step. The buttons for shocks only open the question they belong to. They are not arrows of grain.",
          "Where the tonnes are, and how 2021 compares with 2024, is a separate question with its own page. Production is not exports. Seed is not oil. Tonnes are not dollars. The Gulf atlas remains the oil corridor: same kind of route question, no grain ships and no AIS.",
          "The worked example is the Black Sea grain corridor, inside this frame and not the whole story. United Nations pages, retrieved 7 November 2026, date the Joint Coordination Centre to 27 July 2022 and say the Initiative was not renewed after 17 July 2023. While it ran, over 32 million metric tons of grain and foodstuffs went to 45 countries, from Odesa, Chornomorsk and Yuzhny/Pivdennyi. That total is not a FAOSTAT share. A shift in who exports between 2021 and 2024 does not prove replacement, and it does not make the war the cause of the 17.9 percent. Shipping in 2026 is not described. The next drought or ban is read with the same five questions.",
        ],
        links: [
          { href: "/topics/food-agriculture/where-wheat-comes-from", label: "Where the world’s wheat comes from" },
          { href: "/atlas", label: "Atlas, crops and the Gulf" },
          { href: "/models/oil-exposure", label: "Oil exposure" },
        ],
      },
      {
        id: "lag",
        kicker: "05",
        heading: "Why a fall can be late",
        paragraphs: [
          "Someone along the chain may already have bought. A retailer may be inside a contract. Inventory bought at the old price is still on the shelf. Financing that inventory is a yield question: the bond sketch shows how a yield you type changes a holding. It is not a food forecast and not the policy rate.",
          "The lag is not one number. This page refuses a pass-through coefficient, because none has been estimated here. If fuel, wages, or packaging rise while the commodity falls, the receipt can still go up. The commodity index will not show that. It does not contain the wage.",
        ],
        links: [{ href: "/models/bond-sensitivity", label: "Bond sensitivity" }],
      },
      {
        id: "limits",
        kicker: "06",
        heading: "What you can say afterward",
        paragraphs: [
          "You can say that the world price and the shop price are different objects, in different baskets and different places. You can say that a smaller positive change leaves the price level higher. You can name the steps where a move can stall: harvest, energy, stocks, trade, transport, processing, and contracts. You can point at the oil model and the bond model as tools for a cost you type, not as the cause of a loaf.",
          "You cannot say how many cents of a wheat move reached a particular shop, or that food will be cheaper next season. No pass-through is estimated, and no forecast is made. The notes below keep the dates, the flags, and the licence limits in one place.",
        ],
        links: [
          { href: "/methodology", label: "Methodology" },
          { href: "/sources#fao-food-price-index", label: "FAO rights, as checked" },
        ],
      },
    ],
  },
  {
    id: "where-wheat-comes-from",
    slug: "where-wheat-comes-from",
    topicId: "food-agriculture",
    title: "Where does the world’s wheat come from — and what changed after 2022?",
    deck: "Reported export tonnes in 2021 and 2024, and why a harvest is not a shipment.",
    shortAnswer: "",
    published: "2026-11-07",
    updated: "2026-11-07",
    locationIds: [],
    sourceIds: ["faostat-qcl", "faostat-tcl", "un-black-sea-grain-initiative"],
    sections: [
      {
        id: "maps",
        kicker: "01",
        heading: "Two maps: 2021 and 2024",
        paragraphs: [
          "The maps colour each country’s share of the sum of reported wheat export tonnes. That sum is not unique world trade. A tonne can be counted again if it is re-exported. The maps do not show who bought from whom, and they do not show import dependency.",
          "2024 is the latest complete year in this FAOSTAT trade extract, a bulk file dated 23 July 2026 and retrieved on 7 November 2026. 2021 is the comparison year already in the same file. Production in the companion extract is a bulk file dated 23 December 2025. Neither file is a live feed.",
          "Russia and Ukraine are outlined so the eye can find them. The outline is not a claim about borders, and it is not a measure of occupied territory. Other countries stay in the colour scale. A country with no figure is the pale ground, not white. White, where it appears, is a reported zero. Small states omitted by the 1:110m coastline remain in the total and in the atlas table, even when they have no shape here.",
          "The same geometry is on the atlas, where you can change the crop, the measure, the year, the frame, and the country. This page holds still on wheat export quantity so the 2021 and 2024 pictures can be read together.",
        ],
      },
      {
        id: "exporters",
        kicker: "02",
        heading: "Who ships, in tonnes",
        paragraphs: [
          "The table lists the six largest reported exporters in 2024, with their 2021 figures beside them. Shares are that country’s tonnes divided by the sum of every reported country export in the file for that year. Missing cells are left out of the sum. Zero would be included. A blank is not zero.",
          "Russia’s 2024 export quantity is flag X. The file’s note says the figure is estimated using a trading-partners database. That is not the same note as Russia’s 2024 wheat production, which is also flag X and is marked “Unofficial figure”.",
          "In 2024 the six are Russia, Canada, the United States, Ukraine, Australia and France, in that order. In 2021 Australia reported more export tonnes than Russia. The ranking changed. This page does not explain the change. Canada, the United States, Australia and France carry flag A on the 2024 export quantity in this file. Ukraine’s 2024 export quantity is also flag A. Flag A does not repair the territory problem described below.",
        ],
      },
      {
        id: "harvest",
        kicker: "03",
        heading: "Harvest is not export",
        paragraphs: [
          "Production and export quantity are different FAOSTAT elements. A large harvest can stay at home. A large export can include grain that was not grown in that country in that year. The bars put the two numbers on one scale for Russia and Ukraine in 2024 only. They are not a balance of trade.",
          "Read the bars as two questions, not as a remainder. Harvested tonnes answer where the crop was reported. Exported tonnes answer what left in the trade statistics. Subtracting them does not produce domestic use, stocks, or seed. Those series are not in this extract. Sunflower seed and sunflower oil are a further warning of the same kind: the seed is not the oil, and crude sunflower-oil production in this file has 2021 and 2023, not 2024.",
        ],
      },
      {
        id: "black-sea",
        kicker: "04",
        heading: "The Black Sea, 2022–2023",
        paragraphs: [
          "The dates below are context for why a reader compares 2021 with 2024. They are not a measured cause of any price, and they are not a FAOSTAT share. This page does not describe shipping in 2026.",
          "United Nations pages, retrieved 7 November 2026, date the Joint Coordination Centre to 27 July 2022 and say the Initiative was not renewed after 17 July 2023. While it ran, over 32 million metric tons of grain and foodstuffs went to 45 countries, from Odesa, Chornomorsk and Yuzhny/Pivdennyi. That total is not the FAOSTAT sum on the maps.",
        ],
      },
      {
        id: "limits",
        kicker: "05",
        heading: "What this cannot tell you",
        paragraphs: [
          "It cannot tell you why a share changed. It cannot tell you a price. It cannot tell you bilateral flows or which importer depends on which exporter. Summed reports can include re-exports, so the total is not unique world trade.",
          "Ukraine’s 2021 figures and its 2024 figures are not a like-for-like territory. This file does not state how FAOSTAT treated occupied areas, so the two years are not evidence that the war caused a harvest, an export, or a grocery price. 2024 is the latest complete wheat year here. 2025 and 2026 are not in the file.",
        ],
        links: [
          { href: "/topics/food-agriculture/why-the-grocery-bill-lags", label: "Why the grocery bill lags" },
          { href: "/atlas#crops", label: "Sunflower oil, on the same crop map" },
          { href: "/topics", label: "All questions" },
        ],
      },
    ],
  },
  {
    id: "dunkelflaute",
    slug: "dunkelflaute",
    topicId: "energy",
    title: "Dunkelflaute: why Dutch power prices spike when wind and sun drop, and what solves it",
    deck: "A dark, still week is a shortage of flexible capacity, not of annual kilowatt-hours.",
    shortAnswer: "",
    published: "2026-12-13",
    updated: "2026-12-13",
    locationIds: [],
    sourceIds: [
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
    ],
    sections: [
      {
        id: "happened",
        kicker: "01",
        heading: "What happened on 3–7 December 2026",
        paragraphs: [
          "The annual mix is context, not the event. In 2025, CBS table 82610NED puts normalised gross renewable electricity at 66,447 million kWh, 55.07% of Dutch consumption. The same cell was 50.62% in 2024. CBS’s own summary rounds those to 66 billion kWh, 55%, and 51%. Normalised means weather-corrected. It is not the metered year. Table 86266NED, gross production, central and decentral together, totals 136,198 GWh in 2025. Wind plus solar is 43.1% of that total. Fossil fuels are 48.0%, of which gas is 36.3% and coal 7.5%. The 55% and the 43% use different denominators. 2025 is revised provisional.",
          "The week itself is Energy-Charts public net generation and load, 15-minute, retrieved 13 December 2026, licence CC BY 4.0 with attribution to energy-charts.info. The snapshot runs from 13 December 2025 00:00 through 12 December 2026 23:45, Europe/Amsterdam. Five quarter-hours are blank and are not filled with zero. Over that window, Dutch wind plus solar averages 5.96 GW and gas 4.26 GW. From 3 through 7 December, wind plus solar averages 0.63 GW and gas 9.73 GW. Coal averages 3.25 GW and nuclear 0.48 GW. Load averages 15.0 GW. Residual load, load minus wind minus solar, averages 14.4 GW.",
          "Germany, same civil dates and the same public series, was not in a different weather system. German wind and solar average 4.99 GW in the five days, against 25.1 GW over the twelve months. German gas averages 17.9 GW against 7.1 GW. German residual load averages 58.0 GW against 28.6 GW. The lines on the chart are hourly means. The shaded band is the five days.",
        ],
      },
      {
        id: "capacity",
        kicker: "02",
        heading: "A capacity problem, not an energy problem",
        paragraphs: [
          "Residual load on the next chart is observed. The dashed line is illustrative: the mean of the observed hours in that window, held flat, so the energy matches and the shape does not. It cannot follow the swings. On 7 December the hourly residual was about 15.7 GW at 15:00 and 16.7 GW at 17:00, after solar had dropped out. The lowest night hour in the five days was 11.89 GW, at 01:00 on 3 December. The floor stayed high all week. The evening ramp is a further gigawatt on top of that floor.",
          "Sort every complete hour in the twelve-month snapshot, highest residual first. The highest hour is 19.03 GW, at 17:00 on 26 January 2026. The 500th-highest hour is 14.06 GW. The gap is 4.97 GW. Everything above that 500th hour is needed for under 500 hours a year. The December week did not set the annual peak. Its fact is that the floor did not fall. A quarter-hour count moves the gap by a few tenths of a gigawatt. The chart stays hourly so the axis is hours.",
          "Firm capacity did run. Nuclear held about half a gigawatt. Coal and gas ran too, and gas did most of the moving. A flat block equal to average energy is not the same thing as a plant that can stay on. Baseload, in the sense of megawatts that do not depend on the wind, did provide firm capacity. It did not trace the residual. Batteries are the other shape: CBS reports 315 GWh from batteries in 2025 and 753 MW of electrical capacity at year-end, 0.2% of gross generation. The table does not state a storage energy in megawatt-hours.",
          "Interconnection meets the same weather. The German series above is the observation. A neighbour whose wind and solar have also dropped cannot be treated as a spare Dutch power station.",
        ],
      },
      {
        id: "solutions",
        kicker: "03",
        heading: "What can cover days, and what cannot",
        paragraphs: [
          "The table compares options on duration, cost structure, CO2 and scale. A cell is filled only when a source retrieved on 13 December 2026 states it. Missing money, in the government’s words, is the gap between what a plant earns in the energy market and the fixed cost of being available. Fewer running hours, because wind and solar take the hours in between, is the pressure the letter describes on gas plants. Regulation (EU) 2024/1747 tells each member state to assess flexibility needs at least by season, by day and by hour, and to consider demand response and storage. It does not pick a technology or a price.",
          "TenneT’s Monitor Voorzieningszekerheid 2026 is a set of scenarios, not a forecast of one future year. The government letter of 19 June 2026 publishes the comparison. In the 2026 monitor, loss-of-load expectation in 2030 is 7.2–10.8 hours a year, against a working target of four hours. In 2035 the same monitor’s range is 37.3–46.0 hours, and expected energy not served is 50.8–78.1 GWh. ERAA 2025, as printed in that letter after ACER’s amended approval on 24 April 2026, shows 12.0 hours in 2030 and 17.87 hours in 2035. A sensitivity with lower electricity demand across the EU brings the 2030 figure in the Dutch monitor down to 0.9 hours. TenneT’s own report says the four-hour figure is not yet a formally approved reliability standard. The letter calls the results an average of 360 simulations per target year, not an exact prediction.",
        ],
      },
      {
        id: "means",
        kicker: "04",
        heading: "Prices, supply, and who is buying",
        paragraphs: [
          "Prices are not drawn. Energy-Charts labels the Netherlands and DK1 day-ahead responses CC BY 4.0 from Bundesnetzagentur | SMARD.de. SMARD’s data-use page, read the same day, says wholesale-price licensing is under review in the HEDWIG proceeding. This edition does not republish the series and does not take prices from EPEX. On 3 December 2026, 16:45–17:00, the Netherlands price was €925.32/MWh. The same quarter in DK1 was €1,004.02/MWh. The highest Netherlands quarter in the five days was €929.57/MWh at 18:00 that day. Of the 120 hours, 29 had an hourly mean above €500/MWh. A count of 41 such hours was not reproduced. The deepest wind, on 5 and 6 December, did not hold the highest prices.",
          "The government letter expects price spikes to become more frequent if nothing is done, and it chooses a market-wide capacity mechanism as insurance against that. Participants would stay in the energy market and receive an extra payment toward fixed costs, in return for being available in scarce hours. The letter’s own illustration, if Dutch design choices resembled Belgium’s, is €300–600 million a year. Belgium’s auctioned capacity cost €183 million for 2025–2026 and €125 million for 2026–2027, for almost three times less capacity than the Netherlands might need. The letter says the balance of costs and benefits can come out positive or negative, and that the charge would land on users, with a preference in the EU state-aid rules for charging the scarce hours. Those are illustrations and a policy choice, not a tariff.",
          "Security of supply in the letter is the ability to meet demand at every moment with production, storage, demand response and imports. The December week is one observed moment when wind and solar did not do that job. Investment follows the hours that pay. A plant, a battery or a factory that is only needed for the thin top of the duration curve does not recover a capital cost from those hours alone. That is the case for the capacity payment. It is not, by itself, a design.",
          "Data centres are a buyer on this system, not a source. CBS reported that electricity supplied to data centres was 5.0% of Dutch electricity consumption in 2025, 5,664 GWh, provisional. Facilities inside universities and hospitals, an estimated 142 GWh, are outside that share. The government letter says the higher demand path in the 2026 monitor, compared with the year before, is driven in particular by new electricity demand from data centres. That is a scenario assumption about the future, not the 5.0% already measured. The letter also says data centres, like the inflexible part of industry, have limited room to move their load. The digital-infrastructure theme is where that chain is followed.",
        ],
        links: [
          { href: "/topics/digital-infrastructure", label: "Digital infrastructure, including Dutch data centres" },
          { href: "/topics/energy/the-hormuz-question", label: "The oil chain, where a gas buyer is one of the exposed parties" },
        ],
      },
      {
        id: "method",
        kicker: "05",
        heading: "Sources and method",
        paragraphs: [
          "Generation and load are a static snapshot. Residual load is recomputed as load minus wind minus solar. Hourly points are the mean of four quarter-hours; an hour with a missing quarter is left blank. German values are hourly means of the same kind of file. Shares of Dutch gross generation are computed from CBS gigawatt-hours, not copied from the rounded percent column. Nothing in the charts is a forecast. The TenneT and ERAA figures are scenario averages. The flat line is illustrative. A 2030 target of 75% renewable generation is not stated: the government pages checked do not put it in those words. No network-company series is used. No EPEX file is used. The price path is not in the repository.",
        ],
      },
    ],
  },
];

export function articleBySlug(topicId: string, slug: string) {
  return articles.find((article) => article.topicId === topicId && article.slug === slug);
}

export function articlesForTopic(topicId: string) {
  return articles.filter((article) => article.topicId === topicId);
}

export function countWords(article: Article) {
  const text = [article.title, article.deck, article.shortAnswer ?? "", ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

/** About 230 words a minute, at least one minute. */
export function readingMinutes(article: Article) {
  return Math.max(1, Math.round(countWords(article) / 230));
}
