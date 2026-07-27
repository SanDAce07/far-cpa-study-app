import { getFarBlueprintGroupForTopic } from "@/data/farExamSpec";
import type { AreaId, Difficulty, FarSkillLevel, Question } from "@/types";

interface CpaQuestionArgs {
  id: string;
  areaId: AreaId;
  topicId: string;
  stem: string;
  correct: string;
  distractors: string[];
  rationale: string;
  difficulty?: Difficulty;
  skillLevel?: FarSkillLevel;
}

type CpaQuestionFactory = (seed: number) => Question;

function dollars(amount: number) {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

function shares(amount: number) {
  return Math.round(amount).toLocaleString("en-US");
}

function perShare(amount: number) {
  return `$${amount.toFixed(2)}`;
}

function ratio(amount: number) {
  return amount.toFixed(2);
}

function percentText(amount: number) {
  return `${amount.toFixed(1)}%`;
}

function difficultyFor(seed: number): Difficulty {
  return seed % 4 === 0 ? "medium" : "hard";
}

function skillFor(seed: number): FarSkillLevel {
  return seed % 5 === 0 ? "Application" : "Analysis";
}

function choicesFor(correct: string, distractors: string[], seed: number) {
  const uniqueDistractors = Array.from(
    new Set(distractors.filter((choice) => choice !== correct)),
  );

  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`${correct} - distractor ${uniqueDistractors.length + 1}`);
  }

  const correctIndex = (seed % 4) as 0 | 1 | 2 | 3;
  const choices = uniqueDistractors.slice(0, 3);
  choices.splice(correctIndex, 0, correct);

  return {
    choices: [choices[0], choices[1], choices[2], choices[3]] as [
      string,
      string,
      string,
      string,
    ],
    correctIndex,
  };
}

function makeQuestion(args: CpaQuestionArgs): Question {
  const seed = Number(args.id.split("-").at(-1) ?? 0);
  const { choices, correctIndex } = choicesFor(args.correct, args.distractors, seed);

  return {
    id: args.id,
    areaId: args.areaId,
    topicId: args.topicId,
    stem: args.stem,
    choices,
    correctIndex,
    rationale: args.rationale,
    difficulty: args.difficulty ?? difficultyFor(seed),
    skillLevel: args.skillLevel ?? skillFor(seed),
    blueprintGroupId: getFarBlueprintGroupForTopic(args.topicId)?.id ?? "unmapped",
    source: "cpa-scenario",
    qualityTier: "cpa-level",
  };
}

function qCpaCashFlow(seed: number) {
  const netIncome = 486000 + seed * 2200;
  const depreciation = 52000 + seed * 280;
  const impairment = 14500 + seed * 90;
  const gain = 18200 + seed * 125;
  const arIncrease = 31200 + seed * 180;
  const inventoryDecrease = 15800 + seed * 115;
  const prepaidIncrease = 6200 + seed * 70;
  const apDecrease = 9400 + seed * 85;
  const interestPayableIncrease = 4300 + seed * 55;
  const correct =
    netIncome +
    depreciation +
    impairment -
    gain -
    arIncrease +
    inventoryDecrease -
    prepaidIncrease -
    apDecrease +
    interestPayableIncrease;

  return makeQuestion({
    id: `cpa-cash-flow-indirect-${seed}`,
    areaId: "area-1",
    topicId: "statement-of-cash-flows",
    stem: `A controller is reviewing the operating section of a draft statement of cash flows prepared using the indirect method. Net income is ${dollars(netIncome)}. The draft workpapers show depreciation of ${dollars(depreciation)}, an impairment loss of ${dollars(impairment)}, a gain on sale of equipment of ${dollars(gain)}, an increase in accounts receivable of ${dollars(arIncrease)}, a decrease in inventory of ${dollars(inventoryDecrease)}, an increase in prepaid insurance of ${dollars(prepaidIncrease)}, a decrease in accounts payable of ${dollars(apDecrease)}, and an increase in interest payable of ${dollars(interestPayableIncrease)}. What amount should be reported as net cash provided by operating activities?`,
    correct: dollars(correct),
    distractors: [
      dollars(correct + gain * 2),
      dollars(correct + arIncrease + prepaidIncrease),
      dollars(correct + apDecrease * 2 - interestPayableIncrease),
    ],
    rationale: `Indirect operating cash flow starts with net income, adds noncash losses, subtracts gains, subtracts operating asset increases, adds operating asset decreases, subtracts operating liability decreases, and adds operating liability increases. The correct total is ${dollars(correct)}. The distractors add the gain, reverse working-capital signs, or treat the payable decrease as a cash inflow.`,
  });
}

function qCpaSpecialPurposeFramework(seed: number) {
  const cashReceipts = 912000 + seed * 3100;
  const beginningReceivables = 68500 + seed * 420;
  const endingReceivables = 81200 + seed * 510;
  const beginningUnearned = 22300 + seed * 160;
  const endingUnearned = 34900 + seed * 210;
  const unearnedIncrease = endingUnearned - beginningUnearned;
  const correct = cashReceipts - beginningReceivables + endingReceivables - unearnedIncrease;

  return makeQuestion({
    id: `cpa-spf-cash-to-accrual-revenue-${seed}`,
    areaId: "area-1",
    topicId: "special-purpose-frameworks",
    stem: `An entity prepared income tax-basis statements but must reconcile revenue to accrual-basis U.S. GAAP for lender reporting. Cash receipts from customers were ${dollars(cashReceipts)}. Accounts receivable were ${dollars(beginningReceivables)} at the beginning of the year and ${dollars(endingReceivables)} at year-end. Unearned revenue was ${dollars(beginningUnearned)} at the beginning of the year and ${dollars(endingUnearned)} at year-end. What accrual-basis revenue should be reported?`,
    correct: dollars(correct),
    distractors: [
      dollars(cashReceipts + endingReceivables - beginningReceivables + unearnedIncrease),
      dollars(cashReceipts),
      dollars(cashReceipts - endingReceivables + beginningReceivables - unearnedIncrease),
    ],
    rationale: `Accrual revenue equals cash receipts less beginning receivables collected, plus ending receivables earned but uncollected, and less the increase in unearned revenue. That produces ${dollars(correct)}. The distractors either treat deferred revenue backward, leave the cash basis unchanged, or reverse the receivable adjustment.`,
  });
}

function qCpaRatioAnalysis(seed: number) {
  const creditSales = 1460000 + seed * 5400;
  const beginningReceivables = 218000 + seed * 900;
  const endingReceivables = 276000 + seed * 1100;
  const averageReceivables = (beginningReceivables + endingReceivables) / 2;
  const correct = (averageReceivables / creditSales) * 365;

  return makeQuestion({
    id: `cpa-ratio-days-sales-receivables-${seed}`,
    areaId: "area-1",
    topicId: "financial-statement-ratios-performance-metrics",
    stem: `An engagement team is evaluating collectability trends. Credit sales were ${dollars(creditSales)}. Accounts receivable were ${dollars(beginningReceivables)} at the beginning of the year and ${dollars(endingReceivables)} at year-end. Assuming a 365-day year, what is days sales in receivables?`,
    correct: `${ratio(correct)} days`,
    distractors: [
      `${ratio((endingReceivables / creditSales) * 365)} days`,
      `${ratio((creditSales / averageReceivables) * 365)} days`,
      `${ratio((averageReceivables / creditSales) * 360)} days`,
    ],
    rationale: `Days sales in receivables uses average receivables divided by credit sales times 365: (${dollars(beginningReceivables)} + ${dollars(endingReceivables)}) / 2 / ${dollars(creditSales)} x 365 = ${ratio(correct)} days. The distractors use only ending receivables, invert the turnover relationship, or use the wrong day count.`,
  });
}

