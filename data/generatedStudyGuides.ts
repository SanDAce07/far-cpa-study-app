import type { StudyGuide } from "@/types";

export const generatedStudyGuides: StudyGuide[] = [
  {
    topicId: "special-purpose-frameworks",
    explanation: `Special purpose frameworks are financial reporting bases other than general-purpose U.S. GAAP. FAR commonly tests whether a candidate can identify the basis being used, choose proper statement titles, and convert selected cash-basis or modified-cash-basis amounts to accrual-basis amounts.

The exam trap is assuming "financial statements" always means GAAP statements. A cash-basis or tax-basis statement can be appropriate when clearly described, but its titles and notes should not imply full GAAP compliance.`,
    keyRules: [
      "Cash-basis statements recognize cash receipts and disbursements; accrual statements recognize revenue when earned and expenses when incurred.",
      "Modified cash basis may capitalize selected long-lived assets or record selected liabilities, but it is still a special purpose framework.",
      "Income-tax-basis statements follow tax recognition and measurement rules, not U.S. GAAP.",
      "Statement titles and notes should clearly identify the special purpose framework used.",
    ],
    example: `Cash receipts from customers are adjusted for beginning and ending receivables and unearned revenue to convert to accrual revenue. Do not simply label cash receipts as sales revenue if services were earned before or after cash collection.`,
    commonPitfalls: [
      "Calling tax-basis statements GAAP financial statements.",
      "Ignoring accounts receivable and unearned revenue when converting cash receipts to accrual revenue.",
      "Treating modified cash basis as a free choice to record only favorable accruals.",
      "Using GAAP statement titles when the framework is not GAAP.",
    ],
  },
  {
    topicId: "financial-statement-ratios-performance-metrics",
    explanation: `Ratio and performance-metric questions test whether you can extract the right numerator and denominator from financial statement data, then interpret what the result says about liquidity, solvency, profitability, turnover, market valuation, or budget performance.

FAR ratio questions are usually not about memorizing a number in isolation. They often ask which metric best answers a management objective or which variance driver explains a change.`,
    keyRules: [
      "Liquidity metrics emphasize current assets, quick assets, current liabilities, and near-term cash needs.",
      "Solvency metrics emphasize leverage, debt service capacity, and long-term capital structure.",
      "Profitability metrics compare income measures to sales, assets, equity, or market data.",
      "Turnover metrics use activity measures such as sales, COGS, receivables, inventory, or total assets.",
    ],
    example: `Quick ratio excludes inventory and prepaid assets from current assets. If current assets are $500,000, inventory is $140,000, and current liabilities are $300,000, the quick ratio is 1.20.`,
    commonPitfalls: [
      "Using ending balances when an average balance is required.",
      "Including inventory in quick ratio.",
      "Interpreting a higher turnover ratio as always favorable without considering stockout or credit-risk facts.",
      "Mixing EBITDA, operating income, net income, and cash flow as if they measure the same thing.",
    ],
  },
  {
    topicId: "investments-fair-value",
    explanation: `Fair-value financial asset questions focus on classification, carrying amount, investment income, realized gains and losses, and where unrealized gains and losses are reported. Equity investments are generally measured at fair value through earnings unless a limited exception applies; debt securities depend on classification.

Always separate income earned from the investment from fair value changes. Dividends and interest are not the same as unrealized holding gains.`,
    keyRules: [
      "Trading debt securities are measured at fair value, with unrealized gains and losses in earnings.",
      "Available-for-sale debt securities are measured at fair value, with unrealized gains and losses generally in OCI.",
      "Equity securities with readily determinable fair values are generally measured at fair value through earnings.",
      "Realized gains and losses are based on sale proceeds compared with carrying amount at sale date.",
    ],
    example: `A trading security purchased for $80,000 has fair value of $92,000 at year-end. The $12,000 unrealized gain is recognized in earnings.`,
    commonPitfalls: [
      "Putting all unrealized gains in OCI regardless of security type.",
      "Including dividends in the fair value adjustment.",
      "Using original cost instead of carrying amount when computing realized gain or loss.",
      "Ignoring impairment or credit-loss facts for debt securities.",
    ],
  },
  {
    topicId: "investments-amortized-cost",
    explanation: `Amortized-cost investments are typically debt securities the entity has the positive intent and ability to hold to maturity. FAR tests effective-interest schedules, premium or discount amortization, carrying amount, interest income, and credit-loss allowances.

The easiest way to solve these questions is to calculate interest income from beginning carrying amount and effective yield, then compare it with cash interest from face amount and stated rate.`,
    keyRules: [
      "Interest income equals beginning carrying amount multiplied by the effective yield.",
      "Cash interest equals face amount multiplied by the stated coupon rate.",
      "Discount amortization increases carrying amount; premium amortization decreases carrying amount.",
      "Credit losses on amortized-cost financial assets are recognized through an allowance model.",
    ],
    example: `A bond investment carried at $95,000 pays $4,000 cash interest and has effective interest income of $5,700. The $1,700 discount amortization increases carrying amount to $96,700.`,
    commonPitfalls: [
      "Using face value instead of carrying amount for effective interest.",
      "Decreasing carrying amount for a discount.",
      "Ignoring accrued interest when the purchase or sale happens between interest dates.",
      "Treating fair value changes as the normal carrying amount model for held-to-maturity debt.",
    ],
  },
  {
    topicId: "equity-method-investments",
    explanation: `The equity method applies when the investor can exercise significant influence, commonly presumed around 20% to 50% ownership unless facts indicate otherwise. The investment account increases for the investor's share of investee income and decreases for dividends received.

Basis differences from identifiable assets may be amortized or depreciated, reducing equity-method income and the investment carrying amount.`,
    keyRules: [
      "Significant influence, not legal control, drives equity-method accounting.",
      "Investor share of investee income increases the investment and equity in earnings.",
      "Dividends are treated as a return of investment and reduce carrying amount.",
      "Basis-difference amortization reduces equity-method income and investment carrying amount.",
    ],
    example: `An investor owns 30%, the investee reports $100,000 of income and pays $20,000 of dividends, and basis-difference amortization is $3,000. The investment increases by $30,000, decreases by $6,000, and decreases by $3,000.`,
    commonPitfalls: [
      "Recording dividends as dividend income under the equity method.",
      "Applying consolidation when the investor has significant influence but not control.",
      "Ignoring basis-difference amortization.",
      "Using percentage ownership mechanically when facts rebut significant influence.",
    ],
  },
  {
    topicId: "asset-retirement-exit-obligations",
    explanation: `Asset retirement obligations arise when an entity has a legal obligation to retire or restore a long-lived asset. Initial measurement is the present value of expected retirement costs, with an offsetting asset retirement cost added to the related asset.

Exit and disposal liabilities are recognized when the obligating event occurs, not merely when management begins thinking about a plan. FAR commonly tests dates, communication, and whether employees must render future service to receive benefits.`,
    keyRules: [
      "Record an ARO when a legal obligation exists and fair value can be reasonably estimated.",
      "The asset retirement cost is capitalized as part of the related asset and depreciated.",
      "The ARO liability increases over time through accretion expense.",
      "One-time employee termination benefits may require communication and service-period analysis before accrual.",
    ],
    example: `If restoration cost has present value of $120,000, the entity debits the related asset and credits ARO liability for $120,000, then records accretion on the liability over time.`,
    commonPitfalls: [
      "Recording the undiscounted retirement cost as the initial ARO.",
      "Forgetting to capitalize the related asset retirement cost.",
      "Accruing exit costs before an obligating event occurs.",
      "Treating routine repairs as asset retirement obligations.",
    ],
  },
  {
    topicId: "fair-value-measurements",
    explanation: `Fair value is an exit price from the perspective of market participants at the measurement date. FAR tests the fair value hierarchy, valuation approaches, highest and best use for nonfinancial assets, principal or most advantageous market, and unit of account.

The hierarchy prioritizes observable inputs. Level 1 is strongest because it uses quoted prices for identical assets or liabilities in active markets. Level 3 uses unobservable inputs and usually requires heavier disclosure.`,
    keyRules: [
      "Level 1 inputs are quoted prices for identical items in active markets.",
      "Level 2 inputs are observable inputs other than Level 1, such as quoted prices for similar items.",
      "Level 3 inputs are unobservable and rely on the reporting entity's assumptions adjusted for market participant assumptions.",
      "Market, income, and cost approaches may be used when appropriate for the asset, liability, and available data.",
    ],
    example: `A quoted price for the same publicly traded security on an active exchange is Level 1. A discounted cash flow model using entity-developed assumptions is generally Level 3.`,
    commonPitfalls: [
      "Calling every appraisal a Level 3 measurement without checking observable inputs.",
      "Using entity-specific intent instead of market participant assumptions.",
      "Ignoring highest and best use for nonfinancial assets.",
      "Assuming historical cost is a fair value technique.",
    ],
  },
];

