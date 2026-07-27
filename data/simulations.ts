import { generatedFarSimulations } from "@/data/generatedFarSimulations";
import type { AreaId, TaskSimulation } from "@/types";

const curatedSimulations: TaskSimulation[] = [
  {
    id: "sim-fs-prep-classification",
    title: "Classified statements and comprehensive income",
    areaId: "area-1",
    topicIds: ["financial-statement-preparation", "public-company-reporting"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "You are helping prepare year-end statements for a manufacturing company. Use the exhibit to classify balances and compute key presentation amounts.",
    exhibits: [
      {
        title: "Selected balances",
        lines: [
          "Cash: $62,000",
          "Accounts receivable: $118,000",
          "Inventory: $240,000",
          "Prepaid insurance: $18,000",
          "Equipment, net: $790,000",
          "Accounts payable: $155,000",
          "Accrued salaries: $48,000",
          "Current portion of long-term debt: $52,000",
          "Long-term debt, excluding current portion: $410,000",
          "Net sales: $960,000",
          "Cost of goods sold: $588,000",
          "Unrealized gain on available-for-sale debt securities: $14,000",
        ],
      },
    ],
    tasks: [
      {
        id: "working-capital",
        prompt: "Compute working capital.",
        type: "number",
        correctAnswer: "183000",
        tolerance: 0,
        explanation:
          "Current assets are $438,000 and current liabilities are $255,000, so working capital is $183,000.",
      },
      {
        id: "gross-profit",
        prompt: "Compute gross profit.",
        type: "number",
        correctAnswer: "372000",
        tolerance: 0,
        explanation: "Gross profit is net sales of $960,000 less COGS of $588,000.",
      },
      {
        id: "oci-classification",
        prompt:
          "Where should the unrealized gain on available-for-sale debt securities be reported?",
        type: "select",
        choices: [
          "Other comprehensive income",
          "Discontinued operations",
          "Extraordinary items",
          "Retained earnings only",
        ],
        correctAnswer: "Other comprehensive income",
        explanation:
          "Unrealized gains and losses on available-for-sale debt securities generally flow through OCI and accumulated OCI.",
      },
      {
        id: "current-debt",
        prompt: "How much debt should be classified as current?",
        type: "number",
        correctAnswer: "52000",
        tolerance: 0,
        explanation:
          "The current portion due within the next year is separately classified as a current liability.",
      },
    ],
  },
  {
    id: "sim-cash-flow-indirect",
    title: "Indirect statement of cash flows",
    areaId: "area-1",
    topicIds: ["statement-of-cash-flows"],
    estimatedMinutes: 20,
    skillLevel: "Analysis",
    scenario:
      "Prepare operating cash flow adjustments and classify selected cash transactions under U.S. GAAP.",
    exhibits: [
      {
        title: "Current-year facts",
        lines: [
          "Net income: $255,000",
          "Depreciation expense: $44,000",
          "Gain on sale of equipment: $18,000",
          "Accounts receivable increased $27,000",
          "Inventory decreased $12,000",
          "Accounts payable increased $21,000",
          "Equipment purchased for cash: $150,000",
          "Bonds issued for cash: $300,000",
          "Cash dividends paid: $36,000",
        ],
      },
    ],
    tasks: [
      {
        id: "cfo",
        prompt: "Compute net cash provided by operating activities using the indirect method.",
        type: "number",
        correctAnswer: "287000",
        tolerance: 0,
        explanation:
          "$255,000 + $44,000 - $18,000 - $27,000 + $12,000 + $21,000 = $287,000.",
      },
      {
        id: "equipment-classification",
        prompt: "Classify the equipment purchase.",
        type: "select",
        choices: ["Operating", "Investing", "Financing", "Noncash disclosure only"],
        correctAnswer: "Investing",
        explanation:
          "Cash paid to acquire long-lived productive assets is an investing outflow.",
      },
      {
        id: "bond-classification",
        prompt: "Classify the bond issuance proceeds.",
        type: "select",
        choices: ["Operating", "Investing", "Financing", "Noncash disclosure only"],
        correctAnswer: "Financing",
        explanation:
          "Cash received from issuing debt is a financing inflow.",
      },
      {
        id: "dividend-classification",
        prompt: "Classify cash dividends paid under U.S. GAAP.",
        type: "select",
        choices: ["Operating", "Investing", "Financing", "Included in net income"],
        correctAnswer: "Financing",
        explanation:
          "U.S. GAAP classifies dividends paid as financing cash flows.",
      },
    ],
  },
  {
    id: "sim-nfp-restrictions",
    title: "NFP donor restrictions and releases",
    areaId: "area-1",
    topicIds: ["not-for-profit-financial-statements"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "Classify contributions and releases for a not-for-profit entity with donor restrictions.",
    exhibits: [
      {
        title: "Contribution activity",
        lines: [
          "Unconditional cash contribution for general operations: $85,000",
          "Cash contribution restricted by donor for literacy program: $140,000",
          "Qualifying literacy program costs incurred during the year: $96,000",
          "Board designated $50,000 of unrestricted net assets for future expansion.",
          "Conditional grant received in cash before conditions were substantially met: $30,000",
        ],
      },
    ],
    tasks: [
      {
        id: "without-restrictions",
        prompt:
          "How much contribution revenue is initially classified as net assets without donor restrictions?",
        type: "number",
        correctAnswer: "85000",
        tolerance: 0,
        explanation:
          "The general operations contribution is without donor restrictions. Board designations do not create donor restrictions.",
      },
      {
        id: "with-restrictions",
        prompt:
          "How much contribution revenue is initially classified as net assets with donor restrictions?",
        type: "number",
        correctAnswer: "140000",
        tolerance: 0,
        explanation:
          "The donor purpose-restricted gift is reported with donor restrictions until the purpose is satisfied.",
      },
      {
        id: "release",
        prompt: "How much should be released from restrictions during the year?",
        type: "number",
        correctAnswer: "96000",
        tolerance: 0,
        explanation:
          "Purpose restrictions are released as qualifying program costs are incurred.",
      },
      {
        id: "conditional-grant",
        prompt:
          "Before grant conditions are substantially met, how should the $30,000 cash receipt usually be reported?",
        type: "select",
        choices: ["Contribution revenue", "Refundable advance", "Investment income", "Gain contingency"],
        correctAnswer: "Refundable advance",
        explanation:
          "Conditional contributions are not recognized as contribution revenue until the barrier is overcome.",
      },
    ],
  },
  {
    id: "sim-governmental-funds",
    title: "Governmental fund and government-wide accounting",
    areaId: "area-1",
    topicIds: ["governmental-accounting-foundations"],
    estimatedMinutes: 20,
    skillLevel: "Analysis",
    scenario:
      "A city accountant is closing the year and must distinguish modified accrual fund accounting from government-wide accrual accounting.",
    exhibits: [
      {
        title: "City facts",
        lines: [
          "General fund issues bonds for $2,000,000 to finance a fire station.",
          "Property taxes levied: $900,000",
          "Taxes collected within the current year: $760,000",
          "Taxes expected to be collected 45 days after year-end: $95,000",
          "Taxes expected to be collected 120 days after year-end: $45,000",
          "Enterprise fund bills customers $410,000 for utility services; $380,000 is collected by year-end.",
        ],
      },
    ],
    tasks: [
      {
        id: "bond-proceeds-fund",
        prompt: "In the general fund, how are bond proceeds reported?",
        type: "select",
        choices: ["Revenue", "Other financing source", "Capital asset", "Deferred inflow"],
        correctAnswer: "Other financing source",
        explanation:
          "Governmental funds report long-term debt proceeds as other financing sources, not revenue.",
      },
      {
        id: "available-taxes",
        prompt:
          "Using a 60-day availability period, how much property tax revenue is recognized in the general fund?",
        type: "number",
        correctAnswer: "855000",
        tolerance: 0,
        explanation:
          "$760,000 collected during the year plus $95,000 collectible within 60 days is measurable and available.",
      },
      {
        id: "enterprise-revenue",
        prompt: "How much revenue does the enterprise fund recognize under accrual accounting?",
        type: "number",
        correctAnswer: "410000",
        tolerance: 0,
        explanation:
          "Enterprise funds use accrual accounting, so billings for provided services are revenue.",
      },
      {
        id: "government-wide-debt",
        prompt:
          "At the government-wide level, the bond issuance increases which account type?",
        type: "select",
        choices: ["Long-term liability", "Program revenue", "Fund balance", "Deferred outflow"],
        correctAnswer: "Long-term liability",
        explanation:
          "Government-wide statements use accrual accounting and report long-term debt as a liability.",
      },
    ],
  },
  {
    id: "sim-ar-allowance",
    title: "Receivables and expected credit losses",
    areaId: "area-2",
    topicIds: ["trade-receivables"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "A controller is preparing the year-end receivables valuation and related entries.",
    exhibits: [
      {
        title: "Receivables information",
        lines: [
          "Accounts receivable before adjustment: $520,000",
          "Allowance for credit losses before adjustment: $8,000 credit",
          "Required ending allowance based on aging: $31,500",
          "Customer account written off during year-end close: $6,200",
          "A previously written-off account is collected in cash: $4,000",
        ],
      },
    ],
    tasks: [
      {
        id: "bad-debt-expense",
        prompt:
          "Ignoring the separate write-off and recovery facts, what bad debt expense is needed to reach the required allowance?",
        type: "number",
        correctAnswer: "23500",
        tolerance: 0,
        explanation:
          "The required allowance is $31,500 and the existing credit balance is $8,000, so expense is $23,500.",
      },
      {
        id: "nrv",
        prompt: "What is accounts receivable net realizable value after the allowance adjustment?",
        type: "number",
        correctAnswer: "488500",
        tolerance: 0,
        explanation: "$520,000 gross receivables less the $31,500 ending allowance equals $488,500.",
      },
      {
        id: "writeoff-debit",
        prompt: "What account is debited when a specific account is written off under the allowance method?",
        type: "select",
        choices: ["Allowance for credit losses", "Bad debt expense", "Accounts receivable", "Sales returns"],
        correctAnswer: "Allowance for credit losses",
        explanation:
          "A write-off debits the allowance and credits accounts receivable; it does not create new bad debt expense.",
      },
      {
        id: "recovery-entry",
        prompt:
          "Before recording cash collection, what account is credited to reinstate a previously written-off receivable?",
        type: "select",
        choices: ["Accounts receivable", "Allowance for credit losses", "Bad debt expense", "Sales revenue"],
        correctAnswer: "Allowance for credit losses",
        explanation:
          "The reinstatement debits accounts receivable and credits the allowance, then cash collection debits cash and credits receivables.",
      },
    ],
  },
  {
    id: "sim-inventory-ownership",
    title: "Inventory ownership, COGS, and write-downs",
    areaId: "area-2",
    topicIds: ["inventory"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "Determine year-end inventory and cost of goods sold after considering purchase terms and lower-of-cost-or-NRV rules.",
    exhibits: [
      {
        title: "Inventory facts",
        lines: [
          "Beginning inventory: $210,000",
          "Purchases recorded: $780,000",
          "Ending physical count before adjustments: $196,000",
          "Goods shipped FOB shipping point by supplier before year-end, received after year-end, not included in count: $28,000",
          "Goods held on consignment for another company, included in count: $16,000",
          "NRV of adjusted ending inventory: $202,000",
        ],
      },
    ],
    tasks: [
      {
        id: "adjusted-inventory",
        prompt: "Compute adjusted ending inventory before any lower-of-cost-or-NRV write-down.",
        type: "number",
        correctAnswer: "208000",
        tolerance: 0,
        explanation:
          "$196,000 + $28,000 FOB shipping point purchases - $16,000 consigned goods = $208,000.",
      },
      {
        id: "reported-inventory",
        prompt: "What inventory amount should be reported after applying lower of cost and NRV?",
        type: "number",
        correctAnswer: "202000",
        tolerance: 0,
        explanation:
          "FIFO and average inventory are generally reported at the lower of cost and NRV, so report $202,000.",
      },
      {
        id: "write-down",
        prompt: "What inventory write-down is recognized?",
        type: "number",
        correctAnswer: "6000",
        tolerance: 0,
        explanation:
          "The adjusted cost is $208,000 and NRV is $202,000, so the write-down is $6,000.",
      },
      {
        id: "cogs-after-writedown",
        prompt: "Compute COGS after the write-down.",
        type: "number",
        correctAnswer: "788000",
        tolerance: 0,
        explanation:
          "COGS before write-down is $210,000 + $780,000 - $208,000 = $782,000. Add the $6,000 write-down.",
      },
    ],
  },
  {
    id: "sim-ppe-depreciation-disposal",
    title: "PP&E depreciation, repairs, and disposal",
    areaId: "area-2",
    topicIds: ["property-plant-equipment"],
    estimatedMinutes: 20,
    skillLevel: "Application",
    scenario:
      "Record asset costs, depreciation, and a disposal for production equipment.",
    exhibits: [
      {
        title: "Equipment facts",
        lines: [
          "Equipment purchase price: $360,000",
          "Freight-in: $12,000",
          "Installation and testing: $18,000",
          "Training costs: $9,000",
          "Useful life: 8 years",
          "Residual value: $30,000",
          "After three full years, the equipment is sold for $245,000.",
          "Ordinary repair during the first year: $7,500",
        ],
      },
    ],
    tasks: [
      {
        id: "capitalized-cost",
        prompt: "Compute the capitalized cost of the equipment.",
        type: "number",
        correctAnswer: "390000",
        tolerance: 0,
        explanation:
          "Purchase price, freight-in, installation, and testing are capitalized. Training is expensed.",
      },
      {
        id: "annual-depreciation",
        prompt: "Compute annual straight-line depreciation.",
        type: "number",
        correctAnswer: "45000",
        tolerance: 0,
        explanation: "($390,000 - $30,000) / 8 years = $45,000.",
      },
      {
        id: "carrying-amount",
        prompt: "Compute carrying amount after three full years of depreciation.",
        type: "number",
        correctAnswer: "255000",
        tolerance: 0,
        explanation: "$390,000 - ($45,000 x 3) = $255,000.",
      },
      {
        id: "disposal-result",
        prompt: "What gain or loss is recognized on sale? Enter gains as positive and losses as negative.",
        type: "number",
        correctAnswer: "-10000",
        tolerance: 0,
        explanation:
          "Sale proceeds of $245,000 are $10,000 below carrying amount, so the company recognizes a $10,000 loss.",
      },
      {
        id: "repair-treatment",
        prompt: "How should the ordinary repair be accounted for?",
        type: "select",
        choices: ["Expense as incurred", "Capitalize to equipment", "Record as OCI", "Record as inventory"],
        correctAnswer: "Expense as incurred",
        explanation:
          "Ordinary repairs maintain existing service potential and are expensed as incurred.",
      },
    ],
  },
  {
    id: "sim-bonds-effective-interest",
    title: "Bond discount and effective interest",
    areaId: "area-2",
    topicIds: ["long-term-debt"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "Use the effective-interest method to prepare the first amortization row for bonds issued at a discount.",
    exhibits: [
      {
        title: "Bond terms",
        lines: [
          "Face amount: $1,000,000",
          "Stated annual coupon rate: 6%",
          "Market annual yield at issuance: 8%",
          "Issue price: $920,000",
          "Interest is paid annually.",
        ],
      },
    ],
    tasks: [
      {
        id: "cash-interest",
        prompt: "Compute first-year cash interest paid.",
        type: "number",
        correctAnswer: "60000",
        tolerance: 0,
        explanation: "$1,000,000 face amount x 6% stated rate = $60,000.",
      },
      {
        id: "interest-expense",
        prompt: "Compute first-year interest expense.",
        type: "number",
        correctAnswer: "73600",
        tolerance: 0,
        explanation: "$920,000 carrying amount x 8% market yield = $73,600.",
      },
      {
        id: "discount-amortization",
        prompt: "Compute first-year discount amortization.",
        type: "number",
        correctAnswer: "13600",
        tolerance: 0,
        explanation:
          "For a discount bond, amortization is interest expense of $73,600 less cash paid of $60,000.",
      },
      {
        id: "ending-carrying",
        prompt: "Compute ending carrying amount after the first interest payment.",
        type: "number",
        correctAnswer: "933600",
        tolerance: 0,
        explanation:
          "Discount amortization increases carrying amount from $920,000 to $933,600.",
      },
    ],
  },
  {
    id: "sim-deferred-tax",
    title: "Deferred taxes and valuation allowance",
    areaId: "area-2",
    topicIds: ["deferred-taxes-income-taxes"],
    estimatedMinutes: 18,
    skillLevel: "Analysis",
    scenario:
      "Identify temporary differences and measure deferred tax accounts using enacted rates.",
    exhibits: [
      {
        title: "Income tax facts",
        lines: [
          "Tax basis of equipment is $120,000 lower than book basis.",
          "Warranty liability deductible in future periods: $64,000",
          "Net operating loss carryforward expected to provide future deductions: $90,000",
          "Management believes $24,000 of the deferred tax asset is not more likely than not to be realized.",
          "Enacted tax rate for future periods: 25%",
          "Municipal bond interest earned during the year: $11,000",
        ],
      },
    ],
    tasks: [
      {
        id: "dtl",
        prompt: "Compute the deferred tax liability from the equipment difference.",
        type: "number",
        correctAnswer: "30000",
        tolerance: 0,
        explanation: "$120,000 future taxable difference x 25% = $30,000 DTL.",
      },
      {
        id: "warranty-dta",
        prompt: "Compute the deferred tax asset from the warranty liability.",
        type: "number",
        correctAnswer: "16000",
        tolerance: 0,
        explanation: "$64,000 future deductible difference x 25% = $16,000 DTA.",
      },
      {
        id: "nol-dta",
        prompt: "Compute the gross deferred tax asset from the NOL carryforward.",
        type: "number",
        correctAnswer: "22500",
        tolerance: 0,
        explanation: "$90,000 future deduction x 25% = $22,500 gross DTA.",
      },
      {
        id: "valuation-allowance",
        prompt: "What valuation allowance should be recorded?",
        type: "number",
        correctAnswer: "24000",
        tolerance: 0,
        explanation:
          "A valuation allowance reduces DTAs to the amount more likely than not to be realized.",
      },
      {
        id: "municipal-interest",
        prompt: "Does municipal bond interest create a deferred tax asset or liability?",
        type: "select",
        choices: ["No deferred tax", "Deferred tax asset", "Deferred tax liability", "Both DTA and DTL"],
        correctAnswer: "No deferred tax",
        explanation:
          "Tax-exempt municipal interest is a permanent difference, not a temporary difference.",
      },
    ],
  },
  {
    id: "sim-revenue-bundle",
    title: "ASC 606 bundle allocation and timing",
    areaId: "area-3",
    topicIds: ["revenue-recognition"],
    estimatedMinutes: 20,
    skillLevel: "Analysis",
    scenario:
      "A technology company sells a bundled arrangement and must allocate the transaction price and determine timing of revenue.",
    exhibits: [
      {
        title: "Contract terms",
        lines: [
          "Customer pays $12,000 at contract signing.",
          "Standalone selling price of hardware: $9,000",
          "Standalone selling price of one-year support: $3,000",
          "Hardware transfers at shipment on January 1.",
          "Support is provided evenly over 12 months.",
          "At March 31, three months of support have been provided.",
        ],
      },
    ],
    tasks: [
      {
        id: "hardware-allocation",
        prompt: "How much of the transaction price is allocated to hardware?",
        type: "number",
        correctAnswer: "9000",
        tolerance: 0,
        explanation:
          "Total SSP equals the transaction price, so hardware receives its $9,000 relative selling price.",
      },
      {
        id: "support-allocation",
        prompt: "How much of the transaction price is allocated to support?",
        type: "number",
        correctAnswer: "3000",
        tolerance: 0,
        explanation: "Support receives the remaining relative SSP allocation of $3,000.",
      },
      {
        id: "q1-support-revenue",
        prompt: "How much support revenue is recognized by March 31?",
        type: "number",
        correctAnswer: "750",
        tolerance: 0,
        explanation: "$3,000 x 3/12 = $750 of support revenue.",
      },
      {
        id: "remaining-contract-liability",
        prompt: "What contract liability remains at March 31?",
        type: "number",
        correctAnswer: "2250",
        tolerance: 0,
        explanation:
          "The unearned support allocation is $3,000 - $750 = $2,250.",
      },
      {
        id: "hardware-timing",
        prompt: "When is hardware revenue recognized?",
        type: "select",
        choices: ["At shipment", "Over 12 months", "Only when cash is collected", "When support ends"],
        correctAnswer: "At shipment",
        explanation:
          "The hardware performance obligation is satisfied when control transfers at shipment.",
      },
    ],
  },
  {
    id: "sim-lease-measurement",
    title: "Lessee lease classification and measurement",
    areaId: "area-3",
    topicIds: ["lessee-accounting"],
    estimatedMinutes: 20,
    skillLevel: "Application",
    scenario:
      "A lessee enters into a noncancelable equipment lease and must measure the initial liability and first-year amounts.",
    exhibits: [
      {
        title: "Lease terms",
        lines: [
          "Annual payments of $50,000 are due at each year-end for 5 years.",
          "Present value factor for ordinary annuity at the implicit rate: 4.21236",
          "Equipment economic life: 6 years",
          "Ownership does not transfer.",
          "There is no purchase option.",
          "First-year interest expense from the amortization table: $16,849",
        ],
      },
    ],
    tasks: [
      {
        id: "initial-liability",
        prompt: "Compute the initial lease liability.",
        type: "number",
        correctAnswer: "210618",
        tolerance: 1,
        explanation: "$50,000 x 4.21236 = $210,618.",
      },
      {
        id: "classification",
        prompt: "How should the lease be classified by the lessee?",
        type: "select",
        choices: ["Finance lease", "Operating lease", "Short-term lease", "Inventory lease"],
        correctAnswer: "Finance lease",
        explanation:
          "A 5-year term is a major part of the 6-year economic life, so finance lease classification is appropriate.",
      },
      {
        id: "principal-reduction",
        prompt: "Compute the first-year reduction of the lease liability.",
        type: "number",
        correctAnswer: "33151",
        tolerance: 1,
        explanation: "$50,000 payment - $16,849 interest = $33,151 principal reduction.",
      },
      {
        id: "ending-liability",
        prompt: "Compute the lease liability after the first payment.",
        type: "number",
        correctAnswer: "177467",
        tolerance: 1,
        explanation: "$210,618 beginning liability - $33,151 principal reduction = $177,467.",
      },
    ],
  },
  {
    id: "sim-business-combination",
    title: "Business combination acquisition method",
    areaId: "area-3",
    topicIds: ["business-combinations"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "Apply the acquisition method for a business combination completed during the year.",
    exhibits: [
      {
        title: "Acquisition facts",
        lines: [
          "Cash consideration transferred: $2,400,000",
          "Fair value of contingent consideration: $180,000",
          "Fair value of identifiable assets acquired: $3,150,000",
          "Fair value of liabilities assumed: $910,000",
          "Legal and due diligence costs paid: $95,000",
          "Acquirer pays $40,000 to issue debt used to finance the acquisition.",
        ],
      },
    ],
    tasks: [
      {
        id: "net-assets",
        prompt: "Compute fair value of identifiable net assets acquired.",
        type: "number",
        correctAnswer: "2240000",
        tolerance: 0,
        explanation: "$3,150,000 assets less $910,000 liabilities = $2,240,000.",
      },
      {
        id: "consideration",
        prompt: "Compute total consideration transferred for goodwill measurement.",
        type: "number",
        correctAnswer: "2580000",
        tolerance: 0,
        explanation:
          "Consideration includes cash plus fair value of contingent consideration: $2,400,000 + $180,000.",
      },
      {
        id: "goodwill",
        prompt: "Compute goodwill.",
        type: "number",
        correctAnswer: "340000",
        tolerance: 0,
        explanation: "$2,580,000 consideration - $2,240,000 net assets = $340,000 goodwill.",
      },
      {
        id: "acquisition-costs",
        prompt: "How are legal and due diligence costs accounted for?",
        type: "select",
        choices: ["Expense as incurred", "Include in goodwill", "Record as OCI", "Deduct from APIC"],
        correctAnswer: "Expense as incurred",
        explanation:
          "Acquisition-related costs are expensed as incurred under the acquisition method.",
      },
      {
        id: "debt-issuance",
        prompt: "How are the $40,000 debt issuance costs generally presented?",
        type: "select",
        choices: [
          "Deducted from debt carrying amount",
          "Included in goodwill",
          "Expensed as acquisition costs",
          "Reported as inventory",
        ],
        correctAnswer: "Deducted from debt carrying amount",
        explanation:
          "Debt issuance costs are generally presented as a deduction from the related debt liability.",
      },
    ],
  },
  {
    id: "sim-consolidation-eliminations",
    title: "Consolidation eliminations and inventory profit",
    areaId: "area-3",
    topicIds: ["consolidated-financial-statements"],
    estimatedMinutes: 22,
    skillLevel: "Analysis",
    scenario:
      "Prepare selected consolidation adjustments for a parent-owned subsidiary relationship.",
    exhibits: [
      {
        title: "Consolidation facts",
        lines: [
          "Parent owns 80% of Subsidiary.",
          "Subsidiary reports net income of $300,000.",
          "Parent sold inventory to Subsidiary for $500,000 at a gross profit of 30% on sales.",
          "Subsidiary still holds 40% of the intercompany inventory at year-end.",
          "Parent has an accounts receivable from Subsidiary of $75,000.",
          "Parent sales before consolidation: $1,900,000",
          "Subsidiary sales before consolidation: $1,100,000",
        ],
      },
    ],
    tasks: [
      {
        id: "unrealized-profit",
        prompt: "Compute unrealized profit in ending inventory to eliminate.",
        type: "number",
        correctAnswer: "60000",
        tolerance: 0,
        explanation:
          "$500,000 sale x 30% gross profit x 40% still on hand = $60,000 unrealized profit.",
      },
      {
        id: "intercompany-sales-elim",
        prompt: "How much intercompany sales should be eliminated?",
        type: "number",
        correctAnswer: "500000",
        tolerance: 0,
        explanation:
          "The full intercompany sale is eliminated in consolidation.",
      },
      {
        id: "consolidated-sales",
        prompt: "Compute consolidated sales after eliminating intercompany sales.",
        type: "number",
        correctAnswer: "2500000",
        tolerance: 0,
        explanation: "$1,900,000 + $1,100,000 - $500,000 = $2,500,000.",
      },
      {
        id: "ar-ap-elim",
        prompt: "What should happen to the $75,000 parent receivable from Subsidiary?",
        type: "select",
        choices: ["Eliminate in full", "Report as current asset", "Report as deferred tax asset", "Record in OCI"],
        correctAnswer: "Eliminate in full",
        explanation:
          "Intercompany receivables and payables are eliminated in consolidated financial statements.",
      },
      {
        id: "nci-income",
        prompt: "Compute noncontrolling interest share of Subsidiary net income before inventory-profit effects.",
        type: "number",
        correctAnswer: "60000",
        tolerance: 0,
        explanation:
          "NCI is 20%, so $300,000 subsidiary income x 20% = $60,000.",
      },
    ],
  },
  {
    id: "sim-foreign-currency",
    title: "Foreign currency transactions and translation",
    areaId: "area-3",
    topicIds: ["foreign-currency"],
    estimatedMinutes: 18,
    skillLevel: "Analysis",
    scenario:
      "Compute transaction gains and determine where translation effects are reported.",
    exhibits: [
      {
        title: "Foreign currency facts",
        lines: [
          "U.S. company sells goods for 100,000 euros on November 1.",
          "Spot rate on November 1: $1.10 per euro",
          "Spot rate on December 31: $1.16 per euro",
          "Customer pays on January 15 when spot rate is $1.13 per euro.",
          "A separate foreign subsidiary uses the euro as its functional currency.",
        ],
      },
    ],
    tasks: [
      {
        id: "initial-receivable",
        prompt: "At what dollar amount is the receivable initially recorded?",
        type: "number",
        correctAnswer: "110000",
        tolerance: 0,
        explanation: "100,000 euros x $1.10 = $110,000.",
      },
      {
        id: "year-end-gain",
        prompt: "Compute the foreign currency transaction gain at December 31.",
        type: "number",
        correctAnswer: "6000",
        tolerance: 0,
        explanation: "100,000 euros x ($1.16 - $1.10) = $6,000 gain.",
      },
      {
        id: "settlement-loss",
        prompt:
          "Compute the transaction gain or loss from December 31 to settlement. Enter losses as negative.",
        type: "number",
        correctAnswer: "-3000",
        tolerance: 0,
        explanation:
          "The rate falls from $1.16 to $1.13, producing a $3,000 loss.",
      },
      {
        id: "translation-adjustment",
        prompt:
          "Where are translation adjustments reported for a foreign subsidiary with a foreign functional currency?",
        type: "select",
        choices: ["Other comprehensive income", "Sales revenue", "Cost of goods sold", "Retained earnings only"],
        correctAnswer: "Other comprehensive income",
        explanation:
          "Current-rate translation adjustments are reported in OCI and accumulated in AOCI.",
      },
    ],
  },
  {
    id: "sim-contingencies-subsequent-events",
    title: "Contingencies and subsequent events",
    areaId: "area-3",
    topicIds: ["contingencies-and-commitments", "subsequent-events"],
    estimatedMinutes: 20,
    skillLevel: "Analysis",
    scenario:
      "Evaluate year-end litigation and subsequent events before issuing the financial statements.",
    exhibits: [
      {
        title: "Legal and subsequent-event facts",
        lines: [
          "Financial statement date: December 31",
          "Statements are issued on March 5.",
          "Lawsuit A existed at year-end. Counsel says loss is probable and estimates a range of $120,000 to $180,000 with no amount more likely.",
          "Lawsuit B arose from an event on February 10. Counsel says loss is probable and estimable at $70,000.",
          "A major customer declared bankruptcy on January 20 because of financial difficulty existing at year-end. Receivable balance was $45,000.",
          "A warehouse was destroyed by a flood on February 18. The warehouse existed at year-end.",
        ],
      },
    ],
    tasks: [
      {
        id: "lawsuit-a-accrual",
        prompt: "How much loss should be accrued for Lawsuit A?",
        type: "number",
        correctAnswer: "120000",
        tolerance: 0,
        explanation:
          "When a probable loss range has no best estimate, accrue the low end of the range.",
      },
      {
        id: "lawsuit-b-treatment",
        prompt: "How should Lawsuit B be treated in the December 31 statements?",
        type: "select",
        choices: ["Disclose only", "Accrue liability", "Record as OCI", "Ignore because remote"],
        correctAnswer: "Disclose only",
        explanation:
          "The underlying event arose after year-end, so it is a nonrecognized subsequent event if material.",
      },
      {
        id: "customer-bankruptcy",
        prompt: "How should the customer bankruptcy be treated?",
        type: "select",
        choices: ["Recognize adjustment", "Disclose only", "Record as equity contribution", "No action"],
        correctAnswer: "Recognize adjustment",
        explanation:
          "Bankruptcy due to conditions existing at year-end provides evidence about receivable collectibility at the balance sheet date.",
      },
      {
        id: "flood-treatment",
        prompt: "How should the flood loss generally be treated in December 31 statements?",
        type: "select",
        choices: ["Disclose only", "Recognize impairment at December 31", "Record as retained earnings correction", "Classify as discontinued operation"],
        correctAnswer: "Disclose only",
        explanation:
          "A casualty after year-end is generally a nonrecognized subsequent event, with disclosure if material.",
      },
    ],
  },
  {
    id: "sim-pensions-compensation",
    title: "Compensation, benefits, and pension funded status",
    areaId: "area-3",
    topicIds: ["compensation-benefits-pensions"],
    estimatedMinutes: 18,
    skillLevel: "Application",
    scenario:
      "Compute selected liabilities for compensated absences, bonuses, and a defined benefit pension plan.",
    exhibits: [
      {
        title: "Employee benefit facts",
        lines: [
          "Employees earned vacation expected to be used: $92,000",
          "Employer payroll taxes related to earned vacation: $7,400",
          "Bonus plan accrual based on current-year performance: $55,000",
          "Projected benefit obligation: $1,260,000",
          "Fair value of plan assets: $1,145,000",
          "Service cost: $88,000",
          "Interest cost: $72,000",
          "Expected return on plan assets: $64,000",
        ],
      },
    ],
    tasks: [
      {
        id: "vacation-accrual",
        prompt: "Compute the compensated absence liability including payroll taxes.",
        type: "number",
        correctAnswer: "99400",
        tolerance: 0,
        explanation:
          "Accrue earned vacation expected to be paid plus related payroll taxes: $92,000 + $7,400.",
      },
      {
        id: "bonus-accrual",
        prompt: "How much bonus liability should be accrued?",
        type: "number",
        correctAnswer: "55000",
        tolerance: 0,
        explanation:
          "The bonus is earned from current-year service and is reasonably estimable.",
      },
      {
        id: "funded-status",
        prompt: "Compute pension funded status. Enter underfunded status as negative.",
        type: "number",
        correctAnswer: "-115000",
        tolerance: 0,
        explanation:
          "$1,145,000 plan assets - $1,260,000 PBO = $115,000 underfunded liability.",
      },
      {
        id: "core-pension-cost",
        prompt:
          "Compute pension expense before amortization items, using expected return on plan assets.",
        type: "number",
        correctAnswer: "96000",
        tolerance: 0,
        explanation:
          "$88,000 service cost + $72,000 interest cost - $64,000 expected return = $96,000.",
      },
    ],
  },
  {
    id: "sim-derivatives-rd-nonmonetary",
    title: "Special topics: derivatives, software, and nonmonetary exchanges",
    areaId: "area-3",
    topicIds: [
      "derivatives-and-hedging",
      "research-development-software",
      "nonreciprocal-nonmonetary-transfers",
    ],
    estimatedMinutes: 20,
    skillLevel: "Analysis",
    scenario:
      "Classify and measure several special-topic transactions that frequently appear in FAR application questions.",
    exhibits: [
      {
        title: "Selected facts",
        lines: [
          "Derivative forward contract fair value increased from $0 to a $26,000 asset.",
          "Management designated the derivative as a qualifying cash flow hedge; the effective portion is $24,000.",
          "Internal-use software costs: preliminary project stage $38,000; application development stage $112,000; post-implementation training $19,000.",
          "Company exchanges equipment with book value $70,000 and fair value $92,000 in an exchange with commercial substance.",
          "A donor transfers land with fair value $400,000 to an NFP with no reciprocal exchange.",
        ],
      },
    ],
    tasks: [
      {
        id: "derivative-balance",
        prompt: "At what amount is the derivative reported on the balance sheet?",
        type: "number",
        correctAnswer: "26000",
        tolerance: 0,
        explanation:
          "Derivatives are recognized at fair value as assets or liabilities.",
      },
      {
        id: "cash-flow-hedge-oci",
        prompt: "How much of the fair value change is reported in OCI for the effective cash flow hedge portion?",
        type: "number",
        correctAnswer: "24000",
        tolerance: 0,
        explanation:
          "The effective portion of a qualifying cash flow hedge is reported in OCI until reclassification is appropriate.",
      },
      {
        id: "software-capitalized",
        prompt: "How much internal-use software cost is capitalized?",
        type: "number",
        correctAnswer: "112000",
        tolerance: 0,
        explanation:
          "Application development costs are capitalized. Preliminary stage and training costs are expensed.",
      },
      {
        id: "exchange-gain",
        prompt: "Compute gain on the equipment exchange.",
        type: "number",
        correctAnswer: "22000",
        tolerance: 0,
        explanation:
          "With commercial substance, use fair value. Gain is $92,000 fair value less $70,000 book value.",
      },
      {
        id: "donated-land",
        prompt: "How should the NFP initially measure the donated land?",
        type: "select",
        choices: ["Fair value", "Donor's book value", "Zero", "Historical tax basis"],
        correctAnswer: "Fair value",
        explanation:
          "A nonreciprocal contribution of noncash assets is generally measured at fair value.",
      },
    ],
  },
];

export const simulations: TaskSimulation[] = [
  ...curatedSimulations,
  ...generatedFarSimulations,
];

export function getSimulation(simulationId: string) {
  return simulations.find((simulation) => simulation.id === simulationId);
}

export function getSimulationsByArea(areaId: AreaId) {
  return simulations.filter((simulation) => simulation.areaId === areaId);
}

export function getSimulationsByTopic(topicId: string) {
  return simulations.filter((simulation) => simulation.topicIds.includes(topicId));
}
