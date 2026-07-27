import { getFarBlueprintGroupForTopic } from "@/data/farExamSpec";
import type { AreaId, SimulationTask, TaskSimulation } from "@/types";

type SimulationFactory = (seed: number) => TaskSimulation;

function amount(value: number) {
  return Math.round(value).toString();
}

function dollars(value: number) {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

function numberTask(
  id: string,
  prompt: string,
  correctAnswer: number | string,
  explanation: string,
  tolerance = 0,
): SimulationTask {
  return {
    id,
    prompt,
    type: "number",
    correctAnswer: typeof correctAnswer === "number" ? amount(correctAnswer) : correctAnswer,
    tolerance,
    explanation,
  };
}

function selectTask(
  id: string,
  prompt: string,
  choices: string[],
  correctAnswer: string,
  explanation: string,
): SimulationTask {
  return {
    id,
    prompt,
    type: "select",
    choices,
    correctAnswer,
    explanation,
  };
}

function makeSimulation(
  id: string,
  title: string,
  areaId: AreaId,
  topicIds: string[],
  scenario: string,
  exhibitLines: string[],
  tasks: SimulationTask[],
  format: TaskSimulation["format"],
  skillLevel: "Application" | "Analysis" = "Analysis",
): TaskSimulation {
  return {
    id,
    title,
    areaId,
    topicIds,
    estimatedMinutes: tasks.length >= 5 ? 24 : 20,
    skillLevel,
    format,
    blueprintGroupId: getFarBlueprintGroupForTopic(topicIds[0])?.id,
    scenario,
    exhibits: [
      {
        title: "Client-provided information",
        lines: exhibitLines,
      },
    ],
    tasks,
  };
}

function simSpecialPurpose(seed: number) {
  const cashReceipts = 510000 + seed * 3000;
  const beginningAr = 42000 + seed * 400;
  const endingAr = 58000 + seed * 500;
  const beginningUnearned = 21000 + seed * 200;
  const endingUnearned = 32000 + seed * 300;
  const cashPaid = 290000 + seed * 2600;
  const beginningAp = 26000 + seed * 300;
  const endingAp = 41000 + seed * 350;
  const correctRevenue = cashReceipts - beginningAr + endingAr + beginningUnearned - endingUnearned;
  const correctExpense = cashPaid - beginningAp + endingAp;
  return makeSimulation(
    `gen-sim-special-purpose-${seed}`,
    `Special purpose framework conversion ${seed}`,
    "area-1",
    ["special-purpose-frameworks"],
    "Convert selected cash-basis amounts to accrual-basis amounts and identify proper special purpose framework presentation.",
    [
      `Customer cash receipts: ${dollars(cashReceipts)}`,
      `Beginning accounts receivable: ${dollars(beginningAr)}`,
      `Ending accounts receivable: ${dollars(endingAr)}`,
      `Beginning unearned revenue: ${dollars(beginningUnearned)}`,
      `Ending unearned revenue: ${dollars(endingUnearned)}`,
      `Vendor cash payments: ${dollars(cashPaid)}`,
      `Beginning accounts payable: ${dollars(beginningAp)}`,
      `Ending accounts payable: ${dollars(endingAp)}`,
    ],
    [
      numberTask("accrual-revenue", "Compute accrual-basis revenue.", correctRevenue, "Revenue equals cash receipts minus beginning AR plus ending AR plus beginning unearned revenue minus ending unearned revenue."),
      numberTask("accrual-expense", "Compute accrual-basis expense from vendor payments and payables.", correctExpense, "Expense equals cash paid minus beginning AP plus ending AP."),
      selectTask("statement-title", "Which title is appropriate for non-GAAP cash-basis reporting?", ["Statement of Assets and Liabilities - Cash Basis", "GAAP Balance Sheet", "Statement of Comprehensive GAAP Income", "SEC Form 10-K"], "Statement of Assets and Liabilities - Cash Basis", "Special purpose framework statements should identify the basis of accounting."),
      selectTask("framework-note", "Should the notes identify the basis of accounting?", ["Yes", "No", "Only for public companies", "Only when audited"], "Yes", "The basis of accounting is central to special purpose framework presentation."),
    ],
    "DRS",
  );
}

function simRatios(seed: number) {
  const cash = 90000 + seed * 1000;
  const ar = 160000 + seed * 1200;
  const inventory = 210000 + seed * 1500;
  const currentLiabilities = 300000 + seed * 1800;
  const debt = 620000 + seed * 2500;
  const equity = 480000 + seed * 2000;
  const sales = 1500000 + seed * 9000;
  const cogs = 930000 + seed * 6000;
  return makeSimulation(
    `gen-sim-ratios-${seed}`,
    `Ratio and metric diagnostic ${seed}`,
    "area-1",
    ["financial-statement-ratios-performance-metrics"],
    "Use a comparative data table to compute liquidity, solvency, and profitability metrics.",
    [
      `Cash: ${dollars(cash)}`,
      `Accounts receivable: ${dollars(ar)}`,
      `Inventory: ${dollars(inventory)}`,
      `Current liabilities: ${dollars(currentLiabilities)}`,
      `Total debt: ${dollars(debt)}`,
      `Total equity: ${dollars(equity)}`,
      `Net sales: ${dollars(sales)}`,
      `Cost of goods sold: ${dollars(cogs)}`,
    ],
    [
      numberTask("quick-ratio", "Compute the quick ratio.", ((cash + ar) / currentLiabilities).toFixed(2), "Quick ratio equals cash plus receivables divided by current liabilities.", 0.01),
      numberTask("debt-equity", "Compute the debt-to-equity ratio.", (debt / equity).toFixed(2), "Debt-to-equity equals total debt divided by total equity.", 0.01),
      numberTask("gross-margin", "Compute gross margin percentage.", (((sales - cogs) / sales) * 100).toFixed(1), "Gross margin is sales less COGS divided by sales.", 0.1),
      selectTask("liquidity-metric", "Which metric best addresses near-term liquidity?", ["Quick ratio", "Debt-to-equity ratio", "Gross margin", "Price-earnings ratio"], "Quick ratio", "Quick ratio focuses on liquid current assets available for current liabilities."),
    ],
    "Spreadsheet",
  );
}

function simInvestmentFairValue(seed: number) {
  const cost = 210000 + seed * 2400;
  const fairValue = cost + 18000 + seed * 300;
  const dividends = 6500 + seed * 90;
  return makeSimulation(
    `gen-sim-invest-fv-${seed}`,
    `Fair value investment portfolio ${seed}`,
    "area-2",
    ["investments-fair-value"],
    "Classify investment income and fair value changes for a financial asset portfolio.",
    [
      `Equity investment cost: ${dollars(cost)}`,
      `Year-end fair value: ${dollars(fairValue)}`,
      `Cash dividends received: ${dollars(dividends)}`,
      "Investment has a readily determinable fair value and is not accounted for under the equity method.",
    ],
    [
      numberTask("carrying-amount", "What carrying amount is reported at year-end?", fairValue, "Fair-value investments are reported at fair value."),
      numberTask("unrealized-gain", "Compute the unrealized holding gain.", fairValue - cost, "Unrealized gain equals fair value less cost/carrying amount before adjustment."),
      numberTask("investment-income", "How much dividend income is recognized?", dividends, "Dividends are investment income and are separate from fair value changes."),
      selectTask("gain-location", "Where is the unrealized gain on this equity investment generally reported?", ["Earnings", "Other comprehensive income", "Retained earnings only", "No recognition until sale"], "Earnings", "Equity securities with readily determinable fair values generally report unrealized changes in earnings."),
    ],
    "Spreadsheet",
    "Application",
  );
}

function simInvestmentAmortized(seed: number) {
  const face = 240000 + seed * 2500;
  const price = face - (15000 + seed * 120);
  const cashInterest = face * 0.04;
  const interestIncome = price * 0.06;
  const amortization = interestIncome - cashInterest;
  return makeSimulation(
    `gen-sim-invest-amortized-${seed}`,
    `Amortized-cost debt investment ${seed}`,
    "area-2",
    ["investments-amortized-cost"],
    "Prepare the first-year effective-interest schedule for a held-to-maturity debt security.",
    [
      `Face amount: ${dollars(face)}`,
      `Purchase price: ${dollars(price)}`,
      "Stated coupon rate: 4%",
      "Effective yield: 6%",
      "Interest is paid annually.",
    ],
    [
      numberTask("cash-interest", "Compute cash interest received.", cashInterest, "Cash interest equals face amount multiplied by the stated coupon rate."),
      numberTask("interest-income", "Compute effective interest income.", interestIncome, "Interest income equals beginning carrying amount multiplied by the effective yield."),
      numberTask("discount-amortization", "Compute discount amortization.", amortization, "For a discount, amortization equals interest income less cash interest."),
      numberTask("ending-carrying", "Compute ending carrying amount.", price + amortization, "The discount amortization increases carrying amount."),
    ],
    "Spreadsheet",
    "Application",
  );
}

function simEquityMethod(seed: number) {
  const cost = 340000 + seed * 3000;
  const income = 110000 + seed * 1200;
  const dividends = 30000 + seed * 300;
  const basisAmortization = 6000 + seed * 60;
  const share = 0.3;
  return makeSimulation(
    `gen-sim-equity-method-${seed}`,
    `Equity method rollforward ${seed}`,
    "area-2",
    ["equity-method-investments"],
    "Calculate equity-method income and investment carrying amount.",
    [
      "Investor ownership: 30%",
      `Investment cost: ${dollars(cost)}`,
      `Investee net income: ${dollars(income)}`,
      `Investee dividends: ${dollars(dividends)}`,
      `Annual basis-difference amortization: ${dollars(basisAmortization)}`,
    ],
    [
      numberTask("equity-income", "Compute equity-method income.", income * share - basisAmortization, "Income equals share of investee income less basis-difference amortization."),
      numberTask("dividend-reduction", "Compute the reduction to the investment from dividends.", dividends * share, "Dividends reduce the investment carrying amount under the equity method."),
      numberTask("ending-investment", "Compute ending investment carrying amount.", cost + income * share - basisAmortization - dividends * share, "Ending carrying amount equals cost plus income, less amortization and dividends."),
      selectTask("dividend-treatment", "How are dividends treated under the equity method?", ["Reduction of investment", "Dividend income", "OCI", "Gain on sale"], "Reduction of investment", "Equity-method dividends are a return of investment."),
    ],
    "Spreadsheet",
    "Application",
  );
}

function simAroExit(seed: number) {
  const futureCost = 190000 + seed * 2100;
  const factor = 0.7 + (seed % 3) * 0.02;
  const usefulLife = 10;
  const initialAro = futureCost * factor;
  return makeSimulation(
    `gen-sim-aro-exit-${seed}`,
    `ARO and exit-cost liability ${seed}`,
    "area-2",
    ["asset-retirement-exit-obligations"],
    "Measure an asset retirement obligation and evaluate exit-cost timing.",
    [
      `Expected retirement cost: ${dollars(futureCost)}`,
      `Present value factor: ${factor.toFixed(2)}`,
      "Credit-adjusted risk-free rate: 6%",
      "Related asset useful life: 10 years",
      "Management approved a restructuring plan but has not communicated benefits to employees.",
    ],
    [
      numberTask("initial-aro", "Compute the initial ARO liability.", initialAro, "Initial ARO is present value of expected retirement cash flows."),
      numberTask("first-accretion", "Compute first-year accretion expense.", initialAro * 0.06, "Accretion expense is beginning ARO liability multiplied by the credit-adjusted risk-free rate."),
      numberTask("arc-depreciation", "Compute first-year depreciation of the asset retirement cost.", initialAro / usefulLife, "The asset retirement cost is capitalized and depreciated over the related asset life."),
      selectTask("exit-cost", "Should a one-time employee termination liability be accrued before the plan is communicated when communication is required?", ["No", "Yes", "Only in OCI", "Only for public companies"], "No", "An obligating event has not occurred until the required communication/service conditions are met."),
    ],
    "DRS",
  );
}

function simFairValue(seed: number) {
  return makeSimulation(
    `gen-sim-fair-value-${seed}`,
    `Fair value hierarchy review ${seed}`,
    "area-3",
    ["fair-value-measurements"],
    "Classify fair value inputs and select valuation assumptions from a valuation memo.",
    [
      "Security A: quoted price for identical shares on an active exchange.",
      "Security B: quoted prices for similar bonds in active markets.",
      "Asset C: internal discounted cash flow model using unobservable lease-up assumptions.",
      "Nonfinancial asset: market participants would use the asset differently from current management use.",
    ],
    [
      selectTask("security-a-level", "Classify Security A input.", ["Level 1", "Level 2", "Level 3", "Not a fair value input"], "Level 1", "Quoted prices for identical assets in active markets are Level 1."),
      selectTask("security-b-level", "Classify Security B input.", ["Level 1", "Level 2", "Level 3", "Historical cost"], "Level 2", "Quoted prices for similar assets are Level 2 inputs."),
      selectTask("asset-c-level", "Classify Asset C input.", ["Level 1", "Level 2", "Level 3", "No disclosure"], "Level 3", "Unobservable model assumptions are Level 3 inputs."),
      selectTask("highest-best-use", "For the nonfinancial asset, whose assumptions drive highest and best use?", ["Market participants", "Current management only", "Tax authority only", "Original seller only"], "Market participants", "Highest and best use is evaluated from a market participant perspective."),
    ],
    "DRS",
    "Application",
  );
}

function simTaxProvision(seed: number) {
  const pretax = 610000 + seed * 4000;
  const permanent = 24000 + seed * 150;
  const futureTaxable = 50000 + seed * 300;
  const futureDeductible = 36000 + seed * 250;
  const valuationAllowance = 7000 + seed * 80;
  const rate = 0.21;
  const taxable = pretax + permanent - futureTaxable + futureDeductible;
  const currentTax = taxable * rate;
  const dtl = futureTaxable * rate;
  const dta = futureDeductible * rate;
  return makeSimulation(
    `gen-sim-tax-provision-${seed}`,
    `Income tax provision workpaper ${seed}`,
    "area-3",
    ["deferred-taxes-income-taxes"],
    "Prepare selected current and deferred tax provision amounts.",
    [
      `Pretax financial income: ${dollars(pretax)}`,
      `Permanent nondeductible expenses: ${dollars(permanent)}`,
      `Future taxable temporary difference: ${dollars(futureTaxable)}`,
      `Future deductible temporary difference: ${dollars(futureDeductible)}`,
      `Valuation allowance needed: ${dollars(valuationAllowance)}`,
      "Enacted tax rate: 21%",
    ],
    [
      numberTask("taxable-income", "Compute taxable income.", taxable, "Taxable income adds permanent additions, subtracts future taxable differences, and adds future deductible differences."),
      numberTask("current-tax", "Compute current tax payable.", currentTax, "Current tax payable equals taxable income multiplied by 21%."),
      numberTask("dtl", "Compute the deferred tax liability.", dtl, "DTL equals future taxable temporary difference multiplied by the enacted rate."),
      numberTask("net-dta", "Compute the net deferred tax asset after valuation allowance.", dta - valuationAllowance, "Gross DTA is future deductible difference times the rate, reduced by valuation allowance."),
    ],
    "Spreadsheet",
  );
}

function simRevenue(seed: number) {
  const price = 180000 + seed * 2200;
  const sspA = 130000 + seed * 1200;
  const sspB = 70000 + seed * 800;
  const cashReceived = price + 20000;
  const deliveredPercent = 0.6;
  const allocA = price * (sspA / (sspA + sspB));
  const allocB = price - allocA;
  return makeSimulation(
    `gen-sim-revenue-${seed}`,
    `Revenue allocation and contract liability ${seed}`,
    "area-3",
    ["revenue-recognition"],
    "Allocate transaction price and measure contract liability after partial satisfaction.",
    [
      `Transaction price: ${dollars(price)}`,
      `Cash received upfront: ${dollars(cashReceived)}`,
      `SSP Product A: ${dollars(sspA)}`,
      `SSP Service B: ${dollars(sspB)}`,
      "Product A transferred at inception.",
      "Service B is 60% complete at year-end.",
    ],
    [
      numberTask("alloc-product", "Allocate transaction price to Product A.", allocA, "Allocate based on relative standalone selling prices."),
      numberTask("alloc-service", "Allocate transaction price to Service B.", allocB, "Service allocation is the residual relative SSP allocation."),
      numberTask("recognized-service", "Recognize Service B revenue to date.", allocB * deliveredPercent, "Recognize revenue over time as the service obligation is satisfied."),
      numberTask("contract-liability", "Compute ending contract liability.", cashReceived - allocA - allocB * deliveredPercent, "Contract liability is cash received less revenue recognized."),
    ],
    "Spreadsheet",
  );
}

function simLease(seed: number) {
  const payment = 65000 + seed * 600;
  const pvFactor = 4.25;
  const incentive = 10000 + seed * 90;
  const initialDirect = 7000 + seed * 80;
  const liability = payment * pvFactor;
  return makeSimulation(
    `gen-sim-lease-${seed}`,
    `Lessee measurement and classification ${seed}`,
    "area-3",
    ["lessee-accounting"],
    "Measure initial lease balances and identify lease classification effects.",
    [
      `Annual lease payment: ${dollars(payment)}`,
      "Present value annuity factor: 4.25",
      `Lease incentive: ${dollars(incentive)}`,
      `Initial direct costs: ${dollars(initialDirect)}`,
      "Lease term is for substantially all of the asset's remaining economic life.",
    ],
    [
      numberTask("lease-liability", "Compute initial lease liability.", liability, "Lease liability is the present value of lease payments."),
      numberTask("rou-asset", "Compute initial ROU asset.", liability - incentive + initialDirect, "ROU asset starts with liability, subtracts incentives, and adds initial direct costs."),
      selectTask("classification", "How should the lease generally be classified?", ["Finance lease", "Operating lease", "Short-term lease", "Executory contract only"], "Finance lease", "A lease for substantially all of the economic life is a finance lease for the lessee."),
      numberTask("first-interest", "Compute first-year interest expense if the discount rate is 6%.", liability * 0.06, "Interest expense equals beginning lease liability multiplied by the discount rate."),
    ],
    "Spreadsheet",
  );
}

function simCashFlow(seed: number) {
  const ni = 240000 + seed * 3200;
  const dep = 42000 + seed * 300;
  const gain = 12000 + seed * 150;
  const arIncrease = 18000 + seed * 250;
  const apIncrease = 15000 + seed * 220;
  const equipment = 110000 + seed * 1000;
  const bonds = 200000 + seed * 2000;
  return makeSimulation(
    `gen-sim-cash-flow-${seed}`,
    `Statement of cash flows correction ${seed}`,
    "area-1",
    ["statement-of-cash-flows"],
    "Prepare indirect-method operating cash flow and classify selected cash flows.",
    [
      `Net income: ${dollars(ni)}`,
      `Depreciation: ${dollars(dep)}`,
      `Gain on sale of equipment: ${dollars(gain)}`,
      `Accounts receivable increased: ${dollars(arIncrease)}`,
      `Accounts payable increased: ${dollars(apIncrease)}`,
      `Equipment purchased for cash: ${dollars(equipment)}`,
      `Bonds issued for cash: ${dollars(bonds)}`,
    ],
    [
      numberTask("cfo", "Compute CFO using the indirect method.", ni + dep - gain - arIncrease + apIncrease, "Adjust net income for noncash items, gains, and working capital changes."),
      selectTask("equipment", "Classify equipment purchased for cash.", ["Operating", "Investing", "Financing", "Noncash only"], "Investing", "Purchases of productive long-lived assets are investing outflows."),
      selectTask("bonds", "Classify bond issuance proceeds.", ["Operating", "Investing", "Financing", "Noncash only"], "Financing", "Borrowing from creditors is a financing inflow."),
      selectTask("gain", "How is the equipment-sale gain treated in indirect CFO?", ["Subtract from net income", "Add to net income", "Classify as financing", "Ignore entirely"], "Subtract from net income", "The gain is included in net income but the sale proceeds are investing."),
    ],
    "Spreadsheet",
  );
}

function simReceivables(seed: number) {
  const ar = 420000 + seed * 2500;
  const allowance = 18000 + seed * 200;
  const required = 31000 + seed * 300;
  const writeoff = 9000 + seed * 100;
  return makeSimulation(
    `gen-sim-receivables-${seed}`,
    `Receivables allowance rollforward ${seed}`,
    "area-2",
    ["trade-receivables"],
    "Prepare receivables valuation and write-off effects.",
    [
      `Gross AR before adjustment: ${dollars(ar)}`,
      `Allowance credit balance before adjustment: ${dollars(allowance)}`,
      `Aging analysis required ending allowance: ${dollars(required)}`,
      `One specific receivable written off after the adjustment: ${dollars(writeoff)}`,
    ],
    [
      numberTask("bad-debt", "Compute bad debt expense from the aging analysis.", required - allowance, "Expense adjusts the allowance to the required ending credit balance."),
      numberTask("nrv-before-writeoff", "Compute AR net realizable value before the write-off.", ar - required, "NRV equals gross AR less allowance."),
      numberTask("nrv-after-writeoff", "Compute AR net realizable value immediately after the write-off.", ar - required, "A write-off under the allowance method reduces AR and allowance equally, so NRV does not change."),
      selectTask("writeoff-expense", "Does the write-off create new bad debt expense?", ["No", "Yes", "Only if material", "Only under CECL"], "No", "Expense was recognized through the allowance estimate."),
    ],
    "Spreadsheet",
  );
}

function simInventory(seed: number) {
  const counted = 360000 + seed * 2600;
  const fobShipping = 26000 + seed * 250;
  const consignment = 14000 + seed * 100;
  const cost = counted + fobShipping - consignment;
  const nrv = cost - (18000 + seed * 120);
  return makeSimulation(
    `gen-sim-inventory-${seed}`,
    `Inventory cutoff and NRV ${seed}`,
    "area-2",
    ["inventory"],
    "Adjust inventory for ownership and lower-of-cost-and-NRV measurement.",
    [
      `Physical count: ${dollars(counted)}`,
      `FOB shipping point purchases in transit: ${dollars(fobShipping)}`,
      `Consigned goods from another entity included in count: ${dollars(consignment)}`,
      `Adjusted inventory cost before NRV test: ${dollars(cost)}`,
      `Net realizable value: ${dollars(nrv)}`,
    ],
    [
      numberTask("adjusted-cost", "Compute adjusted inventory cost.", cost, "Include owned goods in transit and exclude goods owned by others."),
      numberTask("write-down", "Compute inventory write-down under LCNRV.", cost - nrv, "Write inventory down when NRV is below cost."),
      numberTask("reported-inventory", "Compute reported inventory after NRV test.", nrv, "FIFO/non-LIFO inventory is reported at lower of cost and NRV."),
      selectTask("consignment", "Should consigned goods from another entity be included?", ["No", "Yes", "Only if insured", "Only if on premises"], "No", "Consigned goods are owned by the consignor, not the consignee."),
    ],
    "Spreadsheet",
  );
}

function simPpe(seed: number) {
  const cost = 420000 + seed * 3000;
  const residual = 30000 + seed * 200;
  const life = 6;
  const carrying = cost - ((cost - residual) / life) * 2;
  const fairValue = carrying - (30000 + seed * 200);
  return makeSimulation(
    `gen-sim-ppe-${seed}`,
    `PPE impairment and held-for-sale review ${seed}`,
    "area-2",
    ["property-plant-equipment"],
    "Compute depreciation, impairment, and held-for-sale carrying amount.",
    [
      `Equipment cost: ${dollars(cost)}`,
      `Residual value: ${dollars(residual)}`,
      "Useful life: 6 years",
      "Two full years have passed.",
      `Fair value less cost to sell after held-for-sale criteria are met: ${dollars(fairValue)}`,
    ],
    [
      numberTask("annual-dep", "Compute annual straight-line depreciation.", (cost - residual) / life, "Depreciation is cost less residual divided by useful life."),
      numberTask("carrying", "Compute carrying amount after two years.", carrying, "Subtract two years of depreciation from cost."),
      numberTask("hfs-loss", "Compute held-for-sale write-down.", carrying - fairValue, "Held-for-sale assets are measured at lower of carrying amount or fair value less cost to sell."),
      selectTask("depreciation-stop", "After held-for-sale classification, should depreciation continue?", ["No", "Yes", "Only if material", "Only for tax basis"], "No", "Depreciation stops once held-for-sale criteria are met."),
    ],
    "DRS",
  );
}

function simDebt(seed: number) {
  const carrying = 520000 + seed * 3500;
  const cashInterest = 26000 + seed * 250;
  const interestExpense = 33000 + seed * 280;
  const reacquisition = carrying - 15000 - seed * 100;
  const ebitda = 240000 + seed * 2200;
  const interest = 60000 + seed * 500;
  return makeSimulation(
    `gen-sim-debt-${seed}`,
    `Debt amortization and covenant compliance ${seed}`,
    "area-2",
    ["long-term-debt"],
    "Analyze debt carrying amount, extinguishment, and covenant compliance.",
    [
      `Beginning bond carrying amount: ${dollars(carrying)}`,
      `Cash interest paid: ${dollars(cashInterest)}`,
      `Effective interest expense: ${dollars(interestExpense)}`,
      `Reacquisition price after interest: ${dollars(reacquisition)}`,
      `EBITDA for covenant: ${dollars(ebitda)}`,
      `Interest expense for covenant: ${dollars(interest)}`,
      "Interest coverage covenant minimum: 3.50",
    ],
    [
      numberTask("ending-carrying", "Compute carrying amount after interest recognition.", carrying + interestExpense - cashInterest, "Discount amortization increases carrying amount when effective interest exceeds cash interest."),
      numberTask("extinguishment-gain", "Compute gain on extinguishment if reacquired at the stated price.", carrying + interestExpense - cashInterest - reacquisition, "Gain equals carrying amount retired less reacquisition price."),
      numberTask("coverage", "Compute interest coverage ratio.", (ebitda / interest).toFixed(2), "Interest coverage equals EBITDA divided by interest expense.", 0.01),
      selectTask("covenant", "Is the 3.50 interest coverage covenant met?", ["Yes", "No", "Cannot determine", "Only if waived"], ebitda / interest >= 3.5 ? "Yes" : "No", "Compare calculated coverage with the covenant threshold."),
    ],
    "Spreadsheet",
  );
}

function simContingency(seed: number) {
  const low = 90000 + seed * 1200;
  const high = low + 60000;
  const probableBest = 130000 + seed * 1000;
  return makeSimulation(
    `gen-sim-contingency-${seed}`,
    `Legal contingency document review ${seed}`,
    "area-3",
    ["contingencies-and-commitments"],
    "Review legal memo excerpts and determine accrual or disclosure treatment.",
    [
      `Case A existed at year-end. Counsel says loss is probable, range ${dollars(low)} to ${dollars(high)}, no amount more likely.`,
      `Case B existed at year-end. Counsel says loss is probable and best estimate is ${dollars(probableBest)}.`,
      "Case C is reasonably possible but not probable.",
      "A purchase commitment is material and noncancelable but no loss is expected.",
    ],
    [
      numberTask("case-a", "Accrue Case A.", low, "With no best estimate in a probable range, accrue the low end."),
      numberTask("case-b", "Accrue Case B.", probableBest, "Use the best estimate when one amount is more likely."),
      selectTask("case-c", "Treatment for Case C.", ["Disclose only", "Accrue", "Ignore", "Record in OCI"], "Disclose only", "Reasonably possible losses are disclosed, not accrued."),
      selectTask("commitment", "Treatment for the noncancelable commitment when no loss is expected.", ["Disclose if material", "Accrue full amount", "Ignore always", "Record as revenue"], "Disclose if material", "Commitments may require disclosure even when no liability is recognized."),
    ],
    "DRS",
  );
}

function simErrorCorrection(seed: number) {
  const inventoryError = 50000 + seed * 800;
  const taxRate = 0.25;
  const estimateChange = 12000 + seed * 100;
  return makeSimulation(
    `gen-sim-error-correction-${seed}`,
    `Accounting change and error correction ${seed}`,
    "area-3",
    ["accounting-changes-error-corrections"],
    "Classify accounting changes and calculate prior-period correction effects.",
    [
      `Prior-year ending inventory was understated by ${dollars(inventoryError)}.`,
      "The error is material and found after prior-year statements were issued.",
      "Tax rate: 25%",
      `A current-year depreciation estimate change reduces current depreciation by ${dollars(estimateChange)}.`,
    ],
    [
      numberTask("opening-re", "Compute net-of-tax increase to opening retained earnings.", inventoryError * (1 - taxRate), "Prior-period errors are corrected through opening retained earnings net of tax."),
      selectTask("error-treatment", "How is the prior-period error treated?", ["Retrospective restatement", "Prospective only", "OCI only", "No correction"], "Retrospective restatement", "Material prior-period errors are retrospectively corrected."),
      selectTask("estimate-treatment", "How is the depreciation estimate change treated?", ["Prospectively", "Retrospectively", "As prior-period error", "Never recognized"], "Prospectively", "Changes in estimate are accounted for prospectively."),
      numberTask("current-effect", "What is the current-year pretax income effect of the estimate change?", estimateChange, "Lower depreciation increases current pretax income by the reduction in expense."),
    ],
    "DRS",
  );
}

function simNfp(seed: number) {
  const restricted = 160000 + seed * 1500;
  const program = 98000 + seed * 900;
  const admin = 26000 + seed * 200;
  const fundraising = 18000 + seed * 160;
  return makeSimulation(
    `gen-sim-nfp-functional-${seed}`,
    `NFP restrictions and functional expenses ${seed}`,
    "area-1",
    ["not-for-profit-financial-statements"],
    "Classify NFP donor restrictions and functional expense presentation.",
    [
      `Donor-restricted contribution for literacy program: ${dollars(restricted)}`,
      `Qualifying literacy program expense: ${dollars(program)}`,
      `Management and general expense: ${dollars(admin)}`,
      `Fundraising expense: ${dollars(fundraising)}`,
      "Board designated unrestricted net assets for future expansion.",
    ],
    [
      numberTask("with-restrictions", "Initial contribution revenue with donor restrictions.", restricted, "Donor purpose restriction creates net assets with donor restrictions."),
      numberTask("release", "Release from donor restrictions.", program, "Release restrictions as qualifying program costs are incurred."),
      numberTask("supporting-services", "Compute total supporting services expense.", admin + fundraising, "Supporting services include management/general and fundraising."),
      selectTask("board-designation", "Does a board designation create donor-restricted net assets?", ["No", "Yes", "Only if material", "Only for endowments"], "No", "Board designations are internal and do not create donor restrictions."),
    ],
    "Spreadsheet",
  );
}

function simGovernment(seed: number) {
  const taxes = 760000 + seed * 3000;
  const collected = 650000 + seed * 2400;
  const available = 70000 + seed * 700;
  const bonds = 900000 + seed * 5000;
  return makeSimulation(
    `gen-sim-government-${seed}`,
    `Governmental fund measurement ${seed}`,
    "area-1",
    ["governmental-accounting-foundations"],
    "Apply modified accrual measurement and fund classification rules.",
    [
      `Property taxes levied: ${dollars(taxes)}`,
      `Collected by year-end: ${dollars(collected)}`,
      `Expected within availability period: ${dollars(available)}`,
      `Long-term bonds issued for a general fund capital project: ${dollars(bonds)}`,
    ],
    [
      numberTask("tax-revenue", "Recognize property tax revenue in the general fund.", collected + available, "Governmental fund revenue must be measurable and available."),
      selectTask("unavailable", "How is the remaining property tax levy reported?", ["Deferred inflow of resources", "Revenue", "Expense", "Capital asset"], "Deferred inflow of resources", "Amounts not available are deferred inflows in governmental fund statements."),
      selectTask("bond-proceeds", "How are bond proceeds reported in a governmental fund?", ["Other financing source", "Long-term liability", "Revenue", "Deferred inflow"], "Other financing source", "Governmental funds report long-term debt proceeds as other financing sources."),
      selectTask("capital-assets", "Where are capital assets generally reported?", ["Government-wide statements", "General fund balance sheet", "Fiduciary fund only", "Nowhere"], "Government-wide statements", "Governmental funds focus on current financial resources, not capital assets."),
    ],
    "Spreadsheet",
    "Application",
  );
}

function simEpsSec(seed: number) {
  const ni = 880000 + seed * 5000;
  const pref = 40000 + seed * 300;
  const shares = 200000 + seed * 1000;
  const afterTaxInterest = 18000 + seed * 150;
  const conversionShares = 30000 + seed * 200;
  return makeSimulation(
    `gen-sim-eps-sec-${seed}`,
    `EPS and SEC filing package ${seed}`,
    "area-1",
    ["public-company-reporting"],
    "Compute EPS measures and identify SEC filing purpose.",
    [
      `Net income: ${dollars(ni)}`,
      `Preferred dividends: ${dollars(pref)}`,
      `Weighted-average common shares: ${shares.toLocaleString("en-US")}`,
      `After-tax interest saved on convertible debt: ${dollars(afterTaxInterest)}`,
      `Incremental shares from conversion: ${conversionShares.toLocaleString("en-US")}`,
    ],
    [
      numberTask("basic-eps", "Compute basic EPS.", ((ni - pref) / shares).toFixed(2), "Basic EPS uses income available to common shareholders divided by weighted-average shares.", 0.01),
      numberTask("diluted-numerator", "Compute diluted EPS numerator assuming conversion is dilutive.", ni - pref + afterTaxInterest, "Add back after-tax interest saved for convertible debt."),
      numberTask("diluted-denominator", "Compute diluted EPS denominator assuming conversion is dilutive.", shares + conversionShares, "Add incremental shares from assumed conversion."),
      selectTask("form-8k", "Which SEC form reports major current events?", ["Form 8-K", "Form 10-K", "Form 10-Q", "Form S-1 only"], "Form 8-K", "Form 8-K is used for specified current events."),
    ],
    "Spreadsheet",
    "Application",
  );
}

function simSubsequent(seed: number) {
  const receivable = 52000 + seed * 400;
  return makeSimulation(
    `gen-sim-subsequent-${seed}`,
    `Subsequent events issue spotter ${seed}`,
    "area-3",
    ["subsequent-events"],
    "Determine recognized and nonrecognized subsequent-event treatment.",
    [
      "Financial statement date: December 31.",
      "Statements are issued March 10.",
      `Customer bankruptcy on January 18 confirms financial difficulty existing at year-end. Receivable balance: ${dollars(receivable)}`,
      "A warehouse fire occurs February 4.",
      "A stock split is declared February 20.",
    ],
    [
      numberTask("receivable-adjustment", "How much receivable adjustment is indicated by the bankruptcy fact before recovery estimates?", receivable, "Bankruptcy caused by existing year-end financial difficulty provides evidence about year-end collectibility."),
      selectTask("fire", "Treatment for the warehouse fire.", ["Disclose if material", "Recognize at December 31", "Record as prior-period adjustment", "Ignore always"], "Disclose if material", "A casualty after year-end is generally nonrecognized."),
      selectTask("stock-split", "Treatment for the stock split.", ["Disclose and retrospectively present per-share data when required", "Record a liability", "Record revenue", "Ignore always"], "Disclose and retrospectively present per-share data when required", "Share events after year-end can affect per-share disclosure/presentation."),
      selectTask("evaluation-date", "Should management evaluate events through March 10?", ["Yes", "No", "Only through December 31", "Only for lawsuits"], "Yes", "Subsequent events are evaluated through the issuance or available-to-be-issued date."),
    ],
    "DRS",
  );
}

const factories: SimulationFactory[] = [
  simSpecialPurpose,
  simRatios,
  simInvestmentFairValue,
  simInvestmentAmortized,
  simEquityMethod,
  simAroExit,
  simFairValue,
  simTaxProvision,
  simRevenue,
  simLease,
  simCashFlow,
  simReceivables,
  simInventory,
  simPpe,
  simDebt,
  simContingency,
  simErrorCorrection,
  simNfp,
  simGovernment,
  simEpsSec,
  simSubsequent,
];

export const generatedFarSimulations: TaskSimulation[] = factories.flatMap((factory) =>
  Array.from({ length: 5 }, (_, index) => factory(index + 1)),
);

