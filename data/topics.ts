import type { AreaId, Topic } from "@/types";

export const topics: Topic[] = [
  {
    id: "conceptual-framework-gaap-hierarchy",
    areaId: "area-1",
    name: "Conceptual framework and GAAP hierarchy",
    summary:
      "Objectives, qualitative characteristics, elements, recognition, measurement, and the order of authoritative U.S. GAAP sources.",
  },
  {
    id: "financial-statement-preparation",
    areaId: "area-1",
    name: "Balance sheet, income statement, and comprehensive income preparation",
    summary:
      "How general-purpose statements are organized, classified, and tied together for for-profit entities.",
  },
  {
    id: "statement-of-cash-flows",
    areaId: "area-1",
    name: "Statement of cash flows, direct and indirect methods",
    summary:
      "Operating, investing, and financing classifications plus the mechanics of direct and indirect operating cash flow.",
  },
  {
    id: "notes-and-disclosures",
    areaId: "area-1",
    name: "Notes to the financial statements and required disclosures",
    summary:
      "Disclosure objectives, significant accounting policies, estimates, risks, commitments, and subsequent-event context.",
  },
  {
    id: "employee-benefit-plan-financial-statements",
    areaId: "area-1",
    name: "Financial statements for employee benefit plans",
    summary:
      "Plan-level statements focused on net assets available for benefits and changes in those net assets.",
  },
  {
    id: "public-company-reporting",
    areaId: "area-1",
    name: "Public company reporting topics: EPS and segment reporting",
    summary:
      "Basic and diluted EPS, reportable operating segments, and public-company presentation requirements.",
  },
  {
    id: "not-for-profit-financial-statements",
    areaId: "area-1",
    name: "Not-for-profit entity financial statements",
    summary:
      "Net asset classes, donor restrictions, contribution accounting, expenses by nature and function, and liquidity disclosures.",
  },
  {
    id: "governmental-accounting-foundations",
    areaId: "area-1",
    name: "Foundational state and local government concepts",
    summary:
      "GASB fund types, measurement focus, basis of accounting, and government-wide versus fund financial statements.",
  },
  {
    id: "special-purpose-frameworks",
    areaId: "area-1",
    name: "Special purpose frameworks",
    summary:
      "Cash, modified cash, income tax, regulatory, and contractual bases of accounting, including statement titles and cash-to-accrual conversion issues.",
  },
  {
    id: "financial-statement-ratios-performance-metrics",
    areaId: "area-1",
    name: "Financial statement ratios and performance metrics",
    summary:
      "Profitability, liquidity, solvency, turnover, EBITDA, market metrics, and budget-to-actual variance interpretation from financial statement data.",
  },
  {
    id: "cash-and-cash-equivalents",
    areaId: "area-2",
    name: "Cash and cash equivalents",
    summary:
      "Cash definition, cash equivalents, restricted cash presentation, bank reconciliations, and compensating balances.",
  },
  {
    id: "trade-receivables",
    areaId: "area-2",
    name: "Trade receivables",
    summary:
      "Net realizable value, allowance methods, write-offs, factoring, pledging, and subsequent collections.",
  },
  {
    id: "inventory",
    areaId: "area-2",
    name: "Inventory",
    summary:
      "Cost flow assumptions, lower of cost and net realizable value, purchase terms, freight, shrinkage, and write-downs.",
  },
  {
    id: "prepaid-expenses-and-other-assets",
    areaId: "area-2",
    name: "Prepaid expenses and other assets",
    summary:
      "Expense deferrals, amortization patterns, current versus noncurrent classification, and impairment indicators.",
  },
  {
    id: "property-plant-equipment",
    areaId: "area-2",
    name: "Property, plant, and equipment including depreciation methods",
    summary:
      "Capitalization, depreciation, disposals, asset retirement costs, impairment, and subsequent expenditures.",
  },
  {
    id: "finite-lived-intangible-assets",
    areaId: "area-2",
    name: "Finite-lived intangible assets",
    summary:
      "Recognition, amortization, useful life, impairment, and the difference between purchased and internally generated intangibles.",
  },
  {
    id: "investments-fair-value",
    areaId: "area-2",
    name: "Investments in financial assets at fair value",
    summary:
      "Trading, available-for-sale, and other fair-value financial assets, including investment income, realized gains and losses, unrealized effects, and carrying amount.",
  },
  {
    id: "investments-amortized-cost",
    areaId: "area-2",
    name: "Investments in financial assets at amortized cost",
    summary:
      "Held-to-maturity debt securities, effective-interest amortization, carrying amount, interest income, and credit-loss allowances.",
  },
  {
    id: "equity-method-investments",
    areaId: "area-2",
    name: "Equity method investments",
    summary:
      "Significant influence indicators, income pickup, dividends, basis-difference amortization, and investment carrying amount rollforwards.",
  },
  {
    id: "payables-and-accrued-liabilities",
    areaId: "area-2",
    name: "Payables and accrued liabilities",
    summary:
      "Obligating events, accrual accounting, vendor payables, accrued expenses, payroll liabilities, and contingencies links.",
  },
  {
    id: "asset-retirement-exit-obligations",
    areaId: "area-2",
    name: "Asset retirement obligations and exit liabilities",
    summary:
      "ARO initial measurement, accretion, asset depreciation, exit and disposal cost recognition, and liability timing from contractual or communicated obligations.",
  },
  {
    id: "long-term-debt",
    areaId: "area-2",
    name: "Long-term debt: notes, bonds payable, and debt covenants",
    summary:
      "Amortized cost, effective interest, issuance discounts and premiums, extinguishments, and covenant calculations.",
  },
  {
    id: "equity-accounts",
    areaId: "area-2",
    name: "Equity accounts",
    summary:
      "Common and preferred stock, additional paid-in capital, retained earnings, dividends, treasury stock, and OCI.",
  },
  {
    id: "deferred-taxes-income-taxes",
    areaId: "area-3",
    name: "Deferred taxes and income tax accounting",
    summary:
      "Current and deferred tax provision, temporary and permanent differences, valuation allowances, uncertain tax positions, and income tax journal entries.",
  },
  {
    id: "accounting-changes-error-corrections",
    areaId: "area-3",
    name: "Accounting changes and error corrections",
    summary:
      "Changes in principle, estimate, and reporting entity, plus retrospective restatement for material errors.",
  },
  {
    id: "contingencies-and-commitments",
    areaId: "area-3",
    name: "Contingencies and commitments",
    summary:
      "Loss contingency recognition, gain contingency treatment, disclosure thresholds, guarantees, and commitments.",
  },
  {
    id: "revenue-recognition",
    areaId: "area-3",
    name: "Revenue recognition under ASC 606",
    summary:
      "The five-step model, performance obligations, transaction price, allocation, and recognition over time versus point in time.",
  },
  {
    id: "fair-value-measurements",
    areaId: "area-3",
    name: "Fair value measurements",
    summary:
      "Fair value hierarchy, market participant assumptions, highest and best use, principal market, unit of account, and market, income, or cost valuation approaches.",
  },
  {
    id: "lessee-accounting",
    areaId: "area-3",
    name: "Lessee accounting under ASC 842",
    summary:
      "Lease identification, classification, right-of-use assets, lease liabilities, and finance versus operating lease expense patterns.",
  },
  {
    id: "business-combinations",
    areaId: "area-3",
    name: "Business combinations",
    summary:
      "Acquisition method basics, identifiable assets and liabilities, goodwill, bargain purchases, and measurement period adjustments.",
  },
  {
    id: "consolidated-financial-statements",
    areaId: "area-3",
    name: "Consolidated financial statements",
    summary:
      "Control, elimination entries, noncontrolling interests, intercompany transactions, and consolidation presentation.",
  },
  {
    id: "foreign-currency",
    areaId: "area-3",
    name: "Foreign currency transactions and translation",
    summary:
      "Transaction gains and losses, functional currency, current-rate translation, remeasurement, and CTA.",
  },
  {
    id: "nonreciprocal-nonmonetary-transfers",
    areaId: "area-3",
    name: "Nonreciprocal transfers and nonmonetary transactions",
    summary:
      "Contribution-like transfers, exchanges without monetary consideration, commercial substance, and fair value measurement.",
  },
  {
    id: "research-development-software",
    areaId: "area-3",
    name: "R&D costs and internal-use software costs",
    summary:
      "Research and development expensing, software capitalization stages, amortization, and impairment.",
  },
  {
    id: "subsequent-events",
    areaId: "area-3",
    name: "Subsequent events",
    summary:
      "Recognized versus nonrecognized subsequent events, evaluation period, disclosure, and reissuance considerations.",
  },
  {
    id: "compensation-benefits-pensions",
    areaId: "area-3",
    name: "Compensation and benefits including pensions",
    summary:
      "Compensated absences, bonuses, share-based compensation basics, defined benefit costs, funded status, and pension OCI.",
  },
  {
    id: "derivatives-and-hedging",
    areaId: "area-3",
    name: "Derivatives and hedging",
    summary:
      "Derivative recognition at fair value, basic hedge documentation, fair value hedges, cash flow hedges, and ineffectiveness.",
  },
];

export function getTopicsByArea(areaId: AreaId) {
  return topics.filter((topic) => topic.areaId === areaId);
}

export function getTopic(topicId: string) {
  return topics.find((topic) => topic.id === topicId);
}