function qCpaDilutedEps(seed: number) {
  const netIncome = 1280000 + seed * 4200;
  const preferredDividends = 64000 + seed * 170;
  const weightedShares = 420000 + seed * 900;
  const afterTaxInterest = 28500 + seed * 95;
  const conversionShares = 52000 + seed * 110;
  const correct =
    (netIncome - preferredDividends + afterTaxInterest) /
    (weightedShares + conversionShares);

  return makeQuestion({
    id: `cpa-diluted-eps-convertible-${seed}`,
    areaId: "area-1",
    topicId: "public-company-reporting",
    stem: `A public company has net income of ${dollars(netIncome)}, cumulative preferred dividends of ${dollars(preferredDividends)}, and ${shares(weightedShares)} weighted-average common shares outstanding. Its convertible bonds are dilutive and would add ${dollars(afterTaxInterest)} back to the numerator and ${shares(conversionShares)} shares to the denominator. What diluted earnings per share should be reported?`,
    correct: perShare(correct),
    distractors: [
      perShare((netIncome - preferredDividends) / weightedShares),
      perShare((netIncome + afterTaxInterest) / (weightedShares + conversionShares)),
      perShare((netIncome - preferredDividends) / (weightedShares + conversionShares)),
    ],
    rationale: `Diluted EPS for dilutive convertible debt starts with income available to common shareholders, adds back avoided after-tax interest, and includes the conversion shares. The computation is (${dollars(netIncome)} - ${dollars(preferredDividends)} + ${dollars(afterTaxInterest)}) / (${shares(weightedShares)} + ${shares(conversionShares)}) = ${perShare(correct)}. The distractors use basic EPS, forget preferred dividends, or omit the numerator add-back.`,
  });
}

function qCpaNfpContribution(seed: number) {
  const grant = 340000 + seed * 1700;
  const matchingTarget = 85000 + seed * 440;
  const raised = seed % 3 === 0 ? matchingTarget + 10000 : matchingTarget - 12000;
  const conditionMet = raised >= matchingTarget;
  const correct = conditionMet ? grant : 0;

  return makeQuestion({
    id: `cpa-nfp-conditional-promise-${seed}`,
    areaId: "area-1",
    topicId: "not-for-profit-financial-statements",
    stem: `A foundation promises to transfer ${dollars(grant)} to a not-for-profit, but the agreement requires the NFP to raise ${dollars(matchingTarget)} from other donors before it is entitled to the award. The donor has a right of release if the matching requirement is not met. By year-end, the NFP raised ${dollars(raised)}. What contribution revenue should the NFP recognize from the foundation promise at year-end?`,
    correct: dollars(correct),
    distractors: conditionMet
      ? [dollars(0), dollars(raised), dollars(Math.min(grant, raised))]
      : [dollars(grant), dollars(raised), dollars(Math.min(grant, raised))],
    rationale: `A conditional contribution is not recognized until the barrier is substantially overcome and the donor right of release lapses. Here the recognized amount is ${dollars(correct)}. The distractors either ignore the condition or confuse other donor receipts with revenue from this promise.`,
  });
}

function qCpaGovernmentalRevenue(seed: number) {
  const collectedDuringYear = 1240000 + seed * 3900;
  const collectedWithinSixtyDays = 172000 + seed * 800;
  const collectedAfterSixtyDays = 94000 + seed * 550;
  const estimatedUncollectible = 36000 + seed * 130;
  const correct = collectedDuringYear + collectedWithinSixtyDays;

  return makeQuestion({
    id: `cpa-governmental-availability-property-tax-${seed}`,
    areaId: "area-1",
    topicId: "governmental-accounting-foundations",
    stem: `A city general fund levied property taxes for the current fiscal year. The city collected ${dollars(collectedDuringYear)} during the year, ${dollars(collectedWithinSixtyDays)} within 60 days after year-end, and expects to collect ${dollars(collectedAfterSixtyDays)} later in the following year. Estimated uncollectible taxes are ${dollars(estimatedUncollectible)}. Under modified accrual accounting, what amount should be recognized as property tax revenue in the general fund?`,
    correct: dollars(correct),
    distractors: [
      dollars(collectedDuringYear + collectedWithinSixtyDays + collectedAfterSixtyDays),
      dollars(collectedDuringYear),
      dollars(collectedDuringYear + collectedWithinSixtyDays - estimatedUncollectible),
    ],
    rationale: `Governmental funds recognize revenues when measurable and available. Taxes collected during the year and soon enough after year-end are available, but later collections are deferred. The answer is ${dollars(correct)}. The distractors include unavailable collections, omit the 60-day collections, or subtract uncollectibles from amounts already described as collected.`,
  });
}

function qCpaBankReconciliation(seed: number) {
  const bankBalance = 286000 + seed * 980;
  const depositsInTransit = 38400 + seed * 210;
  const outstandingChecks = 29700 + seed * 175;
  const bankErrorOverstatement = 4100 + seed * 40;
  const correct = bankBalance + depositsInTransit - outstandingChecks - bankErrorOverstatement;

  return makeQuestion({
    id: `cpa-cash-bank-reconciliation-${seed}`,
    areaId: "area-2",
    topicId: "cash-and-cash-equivalents",
    stem: `A year-end bank statement shows a balance of ${dollars(bankBalance)}. The reconciliation includes deposits in transit of ${dollars(depositsInTransit)}, outstanding checks of ${dollars(outstandingChecks)}, and a bank error that overstated the bank balance by ${dollars(bankErrorOverstatement)}. What adjusted cash balance should be reported before considering book-side reconciling items?`,
    correct: dollars(correct),
    distractors: [
      dollars(bankBalance - depositsInTransit + outstandingChecks - bankErrorOverstatement),
      dollars(bankBalance + depositsInTransit - outstandingChecks + bankErrorOverstatement),
      dollars(bankBalance + depositsInTransit),
    ],
    rationale: `Bank-side adjustments add deposits in transit, subtract outstanding checks, and correct bank errors. The adjusted bank balance is ${dollars(correct)}. The distractors reverse bank-side timing items, treat the bank error as an increase, or omit outstanding checks.`,
  });
}

