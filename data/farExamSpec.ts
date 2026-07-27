import type { AreaId, FarSkillLevel } from "@/types";

export interface FarContentAreaSpec {
  areaId: AreaId;
  label: string;
  weightRange: [number, number];
  midpoint: number;
}

export interface FarBlueprintGroup {
  id: string;
  areaId: AreaId;
  code: string;
  title: string;
  officialScope: string;
  priority: "P0" | "P1";
  targetMcqs: number;
  targetTbs: number;
  topicIds: string[];
  skillFocus: FarSkillLevel[];
}

export const FAR_CONTENT_AREAS: FarContentAreaSpec[] = [
  {
    areaId: "area-1",
    label: "Financial Reporting",
    weightRange: [30, 40],
    midpoint: 35,
  },
  {
    areaId: "area-2",
    label: "Select Balance Sheet Accounts",
    weightRange: [30, 40],
    midpoint: 35,
  },
  {
    areaId: "area-3",
    label: "Select Transactions",
    weightRange: [25, 35],
    midpoint: 30,
  },
];

export const FAR_SKILL_TARGETS: Record<
  FarSkillLevel,
  { range: [number, number]; midpoint: number }
> = {
  "Remembering and Understanding": { range: [5, 15], midpoint: 10 },
  Application: { range: [45, 55], midpoint: 50 },
  Analysis: { range: [35, 45], midpoint: 40 },
};

export const FAR_EXAM_FORMAT = {
  mcqCount: 50,
  simulationCount: 7,
  minutes: 240,
  testlets: [
    { id: "mcq-1", label: "MCQ testlet 1", mcqs: 25, simulations: 0 },
    { id: "mcq-2", label: "MCQ testlet 2", mcqs: 25, simulations: 0 },
    { id: "tbs-1", label: "TBS testlet 1", mcqs: 0, simulations: 2 },
    { id: "tbs-2", label: "TBS testlet 2", mcqs: 0, simulations: 3 },
    { id: "tbs-3", label: "TBS testlet 3", mcqs: 0, simulations: 2 },
  ],
};

export const FAR_PRIMARY_PREP_TARGETS = {
  mcqs: 1800,
  simulations: 120,
  formulaDrills: 150,
  uniqueMcqsAttemptedGate: 1500,
  cpaLevelMcqExposureGate: 900,
  uniqueSimulationsAttemptedGate: 90,
  fullExamGate: 4,
  minimumGroupAccuracy: 70,
  readyScore: 85,
};

