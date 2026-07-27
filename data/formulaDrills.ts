import { generatedFormulaDrills } from "@/data/generatedFormulaDrills";
import type { FormulaDrill } from "@/types";

const baseFormulaDrills: FormulaDrill[] = [
  {
    id: "drill-gaap-hierarchy",
    topicId: "conceptual-framework-gaap-hierarchy",
    areaId: "area-1",
    title: "GAAP hierarchy source",
    prompt:
      "For a nongovernmental U.S. entity, what is the primary authoritative source for GAAP?",
    formula: "Authoritative source for nongovernmental U.S. GAAP = FASB ASC",
    correctAnswer: "FASB ASC",
    acceptableAnswers: [
      "fasb asc",
      "accounting standards codification",
      "fasb accounting standards codification",
      "asc",
    ],
    explanation:
      "The FASB Accounting Standards Codification is the authoritative source of nongovernmental U.S. GAAP.",
  },
  {
    id: "drill-working-capital",
    topicId: "financial-statement-preparation",
    areaId: "area-1",
    title: "Working capital",
    prompt:
      "Current assets are $420,000 and current liabilities are $275,000. What is working capital?",
    formula: "Working capital = Current assets - Current liabilities",
    correctAnswer: "145000",
    tolerance: 0,
    explanation: "$420,000 - $275,000 = $145,000.",
  },
  {
    id: "drill-gross-profit",
    topicId: "financial-statement-preparation",
    areaId: "area-1",
    title: "Gross profit",
    prompt:
      "Net sales are $950,000 and cost of goods sold is $585,000. What is gross profit?",
    formula: "Gross profit = Net sales - COGS",
    correctAnswer: "365000",
    tolerance: 0,
    explanation: "$950,000 - $585,000 = $365,000.",
  },
  {
    id: "drill-cfo-indirect",
    topicId: "statement-of-cash-flows",
    areaId: "area-1",
    title: "Indirect operating cash flow",
    prompt:
      "Net income is $180,000, depreciation is $32,000, accounts receivable increased $14,000, inventory decreased $9,000, and accounts payable decreased $6,000. What is CFO?",
    formula: "CFO = NI + depreciation - AR increase + inventory decrease - AP decrease",
    correctAnswer: "201000",
    tolerance: 0,
    explanation: "$180,000 + $32,000 - $14,000 + $9,000 - $6,000 = $201,000.",
  },
  {
    id: "drill-basic-eps",
    topicId: "public-company-reporting",
    areaId: "area-1",
    title: "Basic EPS",
    prompt:
      "Net income is $640,000, preferred dividends are $40,000, and weighted-average common shares are 150,000. What is basic EPS?",
    formula: "Basic EPS = (NI - preferred dividends) / weighted-average common shares",
    correctAnswer: "4",
    tolerance: 0.01,
    explanation: "($640,000 - $40,000) / 150,000 = $4.00.",
  },
  {
    id: "drill-restriction-release",
    topicId: "not-for-profit-financial-statements",
    areaId: "area-1",
    title: "NFP restriction release",
    prompt:
      "An NFP spends $72,000 on a program that satisfies a donor purpose restriction. How much net assets with donor restrictions should be released?",
    formula: "Release = qualifying costs incurred for the donor-restricted purpose",
    correctAnswer: "72000",
    tolerance: 0,
    explanation: "The restriction is released as the qualifying purpose costs are incurred.",
  },
  {
    id: "drill-disclosure-contingency-rule",
    topicId: "notes-and-disclosures",
    areaId: "area-1",
    title: "Loss contingency decision",
    prompt:
      "A loss is reasonably possible but not probable. Should it usually be accrued, disclosed, or ignored?",
    formula: "Probable and estimable = accrue; reasonably possible = disclose",
    correctAnswer: "disclosed",
    acceptableAnswers: ["disclose", "disclosed", "disclosure", "disclose only"],
    explanation:
      "Reasonably possible losses are generally disclosed but not accrued.",
  },
  {
    id: "drill-benefit-plan-net-assets",
    topicId: "employee-benefit-plan-financial-statements",
    areaId: "area-1",
    title: "Plan net assets",
    prompt:
      "A defined contribution plan begins with $610,000 of net assets, receives $140,000 of contributions, earns $42,000 of investment income, pays $96,000 of benefits, and pays $8,000 of administrative expenses. What are ending net assets available for benefits?",
    formula:
      "Ending net assets = Beginning net assets + contributions + investment income - benefits paid - admin expenses",
    correctAnswer: "688000",
    tolerance: 0,
    explanation:
      "$610,000 + $140,000 + $42,000 - $96,000 - $8,000 = $688,000.",
  },
  {
    id: "drill-governmental-availability",
    topicId: "governmental-accounting-foundations",
    areaId: "area-1",
    title: "Modified accrual availability",
    prompt:
      "A general fund levies $500,000 of property taxes, collects $430,000 by year-end, expects $45,000 within 60 days, and expects $25,000 after 60 days. How much revenue is recognized using a 60-day availability period?",
    formula: "Modified accrual revenue = measurable and available resources",
    correctAnswer: "475000",
    tolerance: 0,
    explanation:
      "The general fund recognizes $430,000 collected plus $45,000 expected within the availability period.",
  },
  {
    id: "drill-bank-reconciliation",
    topicId: "cash-and-cash-equivalents",
    areaId: "area-2",
    title: "Adjusted bank balance",
    prompt:
      "Bank statement balance is $88,400, deposits in transit are $12,600, and outstanding checks are $9,800. What is adjusted bank balance?",
    formula: "Adjusted bank = bank balance + deposits in transit - outstanding checks",
    correctAnswer: "91200",
    tolerance: 0,
    explanation: "$88,400 + $12,600 - $9,800 = $91,200.",
  },
  {
    id: "drill-ar-nrv",
    topicId: "trade-receivables",
    areaId: "area-2",
    title: "Receivables NRV",
    prompt:
      "Accounts receivable are $260,000 and the allowance for credit losses is $18,500. What is net realizable value?",
    formula: "NRV = gross AR - allowance",
    correctAnswer: "241500",
    tolerance: 0,
    explanation: "$260,000 - $18,500 = $241,500.",
  },
  {
    id: "drill-bad-debt-aging",
    topicId: "trade-receivables",
    areaId: "area-2",
    title: "Allowance adjustment",
    prompt:
      "Aging requires an ending allowance of $21,000. Before adjustment, the allowance has a $3,200 credit balance. What bad debt expense is recorded?",
    formula: "Expense = required ending allowance - existing credit balance",
    correctAnswer: "17800",
    tolerance: 0,
    explanation: "$21,000 - $3,200 = $17,800.",
  },
  {
    id: "drill-cogs",
    topicId: "inventory",
    areaId: "area-2",
    title: "Cost of goods sold",
    prompt:
      "Beginning inventory is $90,000, purchases are $410,000, and ending inventory is $120,000. What is COGS?",
    formula: "COGS = BI + purchases - EI",
    correctAnswer: "380000",
    tolerance: 0,
    explanation: "$90,000 + $410,000 - $120,000 = $380,000.",
  },
  {
    id: "drill-lcnrv",
    topicId: "inventory",
    areaId: "area-2",
    title: "Lower of cost and NRV",
    prompt:
      "FIFO inventory cost is $136,000 and NRV is $128,500. What inventory amount is reported?",
    formula: "Report lower of cost or NRV",
    correctAnswer: "128500",
    tolerance: 0,
    explanation: "FIFO inventory is written down to NRV of $128,500.",
  },
  {
    id: "drill-prepaid",
    topicId: "prepaid-expenses-and-other-assets",
    areaId: "area-2",
    title: "Prepaid amortization",
    prompt:
      "A company pays $36,000 for 18 months of insurance on October 1. What prepaid asset remains at December 31?",
    formula: "Remaining prepaid = cost x unexpired months / total months",
    correctAnswer: "30000",
    tolerance: 0,
    explanation: "Three months expired, so 15 months remain: $36,000 x 15/18 = $30,000.",
  },
  {
    id: "drill-straight-line",
    topicId: "property-plant-equipment",
    areaId: "area-2",
    title: "Straight-line depreciation",
    prompt:
      "Equipment costs $250,000, salvage value is $25,000, and useful life is 9 years. What is annual straight-line depreciation?",
    formula: "(Cost - salvage) / useful life",
    correctAnswer: "25000",
    tolerance: 0,
    explanation: "($250,000 - $25,000) / 9 = $25,000.",
  },
  {
    id: "drill-ddb",
    topicId: "property-plant-equipment",
    areaId: "area-2",
    title: "Double-declining depreciation",
    prompt:
      "Equipment costs $120,000, has a 5-year life, and no prior depreciation. What is first-year double-declining-balance depreciation?",
    formula: "Beginning book value x 2 / useful life",
    correctAnswer: "48000",
    tolerance: 0,
    explanation: "$120,000 x 40% = $48,000.",
  },
  {
    id: "drill-intangible-amortization",
    topicId: "finite-lived-intangible-assets",
    areaId: "area-2",
    title: "Intangible amortization",
    prompt:
      "A customer list costs $84,000 and has a 7-year useful life. What is annual amortization?",
    formula: "Cost / useful life",
    correctAnswer: "12000",
    tolerance: 0,
    explanation: "$84,000 / 7 = $12,000.",
  },
  {
    id: "drill-interest-accrual",
    topicId: "payables-and-accrued-liabilities",
    areaId: "area-2",
    title: "Accrued interest payable",
    prompt:
      "A $300,000 note carries 8% annual interest and has been outstanding for 3 months at year-end. What interest payable is accrued?",
    formula: "Principal x rate x time",
    correctAnswer: "6000",
    tolerance: 0,
    explanation: "$300,000 x 8% x 3/12 = $6,000.",
  },
  {
    id: "drill-bond-interest",
    topicId: "long-term-debt",
    areaId: "area-2",
    title: "Effective interest",
    prompt:
      "A bond's beginning carrying amount is $942,000 and the effective rate is 7%. What is interest expense for the year?",
    formula: "Interest expense = carrying amount x effective rate",
    correctAnswer: "65940",
    tolerance: 0,
    explanation: "$942,000 x 7% = $65,940.",
  },
  {
    id: "drill-stock-apic",
    topicId: "equity-accounts",
    areaId: "area-2",
    title: "APIC on common stock",
    prompt:
      "A company issues 20,000 shares of $2 par common stock for $11 per share. What is APIC?",
    formula: "APIC = proceeds - par value",
    correctAnswer: "180000",
    tolerance: 0,
    explanation: "Proceeds are $220,000 and par is $40,000, so APIC is $180,000.",
  },
  {
    id: "drill-dtl",
    topicId: "deferred-taxes-income-taxes",
    areaId: "area-2",
    title: "Deferred tax liability",
    prompt:
      "A future taxable temporary difference is $96,000 and the enacted tax rate is 25%. What DTL is recorded?",
    formula: "DTL = future taxable temporary difference x tax rate",
    correctAnswer: "24000",
    tolerance: 0,
    explanation: "$96,000 x 25% = $24,000.",
  },
  {
    id: "drill-dep-estimate-change",
    topicId: "accounting-changes-error-corrections",
    areaId: "area-3",
    title: "Prospective depreciation",
    prompt:
      "After a useful life estimate change, equipment has carrying amount $88,000, revised salvage $8,000, and 4 years remaining. What is new annual depreciation?",
    formula: "(Current carrying amount - revised salvage) / revised remaining life",
    correctAnswer: "20000",
    tolerance: 0,
    explanation: "($88,000 - $8,000) / 4 = $20,000.",
  },
  {
    id: "drill-warranty",
    topicId: "contingencies-and-commitments",
    areaId: "area-3",
    title: "Warranty accrual",
    prompt:
      "Covered sales are $780,000 and expected warranty claims are 3% of sales. What warranty liability is accrued?",
    formula: "Warranty liability = covered sales x expected claim rate",
    correctAnswer: "23400",
    tolerance: 0,
    explanation: "$780,000 x 3% = $23,400.",
  },
  {
    id: "drill-revenue-allocation",
    topicId: "revenue-recognition",
    areaId: "area-3",
    title: "Transaction price allocation",
    prompt:
      "A bundle sells for $900. Standalone selling prices are $800 for equipment and $400 for service. How much is allocated to equipment?",
    formula: "Allocation = transaction price x equipment SSP / total SSP",
    correctAnswer: "600",
    tolerance: 0,
    explanation: "$900 x $800 / ($800 + $400) = $600.",
  },
  {
    id: "drill-lease-liability",
    topicId: "lessee-accounting",
    areaId: "area-3",
    title: "Lease liability interest",
    prompt:
      "Beginning lease liability is $210,000 and the discount rate is 6%. What is first-year interest expense?",
    formula: "Interest expense = beginning lease liability x discount rate",
    correctAnswer: "12600",
    tolerance: 0,
    explanation: "$210,000 x 6% = $12,600.",
  },
  {
    id: "drill-goodwill",
    topicId: "business-combinations",
    areaId: "area-3",
    title: "Goodwill",
    prompt:
      "Consideration transferred is $1,400,000. Identifiable assets are $1,850,000 and liabilities are $620,000. No NCI exists. What is goodwill?",
    formula: "Goodwill = consideration - fair value of identifiable net assets",
    correctAnswer: "170000",
    tolerance: 0,
    explanation: "Net assets are $1,230,000, so goodwill is $1,400,000 - $1,230,000 = $170,000.",
  },
  {
    id: "drill-unrealized-profit",
    topicId: "consolidated-financial-statements",
    areaId: "area-3",
    title: "Intercompany inventory profit",
    prompt:
      "Parent sold inventory to Subsidiary with $30,000 profit. Subsidiary still holds 40% at year-end. What unrealized profit is eliminated?",
    formula: "Unrealized profit = intercompany profit x ending inventory percentage",
    correctAnswer: "12000",
    tolerance: 0,
    explanation: "$30,000 x 40% = $12,000.",
  },
  {
    id: "drill-fx-gain",
    topicId: "foreign-currency",
    areaId: "area-3",
    title: "Foreign currency receivable gain",
    prompt:
      "A 50,000 euro receivable was recorded at $1.08 per euro. At year-end, the rate is $1.12. What transaction gain is recognized?",
    formula: "Gain = foreign amount x rate increase",
    correctAnswer: "2000",
    tolerance: 0,
    explanation: "50,000 x ($1.12 - $1.08) = $2,000 gain.",
  },
  {
    id: "drill-nonmonetary-exchange-gain",
    topicId: "nonreciprocal-nonmonetary-transfers",
    areaId: "area-3",
    title: "Commercial-substance exchange gain",
    prompt:
      "Equipment with book value $54,000 and fair value $67,000 is exchanged in a transaction with commercial substance. What gain is recognized?",
    formula: "Gain = fair value surrendered - book value surrendered",
    correctAnswer: "13000",
    tolerance: 0,
    explanation:
      "Because the exchange has commercial substance, the asset is measured at fair value and the $13,000 gain is recognized.",
  },
  {
    id: "drill-internal-use-software",
    topicId: "research-development-software",
    areaId: "area-3",
    title: "Internal-use software capitalization",
    prompt:
      "Internal-use software costs include $24,000 in preliminary project costs, $86,000 in application development costs, and $11,000 in training. How much is capitalized?",
    formula: "Capitalize application development stage costs; expense preliminary and training costs",
    correctAnswer: "86000",
    tolerance: 0,
    explanation:
      "Only application development costs are capitalized for internal-use software.",
  },
  {
    id: "drill-subsequent-event",
    topicId: "subsequent-events",
    areaId: "area-3",
    title: "Recognized subsequent event",
    prompt:
      "A customer bankruptcy occurs after year-end because of financial trouble that existed at year-end. Should the receivable effect be recognized or disclosed only?",
    formula: "Recognized subsequent events provide evidence about conditions existing at the balance sheet date",
    correctAnswer: "recognized",
    acceptableAnswers: ["recognize", "recognized", "adjust", "adjusted", "record"],
    explanation:
      "The event provides evidence about year-end collectibility, so the statements are adjusted.",
  },
  {
    id: "drill-pension-funded-status",
    topicId: "compensation-benefits-pensions",
    areaId: "area-3",
    title: "Pension funded status",
    prompt:
      "Plan assets are $735,000 and the projected benefit obligation is $810,000. What funded status is reported?",
    formula: "Funded status = plan assets - PBO",
    correctAnswer: "-75000",
    tolerance: 0,
    explanation: "$735,000 - $810,000 = -$75,000, a pension liability.",
  },
  {
    id: "drill-derivative-fair-value",
    topicId: "derivatives-and-hedging",
    areaId: "area-3",
    title: "Derivative balance sheet measurement",
    prompt:
      "A derivative contract has a fair value of $18,500 as an asset at year-end. At what amount is it reported?",
    formula: "Derivatives are reported at fair value",
    correctAnswer: "18500",
    tolerance: 0,
    explanation:
      "Derivative instruments are recognized on the balance sheet at fair value.",
  },
];

export const formulaDrills: FormulaDrill[] = [
  ...baseFormulaDrills,
  ...generatedFormulaDrills,
];

export function getFormulaDrillsByTopic(topicId: string) {
  return formulaDrills.filter((drill) => drill.topicId === topicId);
}