function qCpaReceivablesCecl(seed: number) {
  const currentAllowanceCredit = 18600 + seed * 85;
  const writeOffAfterTrialBalance = 7200 + seed * 45;
  const expectedCreditLoss = 51200 + seed * 170;
  const adjustedAllowanceBeforeExpense = currentAllowanceCredit - writeOffAfterTrialBalance;
  const correct = expectedCreditLoss - adjustedAllowanceBeforeExpense;

  return makeQuestion({
    id: `cpa-receivables-cecl-adjustment-${seed}`,
    areaId: "area-2",
    topicId: "trade-receivables",
    stem: `Before recording year-end bad debt expense, a company has a credit balance of ${dollars(currentAllowanceCredit)} in the allowance for credit losses. A ${dollars(writeOffAfterTrialBalance)} specific account is approved for write-off before the estimate is updated. The current expected credit loss model indicates a required ending allowance of ${dollars(expectedCreditLoss)}. What bad debt expense should be recorded?`,
    correct: dollars(correct),
    distractors: [
      dollars(expectedCreditLoss - currentAllowanceCredit),
      dollars(expectedCreditLoss + writeOffAfterTrialBalance),
      dollars(expectedCreditLoss),
    ],
    rationale: `The write-off reduces both receivables and the allowance before the year-end estimate. The allowance balance before expense is ${dollars(adjustedAllowanceBeforeExpense)}, so expense must bring it to ${dollars(expectedCreditLoss)}. The correct adjustment is ${dollars(correct)}. The distractors ignore the write-off or record the ending allowance as expense.`,
  });
}

function qCpaInventoryCutoff(seed: number) {
  const physicalCount = 614000 + seed * 2100;
  const fobShippingPoint = 46800 + seed * 240;
  const fobDestination = 38200 + seed * 190;
  const consignedOut = 29500 + seed * 150;
  const nrvWriteDown = 9200 + seed * 70;
  const correct = physicalCount + fobShippingPoint + consignedOut - nrvWriteDown;

  return makeQuestion({
    id: `cpa-inventory-cutoff-nrv-${seed}`,
    areaId: "area-2",
    topicId: "inventory",
    stem: `A physical inventory count totals ${dollars(physicalCount)}. Goods purchased FOB shipping point with a cost of ${dollars(fobShippingPoint)} were in transit at year-end and excluded from the count. Goods purchased FOB destination costing ${dollars(fobDestination)} were also in transit and excluded. Inventory held by a consignee for the company costing ${dollars(consignedOut)} was excluded from the count. Included inventory has cost exceeding net realizable value by ${dollars(nrvWriteDown)}. What ending inventory should be reported?`,
    correct: dollars(correct),
    distractors: [
      dollars(physicalCount + fobShippingPoint + fobDestination + consignedOut - nrvWriteDown),
      dollars(physicalCount + fobShippingPoint - nrvWriteDown),
      dollars(physicalCount + consignedOut),
    ],
    rationale: `Inventory includes goods owned by the company. FOB shipping point purchases and consigned-out goods are owned; FOB destination goods in transit are not yet owned. Lower of cost and net realizable value reduces the reported amount. The answer is ${dollars(correct)}. The distractors include FOB destination goods, omit consigned inventory, or miss the NRV write-down.`,
  });
}

function qCpaPpeHeldForSale(seed: number) {
  const cost = 820000 + seed * 2600;
  const accumulatedDepreciation = 235000 + seed * 930;
  const fairValue = 548000 + seed * 1700;
  const costToSell = 27000 + seed * 100;
  const carryingAmount = cost - accumulatedDepreciation;
  const fairValueLessCosts = fairValue - costToSell;
  const correct = Math.max(0, carryingAmount - fairValueLessCosts);

  return makeQuestion({
    id: `cpa-ppe-held-for-sale-impairment-${seed}`,
    areaId: "area-2",
    topicId: "property-plant-equipment",
    stem: `Equipment qualifies as held for sale at year-end. Its cost is ${dollars(cost)}, accumulated depreciation is ${dollars(accumulatedDepreciation)}, fair value is ${dollars(fairValue)}, and estimated costs to sell are ${dollars(costToSell)}. What loss should be recognized on classification as held for sale?`,
    correct: dollars(correct),
    distractors: [
      dollars(Math.max(0, carryingAmount - fairValue)),
      dollars(costToSell),
      dollars(Math.max(0, fairValueLessCosts - carryingAmount)),
    ],
    rationale: `A long-lived asset held for sale is measured at the lower of carrying amount or fair value less cost to sell. Carrying amount is ${dollars(carryingAmount)} and fair value less cost to sell is ${dollars(fairValueLessCosts)}, so the loss is ${dollars(correct)}. The distractors ignore selling costs, record selling costs alone, or reverse the loss.`,
  });
}

function qCpaIntangibleImpairment(seed: number) {
  const carryingAmount = 376000 + seed * 1300;
  const undiscountedCashFlows = 342000 + seed * 900;
  const fairValue = 296000 + seed * 760;
  const correct = carryingAmount - fairValue;

  return makeQuestion({
    id: `cpa-intangible-finite-impairment-${seed}`,
    areaId: "area-2",
    topicId: "finite-lived-intangible-assets",
    stem: `A finite-lived customer list has a carrying amount of ${dollars(carryingAmount)}. Management identifies impairment indicators. The expected undiscounted cash flows are ${dollars(undiscountedCashFlows)}, and the asset's fair value is ${dollars(fairValue)}. What impairment loss should be recognized?`,
    correct: dollars(correct),
    distractors: [
      dollars(carryingAmount - undiscountedCashFlows),
      dollars(undiscountedCashFlows - fairValue),
      dollars(0),
    ],
    rationale: `A finite-lived intangible is tested for recoverability using undiscounted cash flows. Because those cash flows are below carrying amount, impairment is measured as carrying amount less fair value: ${dollars(correct)}. The distractors use the recoverability shortfall, compare undiscounted cash flows to fair value, or skip the impairment trigger.`,
  });
}

function qCpaFairValueInvestment(seed: number) {
  const classification = seed % 2 === 0 ? "trading" : "available-for-sale debt";
  const fairValueIncrease = 22400 + seed * 90;
  const interestIncome = 7600 + seed * 35;
  const correct = classification === "trading" ? fairValueIncrease : 0;

  return makeQuestion({
    id: `cpa-investment-fair-value-classification-${seed}`,
    areaId: "area-2",
    topicId: "investments-fair-value",
    stem: `A company holds an investment classified as ${classification}. During the year, the investment earns ${dollars(interestIncome)} of interest and has an unrealized fair value increase of ${dollars(fairValueIncrease)}. What amount from the fair value change should be included in net income for the year?`,
    correct: dollars(correct),
    distractors:
      classification === "trading"
        ? [dollars(0), dollars(interestIncome + fairValueIncrease), dollars(interestIncome)]
        : [dollars(fairValueIncrease), dollars(interestIncome + fairValueIncrease), dollars(interestIncome)],
    rationale: `Trading-security unrealized gains and losses are reported in net income, while available-for-sale debt security unrealized changes generally go to OCI. The question asks only for the fair value change included in net income, so the answer is ${dollars(correct)}. The distractors include interest income or apply trading treatment to AFS debt.`,
  });
}

