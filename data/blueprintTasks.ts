import { topics } from "@/data/topics";
import type { BlueprintTask } from "@/types";

const applicationVerbs: Record<string, string> = {
  "statement-of-cash-flows":
    "Prepare cash flow classifications and indirect-method operating cash flow adjustments.",
  "public-company-reporting":
    "Calculate basic EPS, diluted EPS effects, and reportable segment indicators.",
  "not-for-profit-financial-statements":
    "Classify donor restrictions, releases, contribution revenue, and functional expenses.",
  "governmental-accounting-foundations":
    "Determine the proper fund type, basis of accounting, and government-wide conversion effect.",
  "special-purpose-frameworks":
    "Convert selected cash, modified-cash, and income-tax-basis amounts to accrual-basis presentation and identify proper statement titles.",
  "financial-statement-ratios-performance-metrics":
    "Calculate and interpret profitability, liquidity, solvency, turnover, market, and budget-to-actual performance metrics.",
  "trade-receivables":
    "Estimate credit losses, record write-offs and recoveries, and measure receivables at net realizable value.",
  inventory:
    "Compute inventory cost, ownership, cost of goods sold, and lower-of-cost write-downs.",
  "property-plant-equipment":
    "Calculate depreciation, capitalization, impairment indicators, and disposal gains or losses.",
  "investments-fair-value":
    "Measure fair-value financial assets, investment income, realized gains and losses, and unrealized effects in earnings or OCI.",
  "investments-amortized-cost":
    "Compute amortized-cost debt investment carrying amounts, effective-interest income, premium or discount amortization, and credit-loss allowances.",
  "equity-method-investments":
    "Calculate equity-method investment income, dividends, basis-difference amortization, and carrying amount rollforwards.",
  "asset-retirement-exit-obligations":
    "Measure asset retirement obligations, accretion expense, asset depreciation, and exit or disposal liabilities from commitment dates.",
  "long-term-debt":
    "Compute bond issue price, effective interest expense, amortization, carrying amount, and extinguishment effects.",
  "deferred-taxes-income-taxes":
    "Compute current and deferred tax provision amounts, valuation allowance effects, uncertain tax position recognition, and income tax entries.",
  "revenue-recognition":
    "Apply the five-step model, allocate transaction price, and recognize revenue at the proper time.",
  "fair-value-measurements":
    "Classify fair value inputs, select valuation approaches, and apply market participant, principal market, and highest-and-best-use assumptions.",
  "lessee-accounting":
    "Measure lease liability, right-of-use asset, classification, and subsequent lease expense.",
  "business-combinations":
    "Measure identifiable net assets, goodwill, bargain purchase gain, and acquisition-related costs.",
  "consolidated-financial-statements":
    "Prepare consolidation eliminations for investment, intercompany balances, inventory profit, and noncontrolling interest.",
  "foreign-currency":
    "Calculate transaction gains or losses, remeasurement effects, translation adjustments, and functional currency presentation.",
  "compensation-benefits-pensions":
    "Calculate compensated absence accruals, bonus liabilities, funded status, and core pension expense components.",
  "derivatives-and-hedging":
    "Measure derivatives at fair value and classify fair value hedge versus cash flow hedge effects.",
};

export const blueprintTasks: BlueprintTask[] = topics.flatMap((topic) => [
  {
    id: `${topic.id}-ru`,
    areaId: topic.areaId,
    topicId: topic.id,
    skillLevel: "Remembering and Understanding",
    task: `Identify the key definitions, recognition criteria, presentation rules, and common exam traps for ${topic.name}.`,
  },
  {
    id: `${topic.id}-app`,
    areaId: topic.areaId,
    topicId: topic.id,
    skillLevel: "Application",
    task:
      applicationVerbs[topic.id] ??
      `Apply U.S. GAAP or GASB rules to account for, classify, measure, present, or disclose transactions involving ${topic.name}.`,
  },
  {
    id: `${topic.id}-analysis`,
    areaId: topic.areaId,
    topicId: topic.id,
    skillLevel: "Analysis",
    task: `Analyze a realistic FAR scenario for ${topic.name}, identify the correct accounting treatment, and explain why competing treatments are incorrect.`,
  },
]);

export function getBlueprintTasksByTopic(topicId: string) {
  return blueprintTasks.filter((task) => task.topicId === topicId);
}
