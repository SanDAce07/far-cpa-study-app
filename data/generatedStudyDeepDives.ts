import type { StudyDeepDive } from "@/types";

export const generatedStudyDeepDives: StudyDeepDive[] = [
  {
    topicId: "special-purpose-frameworks",
    concepts: [
      "Special purpose frameworks are acceptable only when the statements clearly identify the basis of accounting used.",
      "Cash-to-accrual conversion starts with cash activity and adjusts for related assets and liabilities.",
      "Modified cash basis is not a license to cherry-pick GAAP rules; the modifications should be logical and consistently applied.",
    ],
    formulas: [
      {
        name: "Accrual revenue from cash receipts",
        expression:
          "Revenue = Cash receipts - beginning AR + ending AR + beginning unearned revenue - ending unearned revenue",
        explanation:
          "This removes prior-period collections and current-period advance collections while adding revenue earned but not collected.",
      },
      {
        name: "Accrual expense from cash payments",
        expression:
          "Expense = Cash paid - beginning payable + ending payable + beginning prepaid - ending prepaid",
        explanation:
          "Adjust cash disbursements for timing differences created by payables and prepaid assets.",
      },
    ],
    accountingRules: [
      "Use titles that identify the framework, such as statement of assets and liabilities - cash basis.",
      "Do not state or imply GAAP compliance when using cash, modified cash, income tax, regulatory, or contractual basis.",
      "Disclose the basis of accounting and significant departures from GAAP presentation when relevant.",
    ],
    journalEntries: [
      {
        label: "Convert cash receipts to accrual revenue",
        debits: ["Accounts receivable increase", "Unearned revenue decrease"],
        credits: ["Revenue conversion adjustment"],
        note: "Reverse the signs when receivables decrease or unearned revenue increases.",
      },
    ],
    examFocus: [
      "Know statement title wording.",
      "Convert revenues and expenses from cash data.",
      "Separate framework identification from GAAP measurement.",
    ],
  },
  {
    topicId: "financial-statement-ratios-performance-metrics",
    concepts: [
      "Ratios are diagnostic tools; the correct ratio depends on the question being asked.",
      "Liquidity, solvency, profitability, turnover, and market metrics use different denominators.",
      "Budget-to-actual variances require comparing actual results to the relevant flexible or static budget fact pattern.",
    ],
    formulas: [
      {
        name: "Quick ratio",
        expression: "Quick ratio = (Cash + marketable securities + receivables) / current liabilities",
        explanation:
          "Inventory and prepaid assets are excluded because they are less immediately liquid.",
      },
      {
        name: "Inventory turnover",
        expression: "Inventory turnover = Cost of goods sold / average inventory",
        explanation:
          "Turnover ratios usually use average balance sheet amounts when beginning and ending balances are provided.",
      },
      {
        name: "EBITDA",
        expression: "EBITDA = Earnings before interest, taxes, depreciation, and amortization",
        explanation:
          "EBITDA is not operating cash flow and does not include working capital effects.",
      },
    ],
    accountingRules: [
      "Use average assets, equity, receivables, or inventory when the ratio calls for a period-average base.",
      "Use net sales rather than gross sales when a sales denominator is required.",
      "Match the metric to the objective: liquidity questions rarely call for return on equity.",
    ],
    journalEntries: [
      {
        label: "Ratio questions usually do not require entries",
        debits: ["Compute from financial statement data"],
        credits: ["Interpret the change or variance driver"],
        note: "The tested skill is data extraction and analysis.",
      },
    ],
    examFocus: [
      "Quick ratio excludes inventory.",
      "Turnover ratios often use averages.",
      "A higher ratio is not automatically better without context.",
    ],
  },
  {
    topicId: "investments-fair-value",
    concepts: [
      "Fair-value investment accounting separates classification from measurement.",
      "Unrealized gains and losses go to earnings for trading securities and most equity securities with readily determinable fair values.",
      "Available-for-sale debt securities generally send unrealized holding gains and losses to OCI.",
    ],
    formulas: [
      {
        name: "Unrealized holding gain or loss",
        expression: "Fair value adjustment = Ending fair value - carrying amount before adjustment",
        explanation:
          "The income statement or OCI location depends on investment classification.",
      },
      {
        name: "Realized gain or loss",
        expression: "Realized gain/loss = Sale proceeds - carrying amount sold",
        explanation:
          "Use carrying amount at sale date, not necessarily original cost.",
      },
    ],
    accountingRules: [
      "Report trading securities at fair value with unrealized gains/losses in earnings.",
      "Report available-for-sale debt securities at fair value with most unrealized gains/losses in OCI.",
      "Report dividends and interest as investment income unless specialized facts say otherwise.",
    ],
    journalEntries: [
      {
        label: "Record trading security fair value gain",
        debits: ["Fair value adjustment"],
        credits: ["Unrealized gain - earnings"],
        note: "For AFS debt, the credit is generally OCI instead.",
      },
    ],
    examFocus: [
      "Do not mix dividend income with unrealized holding gains.",
      "Security classification controls where unrealized changes go.",
      "Use carrying amount at sale date for realized gains.",
    ],
  },
  {
    topicId: "investments-amortized-cost",
    concepts: [
      "Amortized-cost debt investments use effective interest to move carrying amount toward face value.",
      "Discounts increase carrying amount over time; premiums decrease carrying amount over time.",
      "Credit-loss allowances reduce net carrying amount without changing contractual cash flows.",
    ],
    formulas: [
      {
        name: "Effective interest income",
        expression: "Interest income = Beginning carrying amount x effective yield",
        explanation:
          "The effective yield is the market yield at purchase, adjusted only in limited situations.",
      },
      {
        name: "Discount amortization",
        expression: "Discount amortization = Interest income - cash interest",
        explanation:
          "A positive amount increases carrying amount for a discount investment.",
      },
    ],
    accountingRules: [
      "Use effective interest unless the straight-line method is allowed and not materially different.",
      "Hold-to-maturity classification requires positive intent and ability to hold to maturity.",
      "Recognize expected credit losses through an allowance.",
    ],
    journalEntries: [
      {
        label: "Record discount amortization on debt investment",
        debits: ["Cash", "Debt investment"],
        credits: ["Interest income"],
        note: "The investment debit is the discount amortization.",
      },
    ],
    examFocus: [
      "Use carrying amount, not face, for effective interest.",
      "Discounts increase carrying amount.",
      "Credit-loss allowance is separate from interest recognition.",
    ],
  },
  {
    topicId: "equity-method-investments",
    concepts: [
      "The investor recognizes its share of investee earnings as income and increases the investment account.",
      "Dividends are not income under the equity method; they reduce the investment account.",
      "Basis differences tied to depreciable or amortizable assets reduce equity-method income over the related period.",
    ],
    formulas: [
      {
        name: "Equity-method carrying amount",
        expression:
          "Ending investment = Cost + share of income - share of dividends - basis-difference amortization",
        explanation:
          "Add other adjustments such as impairment only when the fact pattern provides them.",
      },
      {
        name: "Equity-method income",
        expression: "Income = ownership % x investee income - basis-difference amortization",
        explanation:
          "Dividends affect carrying amount, not equity-method income.",
      },
    ],
    accountingRules: [
      "Significant influence usually supports equity-method accounting.",
      "Dividends reduce the investment account.",
      "Basis differences are allocated and amortized when tied to depreciable or amortizable assets.",
    ],
    journalEntries: [
      {
        label: "Record share of investee income",
        debits: ["Investment in investee"],
        credits: ["Equity in earnings of investee"],
        note: "Reduce the amount for basis-difference amortization when applicable.",
      },
      {
        label: "Record dividends received",
        debits: ["Cash"],
        credits: ["Investment in investee"],
        note: "Dividends are a return of investment under the equity method.",
      },
    ],
    examFocus: [
      "Dividends are not dividend income.",
      "Significant influence is a facts-and-circumstances judgment.",
      "Basis-difference amortization is a common hidden adjustment.",
    ],
  },
  {
    topicId: "asset-retirement-exit-obligations",
    concepts: [
      "An ARO is a legal obligation associated with retiring a tangible long-lived asset.",
      "The initial liability is measured at fair value, often present value, with an offsetting asset retirement cost.",
      "Exit liabilities require an obligating event; a plan alone is not always enough.",
    ],
    formulas: [
      {
        name: "ARO initial measurement",
        expression: "Initial ARO = Expected future retirement cash flow x present value factor",
        explanation:
          "Use probability-weighted amounts if the fact pattern gives multiple cash flow outcomes.",
      },
      {
        name: "Accretion expense",
        expression: "Accretion expense = Beginning ARO liability x credit-adjusted risk-free rate",
        explanation:
          "Accretion increases the liability over time.",
      },
    ],
    accountingRules: [
      "Capitalize the asset retirement cost as part of the related asset.",
      "Depreciate the asset retirement cost over the asset's useful life.",
      "Recognize one-time termination benefits when the relevant ASC 420 communication and service conditions are met.",
    ],
    journalEntries: [
      {
        label: "Initial ARO recognition",
        debits: ["Asset retirement cost"],
        credits: ["Asset retirement obligation"],
        note: "Record at fair value when the obligation is incurred and estimable.",
      },
      {
        label: "Record accretion",
        debits: ["Accretion expense"],
        credits: ["Asset retirement obligation"],
        note: "Accretion unwinds the discount on the liability.",
      },
    ],
    examFocus: [
      "Use present value, not undiscounted cash flow.",
      "Do not forget the asset side of initial ARO recognition.",
      "Exit costs depend on the obligating event date.",
    ],
  },
  {
    topicId: "fair-value-measurements",
    concepts: [
      "Fair value is an exit price in an orderly transaction between market participants.",
      "The fair value hierarchy ranks inputs, not valuation techniques.",
      "Highest and best use applies to nonfinancial assets and may differ from the entity's current use.",
    ],
    formulas: [
      {
        name: "Hierarchy priority",
        expression: "Level 1 observable identical active-market inputs > Level 2 observable other inputs > Level 3 unobservable inputs",
        explanation:
          "A fair value measurement is categorized based on the lowest-level significant input.",
      },
    ],
    accountingRules: [
      "Use principal market if one exists; otherwise use the most advantageous market.",
      "Use market participant assumptions, not entity-specific plans.",
      "Select market, income, or cost approach based on the item and available data.",
    ],
    journalEntries: [
      {
        label: "Fair value measurement itself may not create a separate entry",
        debits: ["Recognize adjustment only when the related accounting topic requires fair value remeasurement"],
        credits: ["Classify inputs and disclose hierarchy level when required"],
        note: "The hierarchy supports measurement and disclosure.",
      },
    ],
    examFocus: [
      "Level 1 is identical active-market quoted price.",
      "Level 3 is unobservable.",
      "Highest and best use is from market participant perspective.",
    ],
  },
];