function qCpaAmortizedCostInvestment(seed: number) {
  const beginningCarryingAmount = 468000 + seed * 1450;
  const effectiveRate = 0.072;
  const couponCash = 29600 + seed * 60;
  const interestIncome = beginningCarryingAmount * effectiveRate;
  const discountAmortization = interestIncome - couponCash;
  const correct = beginningCarryingAmount + discountAmortization;

  return makeQuestion({
    id: `cpa-investment-amortized-cost-rollforward-${seed}`,
    areaId: "area-2",
    topicId: "investments-amortized-cost",
    stem: `A held-to-maturity debt security has a beginning amortized cost of ${dollars(beginningCarryingAmount)}. The effective yield is ${percentText(effectiveRate * 100)}, and cash interest received during the year is ${dollars(couponCash)}. There are no credit losses. What is the security's ending amortized cost?`,
    correct: dollars(correct),
    distractors: [
      dollars(beginningCarryingAmount - discountAmortization),
      dollars(beginningCarryingAmount + couponCash),
      dollars(beginningCarryingAmount),
    ],
    rationale: `For a discount investment, interest income under the effective-interest method exceeds cash interest and increases amortized cost. Ending amortized cost is ${dollars(beginningCarryingAmount)} + (${dollars(interestIncome)} - ${dollars(couponCash)}) = ${dollars(correct)}. The distractors reverse the discount amortization, add cash interest, or ignore amortization.`,
  });
}

function qCpaEquityMethod(seed: number) {
  const cost = 740000 + seed * 2300;
  const ownership = 0.3;
  const investeeIncome = 260000 + seed * 900;
  const dividends = 84000 + seed * 260;
  const excessBasis = 120000 + seed * 400;
  const usefulLife = 10;
  const basisAmortization = excessBasis / usefulLife;
  const correct = cost + investeeIncome * ownership - dividends * ownership - basisAmortization;

  return makeQuestion({
    id: `cpa-equity-method-carrying-amount-${seed}`,
    areaId: "area-2",
    topicId: "equity-method-investments",
    stem: `Investor owns 30% of Investee and applies the equity method. The investment cost was ${dollars(cost)}. Investee reported net income of ${dollars(investeeIncome)} and paid dividends of ${dollars(dividends)}. Investor's excess basis is attributable to depreciable assets with a 10-year remaining life. The excess basis is ${dollars(excessBasis)}. What is the investment carrying amount at year-end?`,
    correct: dollars(correct),
    distractors: [
      dollars(cost + investeeIncome * ownership - dividends * ownership),
      dollars(cost + dividends * ownership - investeeIncome * ownership),
      dollars(cost + investeeIncome * ownership - basisAmortization),
    ],
    rationale: `Equity method carrying amount increases for the investor's share of income, decreases for dividends, and decreases for amortization of excess basis assigned to depreciable assets. The correct carrying amount is ${dollars(correct)}. The distractors omit basis amortization, reverse dividends and income, or treat dividends as income.`,
  });
}

function qCpaPayablesAccrual(seed: number) {
  const sales = 1840000 + seed * 5200;
  const claimRate = 0.024;
  const beginningLiability = 21800 + seed * 95;
  const cashPaid = 28700 + seed * 120;
  const warrantyExpense = sales * claimRate;
  const correct = beginningLiability + warrantyExpense - cashPaid;

  return makeQuestion({
    id: `cpa-payables-warranty-accrual-${seed}`,
    areaId: "area-2",
    topicId: "payables-and-accrued-liabilities",
    stem: `A company provides assurance-type warranties and estimates warranty claims at ${percentText(claimRate * 100)} of sales. Current-year sales were ${dollars(sales)}. The warranty liability had a beginning credit balance of ${dollars(beginningLiability)}, and the company paid ${dollars(cashPaid)} of claims during the year. What ending warranty liability should be reported?`,
    correct: dollars(correct),
    distractors: [
      dollars(warrantyExpense),
      dollars(beginningLiability + cashPaid - warrantyExpense),
      dollars(warrantyExpense - cashPaid),
    ],
    rationale: `Assurance warranty expense is accrued as sales occur. The liability rolls forward as beginning liability plus estimated expense less claims paid: ${dollars(correct)}. The distractors report expense instead of liability, reverse payments, or omit the beginning balance.`,
  });
}

function qCpaAro(seed: number) {
  const presentValue = 188000 + seed * 820;
  const creditAdjustedRate = 0.065;
  const correct = presentValue * (1 + creditAdjustedRate);

  return makeQuestion({
    id: `cpa-aro-accretion-${seed}`,
    areaId: "area-2",
    topicId: "asset-retirement-exit-obligations",
    stem: `A company recognizes an asset retirement obligation with an initial present value of ${dollars(presentValue)} and a credit-adjusted risk-free rate of ${percentText(creditAdjustedRate * 100)}. No settlement payments are made during the first year. What ARO liability should be reported at the end of year 1?`,
    correct: dollars(correct),
    distractors: [dollars(presentValue), dollars(presentValue * creditAdjustedRate), dollars(presentValue / (1 + creditAdjustedRate))],
    rationale: `An ARO liability is accreted over time using the credit-adjusted risk-free rate. The ending liability is ${dollars(presentValue)} plus accretion of ${dollars(presentValue * creditAdjustedRate)}, or ${dollars(correct)}. The distractors omit accretion, report only accretion expense, or discount again.`,
  });
}

function qCpaDebtExtinguishment(seed: number) {
  const faceAmount = 760000 + seed * 2100;
  const unamortizedDiscount = 34200 + seed * 140;
  const unamortizedIssueCost = 8800 + seed * 55;
  const reacquisitionPrice = 704000 + seed * 1800;
  const carryingAmount = faceAmount - unamortizedDiscount - unamortizedIssueCost;
  const correct = carryingAmount - reacquisitionPrice;

  return makeQuestion({
    id: `cpa-debt-extinguishment-gain-${seed}`,
    areaId: "area-2",
    topicId: "long-term-debt",
    stem: `A company legally extinguishes bonds with a face amount of ${dollars(faceAmount)}. At the extinguishment date, unamortized discount is ${dollars(unamortizedDiscount)} and unamortized debt issuance costs are ${dollars(unamortizedIssueCost)}. The company pays the bondholders ${dollars(reacquisitionPrice)}. What gain on extinguishment should be recognized?`,
    correct: dollars(correct),
    distractors: [
      dollars(faceAmount - reacquisitionPrice),
      dollars(faceAmount - unamortizedDiscount - reacquisitionPrice),
      dollars(reacquisitionPrice - carryingAmount),
    ],
    rationale: `Gain or loss on extinguishment compares the debt's carrying amount with the reacquisition price. Carrying amount is face less unamortized discount and issuance costs, so the gain is ${dollars(correct)}. The distractors use face amount, ignore issuance costs, or reverse the sign.`,
  });
}

