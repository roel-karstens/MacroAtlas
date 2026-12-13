/** Printed gross margins checked against the primary filing, not a slide deck. */

export type GrossMarginFiling = {
  id: string;
  company: string;
  period: string;
  /** The percent the filing prints. */
  printedPercent: number;
  printedHow: string;
  /** Macro Atlas division of the two printed lines, in percent. Null when the filing’s own percent is the figure to show. */
  lineRatioPercent: number;
  lineRatioNote: string;
  standard: string;
  sourceId: string;
};

export const grossMarginFilings: GrossMarginFiling[] = [
  {
    id: "nvidia-q3-fy2027",
    company: "NVIDIA",
    period: "Three months ended 25 October 2026 (third quarter of fiscal 2027)",
    printedPercent: 74.8,
    printedHow: "The Form 10-Q prints 74.8% in the quarterly summary and again in the gross-margin discussion.",
    lineRatioPercent: (86676 / 115844) * 100,
    lineRatioNote:
      "Gross profit $86,676 million divided by revenue $115,844 million is 74.8% when rounded to one decimal. Both lines are in the same 10-Q income statement.",
    standard: "US GAAP",
    sourceId: "nvidia-10q-fy2027-q3",
  },
  {
    id: "tsmc-q3-2026",
    company: "TSMC",
    period: "Three months ended 30 September 2026",
    printedPercent: 66,
    printedHow:
      "The consolidated statements print 66 in the percent column beside gross profit. They do not print 66.4.",
    lineRatioPercent: (992378650 / 1494243284) * 100,
    lineRatioNote:
      "Gross profit NT$992,378,650 divided by net revenue NT$1,494,243,284 is 66.4% when rounded to one decimal. That one-decimal ratio is Macro Atlas arithmetic on the two printed lines. It is not taken from a slide deck.",
    standard: "Consolidated statements (percent column is an integer)",
    sourceId: "tsmc-consolidated-2026-q3",
  },
  {
    id: "asml-q3-2026",
    company: "ASML",
    period: "Three months ended 27 September 2026",
    printedPercent: 57.5,
    printedHow: "The US GAAP statements print gross margin 57.5%. The press release prints the same 57.5%. The slide deck is not the source.",
    lineRatioPercent: (6699.8 / 11662.0) * 100,
    lineRatioNote:
      "Gross profit €6,699.8 million divided by total net sales €11,662.0 million is 57.45%. The statements print 57.5%. The difference is rounding of the lines, which are in millions.",
    standard: "US GAAP",
    sourceId: "asml-q3-2026",
  },
];

export const asmlLithographySystemsSoldQ3 = {
  count: 121,
  period: "Three months ended 27 September 2026",
  note: "US GAAP statements, “Sales of lithography systems (in units)”. Lithography systems do not include metrology and inspection systems. Not bookings and not revenue.",
} as const;