export const farBlueprintGroups: FarBlueprintGroup[] = [
  {
    id: "far-1a",
    areaId: "area-1",
    code: "I-A",
    title: "General-purpose financial reporting: for-profit business entities",
    officialScope:
      "Balance sheet, income statement, comprehensive income, statement of changes in equity, cash flows, consolidated statements, and notes.",
    priority: "P0",
    targetMcqs: 210,
    targetTbs: 14,
    topicIds: [
      "financial-statement-preparation",
      "statement-of-cash-flows",
      "notes-and-disclosures",
      "consolidated-financial-statements",
      "foreign-currency",
    ],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-1b",
    areaId: "area-1",
    code: "I-B",
    title: "General-purpose financial reporting: NFP entities",
    officialScope:
      "NFP statement presentation, donor restrictions, releases, cash flows, notes, and expenses by nature and function.",
    priority: "P0",
    targetMcqs: 90,
    targetTbs: 6,
    topicIds: ["not-for-profit-financial-statements"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-1c",
    areaId: "area-1",
    code: "I-C",
    title: "State and local government concepts",
    officialScope:
      "Measurement focus, basis of accounting, and purpose of governmental, proprietary, and fiduciary funds.",
    priority: "P1",
    targetMcqs: 60,
    targetTbs: 4,
    topicIds: ["governmental-accounting-foundations"],
    skillFocus: ["Remembering and Understanding", "Application"],
  },
  {
    id: "far-1d",
    areaId: "area-1",
    code: "I-D",
    title: "Public company reporting topics",
    officialScope:
      "SEC filing forms and selected items, plus basic and diluted EPS with common dilutive securities.",
    priority: "P0",
    targetMcqs: 90,
    targetTbs: 5,
    topicIds: ["public-company-reporting"],
    skillFocus: ["Application"],
  },
  {
    id: "far-1e",
    areaId: "area-1",
    code: "I-E",
    title: "Special purpose frameworks",
    officialScope:
      "Cash, modified-cash, income-tax, regulatory, and contractual bases, including statement titles and conversions.",
    priority: "P0",
    targetMcqs: 80,
    targetTbs: 5,
    topicIds: ["special-purpose-frameworks"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-1f",
    areaId: "area-1",
    code: "I-F",
    title: "Financial statement ratios and performance metrics",
    officialScope:
      "Profitability, liquidity, solvency, turnover, market metrics, EBITDA, dividend payout, and budget-to-actual variances.",
    priority: "P0",
    targetMcqs: 100,
    targetTbs: 8,
    topicIds: ["financial-statement-ratios-performance-metrics"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2a",
    areaId: "area-2",
    code: "II-A",
    title: "Cash and cash equivalents",
    officialScope:
      "Cash equivalents, restricted cash, bank-to-book reconciliation, and unreconciled balance investigation.",
    priority: "P1",
    targetMcqs: 50,
    targetTbs: 3,
    topicIds: ["cash-and-cash-equivalents"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2b",
    areaId: "area-2",
    code: "II-B",
    title: "Trade receivables",
    officialScope:
      "Allowance methods, credit losses, returns, secured borrowing, factoring, assignment, pledging, and rollforwards.",
    priority: "P0",
    targetMcqs: 65,
    targetTbs: 4,
    topicIds: ["trade-receivables"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2c",
    areaId: "area-2",
    code: "II-C",
    title: "Inventory",
    officialScope:
      "Costing, ownership, LCNRV/LCM, rollforwards, cutoff, consignment, and subledger reconciliation.",
    priority: "P0",
    targetMcqs: 65,
    targetTbs: 4,
    topicIds: ["inventory"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2d",
    areaId: "area-2",
    code: "II-D",
    title: "Property, plant, and equipment",
    officialScope:
      "Capitalization, depreciation, disposal, impairment, held-for-sale classification, rollforwards, and subledger reconciliation.",
    priority: "P0",
    targetMcqs: 80,
    targetTbs: 6,
    topicIds: ["property-plant-equipment"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2e1",
    areaId: "area-2",
    code: "II-E1",
    title: "Investments: financial assets at fair value",
    officialScope:
      "Fair-value investment classification, carrying amount, income, realized/unrealized effects, journal entries, and impairment.",
    priority: "P0",
    targetMcqs: 55,
    targetTbs: 4,
    topicIds: ["investments-fair-value"],
    skillFocus: ["Application"],
  },
  {
    id: "far-2e2",
    areaId: "area-2",
    code: "II-E2",
    title: "Investments: financial assets at amortized cost",
    officialScope:
      "Held-to-maturity debt securities, effective-interest schedules, carrying amount, income, and credit-loss allowances.",
    priority: "P0",
    targetMcqs: 50,
    targetTbs: 3,
    topicIds: ["investments-amortized-cost"],
    skillFocus: ["Application"],
  },
  {
    id: "far-2e3",
    areaId: "area-2",
    code: "II-E3",
    title: "Investments: equity method",
    officialScope:
      "Significant influence, income pickup, dividends, basis differences, amortization, and investment carrying amount.",
    priority: "P0",
    targetMcqs: 45,
    targetTbs: 3,
    topicIds: ["equity-method-investments"],
    skillFocus: ["Application"],
  },
  {
    id: "far-2f",
    areaId: "area-2",
    code: "II-F",
    title: "Intangible assets",
    officialScope:
      "Finite and indefinite-lived intangibles, purchased software, cloud computing arrangements, amortization, and impairment.",
    priority: "P1",
    targetMcqs: 60,
    targetTbs: 4,
    topicIds: ["finite-lived-intangible-assets", "research-development-software"],
    skillFocus: ["Application"],
  },
  {
    id: "far-2g",
    areaId: "area-2",
    code: "II-G",
    title: "Payables, accrued liabilities, AROs, and exit costs",
    officialScope:
      "AP/accrual cutoffs, asset retirement obligations, exit/disposal liabilities, payroll liabilities, and reconciliations.",
    priority: "P0",
    targetMcqs: 60,
    targetTbs: 4,
    topicIds: ["payables-and-accrued-liabilities", "asset-retirement-exit-obligations"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2h",
    areaId: "area-2",
    code: "II-H",
    title: "Debt: notes, bonds, and covenant compliance",
    officialScope:
      "Effective interest, discounts, premiums, debt issuance costs, modification versus extinguishment, and covenant calculations.",
    priority: "P0",
    targetMcqs: 65,
    targetTbs: 5,
    topicIds: ["long-term-debt"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-2i",
    areaId: "area-2",
    code: "II-I",
    title: "Equity",
    officialScope:
      "Stock issuances, dividends, splits, treasury stock, APIC, retained earnings, and pass-through capital account activity.",
    priority: "P1",
    targetMcqs: 35,
    targetTbs: 2,
    topicIds: ["equity-accounts"],
    skillFocus: ["Application"],
  },
  {
    id: "far-3a",
    areaId: "area-3",
    code: "III-A",
    title: "Accounting changes and error corrections",
    officialScope:
      "Prospective versus retrospective application, prior-period adjustments, retained earnings, comparative statements, and disclosures.",
    priority: "P0",
    targetMcqs: 70,
    targetTbs: 5,
    topicIds: ["accounting-changes-error-corrections"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-3b",
    areaId: "area-3",
    code: "III-B",
    title: "Contingencies and commitments",
    officialScope:
      "Recognition, disclosure, measurement, guarantees, commitments, legal letters, board minutes, and support review.",
    priority: "P0",
    targetMcqs: 65,
    targetTbs: 4,
    topicIds: ["contingencies-and-commitments"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-3c",
    areaId: "area-3",
    code: "III-C",
    title: "Revenue recognition",
    officialScope:
      "ASC 606 five-step model, contract modifications, variable consideration, contract costs, principal/agent issues, and NFP revenue subtleties.",
    priority: "P0",
    targetMcqs: 130,
    targetTbs: 9,
    topicIds: ["revenue-recognition"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-3d",
    areaId: "area-3",
    code: "III-D",
    title: "Accounting for income taxes",
    officialScope:
      "Current and deferred provision, DTA/DTL, valuation allowances, uncertain tax positions, rate changes, and income tax entries.",
    priority: "P0",
    targetMcqs: 100,
    targetTbs: 7,
    topicIds: ["deferred-taxes-income-taxes"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-3e",
    areaId: "area-3",
    code: "III-E",
    title: "Fair value measurements",
    officialScope:
      "Hierarchy levels, valuation techniques, highest and best use, market participant assumptions, principal market, and unit of account.",
    priority: "P0",
    targetMcqs: 55,
    targetTbs: 4,
    topicIds: ["fair-value-measurements"],
    skillFocus: ["Remembering and Understanding", "Application"],
  },
  {
    id: "far-3f",
    areaId: "area-3",
    code: "III-F",
    title: "Lessee accounting",
    officialScope:
      "Lease classification, ROU assets, lease liabilities, incentives, variable payments, residual value guarantees, purchase options, and expense profiles.",
    priority: "P0",
    targetMcqs: 75,
    targetTbs: 5,
    topicIds: ["lessee-accounting"],
    skillFocus: ["Application", "Analysis"],
  },
  {
    id: "far-3g",
    areaId: "area-3",
    code: "III-G",
    title: "Subsequent events",
    officialScope:
      "Recognized versus nonrecognized events, issuance-date facts, financial statement adjustments, note disclosure, and evaluation-date disclosure.",
    priority: "P1",
    targetMcqs: 45,
    targetTbs: 2,
    topicIds: ["subsequent-events"],
    skillFocus: ["Application", "Analysis"],
  },
];

export function getFarBlueprintGroup(groupId: string) {
  return farBlueprintGroups.find((group) => group.id === groupId);
}

export function getFarBlueprintGroupForTopic(topicId: string) {
  return farBlueprintGroups.find((group) => group.topicIds.includes(topicId));
}