function qCpaEquityDividend(seed: number) {
  const sharesOutstanding = 180000 + seed * 420;
  const dividendRate = 0.1;
  const marketPrice = 32 + (seed % 5);
  const parValue = 5;
  const sharesIssued = sharesOutstanding * dividendRate;
  const correct = sharesIssued * marketPrice;

  return makeQuestion({
    id: `cpa-equity-small-stock-dividend-${seed}`,
    areaId: "area-2",
    topicId: "equity-accounts",
    stem: `A corporation declares and distributes a 10% stock dividend when ${shares(sharesOutstanding)} common shares are outstanding. The common stock has a ${dollars(parValue)} par value and a ${dollars(marketPrice)} market price on the declaration date. What amount should be debited to retained earnings?`,
    correct: dollars(correct),
    distractors: [
      dollars(sharesIssued * parValue),
      dollars(sharesOutstanding * parValue),
      dollars(sharesOutstanding * marketPrice),
    ],
    rationale: `A small stock dividend is recorded at fair value on the declaration date. Retained earnings is debited for ${shares(sharesIssued)} shares x ${dollars(marketPrice)}, or ${dollars(correct)}. The distractors use par value, all outstanding shares, or the wrong measurement basis.`,
  });
}

function qCpaIncomeTaxes(seed: number) {
  const pretaxBookIncome = 1180000 + seed * 4100;
  const municipalInterest = 36000 + seed * 120;
  const excessTaxDepreciation = 92000 + seed * 260;
  const nondeductibleFines = 14500 + seed * 80;
  const taxRate = 0.21;
  const taxableIncome =
    pretaxBookIncome - municipalInterest - excessTaxDepreciation + nondeductibleFines;
  const correct = taxableIncome * taxRate;

  return makeQuestion({
    id: `cpa-income-tax-current-provision-${seed}`,
    areaId: "area-3",
    topicId: "deferred-taxes-income-taxes",
    stem: `Pretax financial income is ${dollars(pretaxBookIncome)}. Included in pretax income is ${dollars(municipalInterest)} of tax-exempt municipal bond interest. Tax depreciation exceeds book depreciation by ${dollars(excessTaxDepreciation)}. Nondeductible fines are ${dollars(nondeductibleFines)}. The enacted tax rate is ${percentText(taxRate * 100)}. What current income tax payable should be recognized?`,
    correct: dollars(correct),
    distractors: [
      dollars(pretaxBookIncome * taxRate),
      dollars((pretaxBookIncome - municipalInterest + excessTaxDepreciation + nondeductibleFines) * taxRate),
      dollars((pretaxBookIncome - excessTaxDepreciation) * taxRate),
    ],
    rationale: `Current tax payable is based on taxable income, not pretax book income. Tax-exempt interest is subtracted, excess tax depreciation is subtracted as a temporary difference, and nondeductible fines are added back. Taxable income times ${percentText(taxRate * 100)} equals ${dollars(correct)}. The distractors ignore book-tax adjustments or reverse the temporary difference.`,
  });
}

function qCpaErrorCorrection(seed: number) {
  const inventoryOverstatement = 78000 + seed * 260;
  const taxRate = 0.25;
  const correct = inventoryOverstatement * (1 - taxRate);

  return makeQuestion({
    id: `cpa-error-correction-retained-earnings-${seed}`,
    areaId: "area-3",
    topicId: "accounting-changes-error-corrections",
    stem: `During preparation of comparative financial statements, a company discovers that prior-year ending inventory was overstated by ${dollars(inventoryOverstatement)}. The error is material. The tax rate is ${percentText(taxRate * 100)}. What adjustment should be made to beginning retained earnings of the earliest period presented?`,
    correct: `Decrease retained earnings by ${dollars(correct)}`,
    distractors: [
      `Increase retained earnings by ${dollars(correct)}`,
      `Decrease retained earnings by ${dollars(inventoryOverstatement)}`,
      "No retained earnings adjustment; account for it prospectively",
    ],
    rationale: `Overstated ending inventory understated cost of goods sold and overstated prior-period net income and retained earnings. A material prior-period error is corrected retrospectively, net of tax. Retained earnings decreases by ${dollars(correct)}. The distractors reverse the direction, ignore tax, or treat an error like a change in estimate.`,
  });
}

function qCpaContingency(seed: number) {
  const low = 165000 + seed * 750;
  const high = low + 90000 + seed * 300;

  return makeQuestion({
    id: `cpa-contingency-range-accrual-${seed}`,
    areaId: "area-3",
    topicId: "contingencies-and-commitments",
    stem: `Legal counsel states that an unfavorable litigation outcome is probable. The reasonably estimable loss range is ${dollars(low)} to ${dollars(high)}, and no amount within the range is a better estimate than any other amount. What loss should be accrued?`,
    correct: dollars(low),
    distractors: [dollars(high), dollars((low + high) / 2), dollars(0)],
    rationale: `When a loss is probable and reasonably estimable, accrue the best estimate. If no amount in a range is better than another, accrue the minimum and disclose the possible additional exposure. The correct accrual is ${dollars(low)}. The distractors use the high end, midpoint, or omit a required accrual.`,
  });
}

function qCpaRevenueVariableConsideration(seed: number) {
  const fixedPrice = 620000 + seed * 1800;
  const successBonus = 90000 + seed * 260;
  const probability = 0.7;
  const constraintCap = 54000 + seed * 110;
  const expectedBonus = successBonus * probability;
  const includedBonus = Math.min(expectedBonus, constraintCap);
  const correct = fixedPrice + includedBonus;

  return makeQuestion({
    id: `cpa-revenue-variable-consideration-constraint-${seed}`,
    areaId: "area-3",
    topicId: "revenue-recognition",
    stem: `A contract has fixed consideration of ${dollars(fixedPrice)} and a performance bonus of ${dollars(successBonus)}. Management estimates a 70% probability of earning the bonus, but concludes that only ${dollars(constraintCap)} of variable consideration is probable of not resulting in a significant reversal. What transaction price should be used at contract inception?`,
    correct: dollars(correct),
    distractors: [
      dollars(fixedPrice + expectedBonus),
      dollars(fixedPrice + successBonus),
      dollars(fixedPrice),
    ],
    rationale: `Variable consideration is estimated, then constrained to the amount probable of not causing a significant revenue reversal. The included bonus is ${dollars(includedBonus)}, so the transaction price is ${dollars(correct)}. The distractors ignore the constraint, include the full bonus, or exclude variable consideration entirely.`,
  });
}

function qCpaRevenuePrincipalAgent(seed: number) {
  const grossBillings = 520000 + seed * 1600;
  const supplierCost = 431000 + seed * 1250;
  const commission = grossBillings - supplierCost;
  const isPrincipal = seed % 2 === 0;
  const correct = isPrincipal ? grossBillings : commission;
  const indicator = isPrincipal
    ? "controls the specified goods before transfer, has inventory risk, and has discretion in setting price"
    : "arranges for a third-party supplier to provide the goods, does not control the goods before transfer, and earns a fixed margin";

  return makeQuestion({
    id: `cpa-revenue-principal-agent-${seed}`,
    areaId: "area-3",
    topicId: "revenue-recognition",
    stem: `An entity bills customers ${dollars(grossBillings)} for goods and remits ${dollars(supplierCost)} to a supplier. The contract analysis shows that the entity ${indicator}. What revenue should the entity recognize?`,
    correct: dollars(correct),
    distractors: isPrincipal
      ? [dollars(commission), dollars(supplierCost), dollars(grossBillings + commission)]
      : [dollars(grossBillings), dollars(supplierCost), dollars(grossBillings + commission)],
    rationale: `A principal reports revenue gross because it controls the specified good or service before transfer; an agent reports net commission or fee revenue. Based on the stated indicators, revenue is ${dollars(correct)}. The distractors use the opposite principal-agent presentation or treat supplier cost as revenue.`,
  });
}

function qCpaFairValueHierarchy(seed: number) {
  const scenarios = [
    {
      fact: "an unadjusted quoted price for the identical security in an active exchange market",
      answer: "Level 1",
      trap: "Level 2",
    },
    {
      fact: "a quoted price for a similar liability in an active market, adjusted for differences in terms",
      answer: "Level 2",
      trap: "Level 1",
    },
    {
      fact: "a discounted cash flow model driven primarily by management forecasts that market participants cannot observe",
      answer: "Level 3",
      trap: "Level 2",
    },
    {
      fact: "corroborated market interest-rate curves and observable credit spreads for the same remaining term",
      answer: "Level 2",
      trap: "Level 3",
    },
  ];
  const scenario = scenarios[seed % scenarios.length];

  return makeQuestion({
    id: `cpa-fair-value-hierarchy-${seed}`,
    areaId: "area-3",
    topicId: "fair-value-measurements",
    stem: `A valuation specialist measures fair value using ${scenario.fact}. Which fair value hierarchy level best describes the significant inputs?`,
    correct: scenario.answer,
    distractors: [scenario.trap, "Level 1", "Level 3", "Amortized cost"],
    rationale: `The fair value hierarchy prioritizes observable inputs. Level 1 uses unadjusted quoted prices for identical items in active markets, Level 2 uses other observable inputs, and Level 3 uses significant unobservable inputs. The facts point to ${scenario.answer}. The distractors either overstate observability, understate observability, or use a measurement basis that is not a hierarchy level.`,
  });
}

function qCpaLeaseMeasurement(seed: number) {
  const commencementPayment = 44000 + seed * 140;
  const remainingPayment = 44000 + seed * 140;
  const presentValueFactor = 3.55 + (seed % 4) * 0.08;
  const correct = remainingPayment * presentValueFactor;

  return makeQuestion({
    id: `cpa-lease-initial-liability-${seed}`,
    areaId: "area-3",
    topicId: "lessee-accounting",
    stem: `A lessee signs a five-year lease. Annual payments of ${dollars(commencementPayment)} are due at commencement and at the end of each of the next four years. The present value factor for the four remaining end-of-year payments at the lessee's incremental borrowing rate is ${presentValueFactor.toFixed(2)}. There are no purchase options, residual guarantees, or initial direct costs. What lease liability should the lessee recognize at commencement?`,
    correct: dollars(correct),
    distractors: [
      dollars(commencementPayment + correct),
      dollars(commencementPayment * 5),
      dollars(commencementPayment),
    ],
    rationale: `The lease liability includes unpaid lease payments measured at present value. A payment made at commencement is included in the ROU asset but not in the initial lease liability. The liability is ${dollars(remainingPayment)} x ${presentValueFactor.toFixed(2)} = ${dollars(correct)}. The distractors include the commencement payment in the liability, use undiscounted payments, or report only the first payment.`,
  });
}

function qCpaBusinessCombinationGoodwill(seed: number) {
  const considerationTransferred = 1850000 + seed * 6200;
  const fairValueNci = 390000 + seed * 1300;
  const identifiableAssets = 2480000 + seed * 7000;
  const liabilitiesAssumed = 612000 + seed * 2100;
  const correct = considerationTransferred + fairValueNci - (identifiableAssets - liabilitiesAssumed);

  return makeQuestion({
    id: `cpa-business-combination-goodwill-${seed}`,
    areaId: "area-3",
    topicId: "business-combinations",
    stem: `An acquirer obtains control of 80% of a target. Consideration transferred is ${dollars(considerationTransferred)}. The acquisition-date fair value of the noncontrolling interest is ${dollars(fairValueNci)}. Identifiable assets acquired have a fair value of ${dollars(identifiableAssets)}, and liabilities assumed have a fair value of ${dollars(liabilitiesAssumed)}. What goodwill should be recognized?`,
    correct: dollars(correct),
    distractors: [
      dollars(considerationTransferred - (identifiableAssets - liabilitiesAssumed)),
      dollars(considerationTransferred + fairValueNci - identifiableAssets),
      dollars(0),
    ],
    rationale: `Goodwill equals consideration transferred plus the fair value of NCI and any previously held interest, less fair value of identifiable net assets acquired. The answer is ${dollars(correct)}. The distractors omit NCI, omit liabilities assumed, or incorrectly assume no goodwill.`,
  });
}

function qCpaConsolidationNci(seed: number) {
  const ownership = 0.8;
  const subIncome = 318000 + seed * 980;
  const upstreamProfit = 42000 + seed * 170;
  const correct = (subIncome - upstreamProfit) * (1 - ownership);

  return makeQuestion({
    id: `cpa-consolidation-upstream-nci-${seed}`,
    areaId: "area-3",
    topicId: "consolidated-financial-statements",
    stem: `Parent owns 80% of Subsidiary. Subsidiary reports net income of ${dollars(subIncome)}. Included in Subsidiary's income is ${dollars(upstreamProfit)} of unrealized profit on inventory sold upstream to Parent that remains on hand at year-end. What income is attributable to the noncontrolling interest?`,
    correct: dollars(correct),
    distractors: [
      dollars(subIncome * 0.2),
      dollars((subIncome - upstreamProfit) * 0.8),
      dollars(subIncome * 0.8 - upstreamProfit),
    ],
    rationale: `Upstream unrealized profit is eliminated from subsidiary income before allocating income between controlling and noncontrolling interests. NCI income is (${dollars(subIncome)} - ${dollars(upstreamProfit)}) x 20% = ${dollars(correct)}. The distractors ignore the upstream elimination or allocate the wrong ownership share.`,
  });
}

function qCpaForeignCurrency(seed: number) {
  const foreignAmount = 280000 + seed * 900;
  const purchaseRate = 1.12 + (seed % 4) * 0.01;
  const yearEndRate = purchaseRate - 0.05;
  const settlementRate = yearEndRate + 0.03;
  const correct = foreignAmount * (purchaseRate - yearEndRate);

  return makeQuestion({
    id: `cpa-foreign-currency-payable-remeasurement-${seed}`,
    areaId: "area-3",
    topicId: "foreign-currency",
    stem: `A U.S. company purchases inventory on account for ${shares(foreignAmount)} foreign currency units when the spot rate is $${purchaseRate.toFixed(2)}. The payable remains outstanding at year-end, when the spot rate is $${yearEndRate.toFixed(2)}. The payable is settled after year-end at $${settlementRate.toFixed(2)}. What foreign currency transaction gain should be recognized at year-end?`,
    correct: dollars(correct),
    distractors: [
      dollars(foreignAmount * (settlementRate - yearEndRate)),
      dollars(foreignAmount * (purchaseRate - settlementRate)),
      dollars(0),
    ],
    rationale: `A foreign currency payable is remeasured at the year-end rate. Because the foreign currency weakened from $${purchaseRate.toFixed(2)} to $${yearEndRate.toFixed(2)}, the dollar liability decreases and a gain is recognized at year-end. The gain is ${shares(foreignAmount)} x $${(purchaseRate - yearEndRate).toFixed(2)} = ${dollars(correct)}. The distractors use the post-year-end settlement change, combine both periods, or ignore remeasurement.`,
  });
}

function qCpaNonmonetaryExchange(seed: number) {
  const oldAssetBookValue = 144000 + seed * 450;
  const oldAssetFairValue = 168000 + seed * 520;
  const cashPaid = 26000 + seed * 90;
  const commercialSubstance = seed % 3 !== 0;
  const correct = commercialSubstance ? oldAssetFairValue - oldAssetBookValue : 0;

  return makeQuestion({
    id: `cpa-nonmonetary-commercial-substance-${seed}`,
    areaId: "area-3",
    topicId: "nonreciprocal-nonmonetary-transfers",
    stem: `A company exchanges equipment with a carrying amount of ${dollars(oldAssetBookValue)} and a fair value of ${dollars(oldAssetFairValue)} for new equipment, paying ${dollars(cashPaid)} in cash. The exchange ${commercialSubstance ? "has" : "does not have"} commercial substance. What gain should be recognized on the exchange?`,
    correct: dollars(correct),
    distractors: commercialSubstance
      ? [
          dollars(0),
          dollars(oldAssetFairValue + cashPaid - oldAssetBookValue),
          dollars(cashPaid),
        ]
      : [
          dollars(oldAssetFairValue - oldAssetBookValue),
          dollars(oldAssetFairValue + cashPaid - oldAssetBookValue),
          dollars(cashPaid),
        ],
    rationale: `A nonmonetary exchange with commercial substance is measured at fair value and recognizes gain. Without commercial substance, gain recognition is generally deferred unless boot received changes the analysis. Based on the stated facts, the gain is ${dollars(correct)}. The distractors ignore commercial substance, include cash paid as additional gain, or treat boot paid as gain.`,
  });
}

function qCpaSoftwareCosts(seed: number) {
  const preliminary = 42000 + seed * 130;
  const applicationDevelopment = 186000 + seed * 560;
  const training = 31000 + seed * 90;
  const postImplementation = 24000 + seed * 80;
  const correct = applicationDevelopment;

  return makeQuestion({
    id: `cpa-software-internal-use-capitalization-${seed}`,
    areaId: "area-3",
    topicId: "research-development-software",
    stem: `A company develops internal-use software. Costs incurred are ${dollars(preliminary)} in the preliminary project stage, ${dollars(applicationDevelopment)} for application development after authorization, ${dollars(training)} for user training, and ${dollars(postImplementation)} for post-implementation maintenance. What amount should be capitalized?`,
    correct: dollars(correct),
    distractors: [
      dollars(preliminary + applicationDevelopment),
      dollars(applicationDevelopment + training),
      dollars(preliminary + applicationDevelopment + training + postImplementation),
    ],
    rationale: `For internal-use software, qualifying application-development costs are capitalized after the preliminary stage is complete and management authorizes the project. Preliminary, training, and maintenance costs are expensed. The capitalized amount is ${dollars(correct)}. The distractors capitalize preliminary-stage, training, or maintenance costs.`,
  });
}

function qCpaSubsequentEvents(seed: number) {
  const settlement = 214000 + seed * 670;
  const lawsuitExisted = seed % 2 === 0;
  const correct = lawsuitExisted
    ? `Recognize an adjustment for ${dollars(settlement)} if the amount confirms conditions existing at year-end`
    : "Disclose the event if material, but do not adjust the year-end amounts";

  return makeQuestion({
    id: `cpa-subsequent-events-recognition-${seed}`,
    areaId: "area-3",
    topicId: "subsequent-events",
    stem: `Before the financial statements are issued, a company ${lawsuitExisted ? `settles litigation for ${dollars(settlement)} related to a claim that existed at year-end` : `experiences a facility fire causing an estimated ${dollars(settlement)} loss after year-end; no condition related to the fire existed at year-end`}. What is the appropriate subsequent-events treatment?`,
    correct,
    distractors: [
      "Recognize an adjustment in all cases because the event occurred before issuance",
      "Never disclose subsequent events after the balance sheet date",
      lawsuitExisted
        ? "Disclose only; recognized subsequent events are prohibited"
        : `Recognize an adjustment for ${dollars(settlement)}`,
    ],
    rationale: `Recognized subsequent events provide evidence about conditions that existed at the balance sheet date. Nonrecognized subsequent events relate to conditions that arose after year-end and are disclosed if material. The facts support: ${correct}. The distractors either adjust all post-year-end events, prohibit needed disclosure, or reverse the recognized/nonrecognized distinction.`,
  });
}

function qCpaPensionFundedStatus(seed: number) {
  const pbo = 1480000 + seed * 3900;
  const planAssets = 1230000 + seed * 3100;
  const correct = pbo - planAssets;

  return makeQuestion({
    id: `cpa-pension-funded-status-${seed}`,
    areaId: "area-3",
    topicId: "compensation-benefits-pensions",
    stem: `At year-end, a defined benefit pension plan has a projected benefit obligation of ${dollars(pbo)} and plan assets at fair value of ${dollars(planAssets)}. What amount should be reported on the employer's balance sheet for the plan's funded status?`,
    correct: `Net pension liability of ${dollars(correct)}`,
    distractors: [
      `Net pension asset of ${dollars(correct)}`,
      `Pension expense of ${dollars(correct)}`,
      `No balance sheet amount; only note disclosure is required`,
    ],
    rationale: `The funded status of a defined benefit plan is recognized on the balance sheet as plan assets less the projected benefit obligation. Because PBO exceeds plan assets, the employer reports a net pension liability of ${dollars(correct)}. The distractors reverse asset/liability presentation, confuse funded status with expense, or omit required recognition.`,
  });
}

function qCpaDerivativeHedge(seed: number) {
  const effectiveGain = 82000 + seed * 260;
  const ineffectiveLoss = 9000 + seed * 45;

  return makeQuestion({
    id: `cpa-derivative-cash-flow-hedge-${seed}`,
    areaId: "area-3",
    topicId: "derivatives-and-hedging",
    stem: `A derivative is properly documented as a cash flow hedge. During the year, the effective portion of the derivative gain is ${dollars(effectiveGain)}, and the ineffective portion is a ${dollars(ineffectiveLoss)} loss. What amount should be initially reported in other comprehensive income?`,
    correct: dollars(effectiveGain),
    distractors: [
      dollars(effectiveGain - ineffectiveLoss),
      dollars(ineffectiveLoss),
      dollars(0),
    ],
    rationale: `For a qualifying cash flow hedge, the effective portion is initially reported in OCI and later reclassified when the hedged transaction affects earnings. Ineffectiveness is reported in earnings. OCI is ${dollars(effectiveGain)}. The distractors net ineffectiveness against OCI, report only ineffectiveness, or ignore hedge accounting.`,
  });
}

function qCpaConceptualFramework(seed: number) {
  const scenarios = [
    {
      fact: "Management selected an accounting method that faithfully depicts the economic substance of a complex lease arrangement, even though the legal form is less clear.",
      answer: "Faithful representation",
      trap: "Comparability",
    },
    {
      fact: "Two retailers use the same inventory cost-flow assumption, allowing users to identify similarities and differences in margins.",
      answer: "Comparability",
      trap: "Confirmatory value",
    },
    {
      fact: "Interim results help users revise expectations about full-year cash flows.",
      answer: "Predictive value",
      trap: "Verifiability",
    },
    {
      fact: "Independent observers could reach consensus that an amount was measured using the disclosed valuation method.",
      answer: "Verifiability",
      trap: "Timeliness",
    },
  ];
  const scenario = scenarios[seed % scenarios.length];

  return makeQuestion({
    id: `cpa-conceptual-framework-qualitative-characteristic-${seed}`,
    areaId: "area-1",
    topicId: "conceptual-framework-gaap-hierarchy",
    stem: `Which qualitative characteristic is most directly illustrated by this fact pattern? ${scenario.fact}`,
    correct: scenario.answer,
    distractors: [scenario.trap, "Materiality", "Cost constraint"],
    rationale: `The conceptual framework asks candidates to connect user-usefulness concepts to facts, not just memorize labels. The stated fact pattern most directly illustrates ${scenario.answer}. The distractors are either different enhancing characteristics, a relevance filter, or a pervasive reporting constraint.`,
  });
}

function qCpaDisclosures(seed: number) {
  const relatedPartySale = 280000 + seed * 850;
  const normalMargin = 0.22;
  const relatedMargin = 0.35;

  return makeQuestion({
    id: `cpa-disclosures-related-party-${seed}`,
    areaId: "area-1",
    topicId: "notes-and-disclosures",
    stem: `A company sells inventory to an entity controlled by its majority shareholder. Sales to that entity total ${dollars(relatedPartySale)}. The gross margin on those sales is ${percentText(relatedMargin * 100)}, compared with a normal margin of ${percentText(normalMargin * 100)}. What disclosure is most appropriate?`,
    correct: "Disclose the nature of the relationship, description of the transactions, dollar amounts, and any amounts due from or to the related party",
    distractors: [
      "No disclosure is needed if the sales were recorded at invoiced amounts",
      "Disclose only that management believes the price was arm's length",
      "Recognize the excess margin directly in equity",
    ],
    rationale: `Related-party disclosures focus on the relationship, transaction description, dollar effects, and balances. Management cannot avoid disclosure merely by recording invoices, and arm's-length assertions require support. The transaction is not corrected through equity solely because the margin differs.`,
  });
}

function qCpaEmployeeBenefitPlan(seed: number) {
  const investmentsBeginning = 920000 + seed * 2500;
  const employerContributions = 138000 + seed * 420;
  const participantContributions = 94000 + seed * 310;
  const benefitsPaid = 126000 + seed * 390;
  const unrealizedGain = 48000 + seed * 150;
  const correct =
    investmentsBeginning +
    employerContributions +
    participantContributions -
    benefitsPaid +
    unrealizedGain;

  return makeQuestion({
    id: `cpa-ebp-net-assets-rollforward-${seed}`,
    areaId: "area-1",
    topicId: "employee-benefit-plan-financial-statements",
    stem: `A defined contribution plan reports beginning net assets available for benefits of ${dollars(investmentsBeginning)}. Employer contributions are ${dollars(employerContributions)}, participant contributions are ${dollars(participantContributions)}, benefits paid are ${dollars(benefitsPaid)}, and investment fair value appreciation is ${dollars(unrealizedGain)}. What ending net assets available for benefits should be reported?`,
    correct: dollars(correct),
    distractors: [
      dollars(investmentsBeginning + employerContributions + participantContributions - benefitsPaid),
      dollars(investmentsBeginning + employerContributions - benefitsPaid + unrealizedGain),
      dollars(investmentsBeginning + benefitsPaid + unrealizedGain),
    ],
    rationale: `Plan net assets increase for contributions and investment appreciation and decrease for benefits paid. The correct rollforward is ${dollars(correct)}. The distractors omit investment appreciation, omit participant contributions, or add benefits paid instead of subtracting them.`,
  });
}

function qCpaPrepaids(seed: number) {
  const annualPremium = 96000 + seed * 240;
  const monthsCovered = 12;
  const monthsExpired = 5 + (seed % 3);
  const correct = annualPremium * ((monthsCovered - monthsExpired) / monthsCovered);

  return makeQuestion({
    id: `cpa-prepaid-insurance-classification-${seed}`,
    areaId: "area-2",
    topicId: "prepaid-expenses-and-other-assets",
    stem: `On August 1, a company pays ${dollars(annualPremium)} for a 12-month insurance policy and initially records the payment as a prepaid asset. At December 31, ${monthsExpired} months of coverage have expired. What prepaid insurance asset should be reported?`,
    correct: dollars(correct),
    distractors: [
      dollars(annualPremium * (monthsExpired / monthsCovered)),
      dollars(annualPremium),
      dollars(0),
    ],
    rationale: `A prepaid asset remains for the unexpired coverage period. The asset is ${monthsCovered - monthsExpired} / ${monthsCovered} of the premium, or ${dollars(correct)}. The distractors report expired expense, leave the entire prepayment as an asset, or expense the entire policy.`,
  });
}

const factories: CpaQuestionFactory[] = [
  qCpaConceptualFramework,
  qCpaCashFlow,
  qCpaDisclosures,
  qCpaEmployeeBenefitPlan,
  qCpaDilutedEps,
  qCpaNfpContribution,
  qCpaSpecialPurposeFramework,
  qCpaRatioAnalysis,
  qCpaGovernmentalRevenue,
  qCpaBankReconciliation,
  qCpaReceivablesCecl,
  qCpaInventoryCutoff,
  qCpaPrepaids,
  qCpaPpeHeldForSale,
  qCpaIntangibleImpairment,
  qCpaFairValueInvestment,
  qCpaAmortizedCostInvestment,
  qCpaEquityMethod,
  qCpaPayablesAccrual,
  qCpaAro,
  qCpaDebtExtinguishment,
  qCpaEquityDividend,
  qCpaIncomeTaxes,
  qCpaErrorCorrection,
  qCpaContingency,
  qCpaRevenueVariableConsideration,
  qCpaRevenuePrincipalAgent,
  qCpaFairValueHierarchy,
  qCpaLeaseMeasurement,
  qCpaBusinessCombinationGoodwill,
  qCpaConsolidationNci,
  qCpaForeignCurrency,
  qCpaNonmonetaryExchange,
  qCpaSoftwareCosts,
  qCpaSubsequentEvents,
  qCpaPensionFundedStatus,
  qCpaDerivativeHedge,
];

export const cpaLevelFarQuestions: Question[] = factories.flatMap((factory) =>
  Array.from({ length: 64 }, (_, index) => factory(index + 1)),
);
