import { getFarBlueprintGroupForTopic } from "@/data/farExamSpec";
import type { AreaId, Difficulty, FarSkillLevel, Question } from "@/types";

interface QuestionTemplateArgs {
  id: string;
  areaId: AreaId;
  topicId: string;
  difficulty: Difficulty;
  stem: string;
  correct: string;
  distractors: [string, string, string];
  rationale: string;
}

type QuestionFactory = (seed: number) => Question;

function skillFromDifficulty(difficulty: Difficulty): FarSkillLevel {
  if (difficulty === "easy") {
    return "Remembering and Understanding";
  }

  return difficulty === "medium" ? "Application" : "Analysis";
}

function difficultyFor(seed: number): Difficulty {
  if (seed % 20 === 0) {
    return "easy";
  }

  return seed % 2 === 0 ? "medium" : "hard";
}

function dollars(amount: number) {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

function perShare(amount: number) {
  return `$${amount.toFixed(2)}`;
}

function ratio(value: number) {
  return value.toFixed(2);
}

function choicesFor(correct: string, distractors: [string, string, string], seed: number) {
  const uniqueDistractors = distractors.filter((choice) => choice !== correct);
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`${correct} (${uniqueDistractors.length + 1})`);
  }

  const correctPosition = seed % 4;
  const choices = uniqueDistractors.slice(0, 3);
  choices.splice(correctPosition, 0, correct);

  return {
    choices: [choices[0], choices[1], choices[2], choices[3]] as [
      string,
      string,
      string,
      string,
    ],
    correctIndex: correctPosition as 0 | 1 | 2 | 3,
  };
}

function makeQuestion(args: QuestionTemplateArgs): Question {
  const { choices, correctIndex } = choicesFor(
    args.correct,
    args.distractors,
    Number(args.id.split("-").at(-1) ?? 0),
  );

  return {
    id: args.id,
    areaId: args.areaId,
    topicId: args.topicId,
    stem: args.stem,
    choices,
    correctIndex,
    rationale: args.rationale,
    difficulty: args.difficulty,
    skillLevel: skillFromDifficulty(args.difficulty),
    blueprintGroupId: getFarBlueprintGroupForTopic(args.topicId)?.id ?? "unmapped",
    source: "calculation-lab",
    qualityTier: "calculation-lab",
  };
}

function qStatementPrep(seed: number) {
  const currentAssets = 420000 + seed * 1800;
  const currentLiabilities = 255000 + seed * 1400;
  const currentDebt = 18000 + seed * 250;
  const correct = currentAssets - currentLiabilities - currentDebt;
  return makeQuestion({
    id: `gen-statement-prep-${seed}`,
    areaId: "area-1",
    topicId: "financial-statement-preparation",
    difficulty: difficultyFor(seed),
    stem: `A company reports current assets of ${dollars(currentAssets)}, current liabilities of ${dollars(currentLiabilities)}, and accidentally classified the current portion of long-term debt of ${dollars(currentDebt)} as noncurrent. What is corrected working capital?`,
    correct: dollars(correct),
    distractors: [
      dollars(currentAssets - currentLiabilities),
      dollars(correct + currentDebt * 2),
      dollars(currentAssets - currentLiabilities + currentDebt),
    ],
    rationale: `Working capital is current assets less all current liabilities. The current portion of debt must be included: ${dollars(currentAssets)} - (${dollars(currentLiabilities)} + ${dollars(currentDebt)}) = ${dollars(correct)}.`,
  });
}

function qCashFlow(seed: number) {
  const netIncome = 180000 + seed * 3200;
  const depreciation = 24000 + seed * 400;
  const gain = 9000 + seed * 150;
  const arIncrease = 15000 + seed * 300;
  const inventoryDecrease = 8000 + seed * 200;
  const apIncrease = 11000 + seed * 250;
  const correct = netIncome + depreciation - gain - arIncrease + inventoryDecrease + apIncrease;
  return makeQuestion({
    id: `gen-cash-flow-${seed}`,
    areaId: "area-1",
    topicId: "statement-of-cash-flows",
    difficulty: "hard",
    stem: `Using the indirect method, net income is ${dollars(netIncome)}, depreciation is ${dollars(depreciation)}, gain on equipment sale is ${dollars(gain)}, accounts receivable increased ${dollars(arIncrease)}, inventory decreased ${dollars(inventoryDecrease)}, and accounts payable increased ${dollars(apIncrease)}. What is net cash provided by operating activities?`,
    correct: dollars(correct),
    distractors: [
      dollars(netIncome + depreciation + gain - arIncrease + inventoryDecrease + apIncrease),
      dollars(netIncome + depreciation - gain + arIncrease - inventoryDecrease - apIncrease),
      dollars(correct - depreciation),
    ],
    rationale: `Indirect CFO starts with net income, adds noncash depreciation, subtracts gains and operating asset increases, and adds operating liability increases: ${dollars(correct)}.`,
  });
}

function qNfp(seed: number) {
  const unrestricted = 70000 + seed * 1000;
  const restricted = 120000 + seed * 1300;
  const spent = 48000 + seed * 900;
  return makeQuestion({
    id: `gen-nfp-release-${seed}`,
    areaId: "area-1",
    topicId: "not-for-profit-financial-statements",
    difficulty: difficultyFor(seed),
    stem: `An NFP receives ${dollars(unrestricted)} for general operations and ${dollars(restricted)} restricted by the donor for a literacy program. During the year, it spends ${dollars(spent)} on qualifying literacy costs. How much should be released from donor restrictions?`,
    correct: dollars(spent),
    distractors: [dollars(restricted), dollars(unrestricted), dollars(restricted - spent)],
    rationale: `Purpose restrictions are released as qualifying costs are incurred. The release is ${dollars(spent)}, not the full gift or remaining restricted balance.`,
  });
}

function qGovernment(seed: number) {
  const levy = 600000 + seed * 3000;
  const collected = 420000 + seed * 2400;
  const available = 90000 + seed * 700;
  const unavailable = levy - collected - available;
  const correct = collected + available;
  return makeQuestion({
    id: `gen-government-${seed}`,
    areaId: "area-1",
    topicId: "governmental-accounting-foundations",
    difficulty: difficultyFor(seed),
    stem: `A general fund levies ${dollars(levy)} of property taxes, collects ${dollars(collected)} by year-end, expects ${dollars(available)} within the availability period, and expects the remaining ${dollars(unavailable)} after the availability period. How much revenue is recognized under modified accrual accounting?`,
    correct: dollars(correct),
    distractors: [dollars(levy), dollars(collected), dollars(available)],
    rationale: `Modified accrual revenue must be measurable and available. Recognize cash collected plus amounts expected within the availability period: ${dollars(correct)}.`,
  });
}

function qEps(seed: number) {
  const netIncome = 720000 + seed * 6000;
  const preferredDividends = 30000 + seed * 200;
  const shares = 150000 + seed * 1000;
  const correct = (netIncome - preferredDividends) / shares;
  return makeQuestion({
    id: `gen-eps-${seed}`,
    areaId: "area-1",
    topicId: "public-company-reporting",
    difficulty: difficultyFor(seed),
    stem: `A public company has net income of ${dollars(netIncome)}, preferred dividends of ${dollars(preferredDividends)}, and ${shares.toLocaleString("en-US")} weighted-average common shares. What is basic EPS?`,
    correct: perShare(correct),
    distractors: [
      perShare(netIncome / shares),
      perShare((netIncome - preferredDividends) / (shares + 10000)),
      perShare((netIncome + preferredDividends) / shares),
    ],
    rationale: `Basic EPS equals income available to common shareholders divided by weighted-average common shares: (${dollars(netIncome)} - ${dollars(preferredDividends)}) / ${shares.toLocaleString("en-US")} = ${perShare(correct)}.`,
  });
}

function qSpecialPurpose(seed: number) {
  const cashReceipts = 480000 + seed * 2100;
  const beginningAr = 36000 + seed * 300;
  const endingAr = 52000 + seed * 350;
  const beginningUnearned = 18000 + seed * 200;
  const endingUnearned = 26000 + seed * 240;
  const correct = cashReceipts - beginningAr + endingAr + beginningUnearned - endingUnearned;
  return makeQuestion({
    id: `gen-special-purpose-${seed}`,
    areaId: "area-1",
    topicId: "special-purpose-frameworks",
    difficulty: "hard",
    stem: `A cash-basis service business reports customer cash receipts of ${dollars(cashReceipts)}. Beginning AR was ${dollars(beginningAr)}, ending AR is ${dollars(endingAr)}, beginning unearned revenue was ${dollars(beginningUnearned)}, and ending unearned revenue is ${dollars(endingUnearned)}. What revenue would be reported on an accrual basis?`,
    correct: dollars(correct),
    distractors: [
      dollars(cashReceipts),
      dollars(cashReceipts + endingAr - beginningAr),
      dollars(cashReceipts - endingAr + beginningAr),
    ],
    rationale: `Accrual revenue adjusts cash receipts for receivables and unearned revenue: cash receipts - beginning AR + ending AR + beginning unearned - ending unearned = ${dollars(correct)}.`,
  });
}

function qRatios(seed: number) {
  const currentAssets = 540000 + seed * 2600;
  const inventory = 160000 + seed * 900;
  const currentLiabilities = 300000 + seed * 1700;
  const correct = (currentAssets - inventory) / currentLiabilities;
  return makeQuestion({
    id: `gen-ratio-${seed}`,
    areaId: "area-1",
    topicId: "financial-statement-ratios-performance-metrics",
    difficulty: difficultyFor(seed),
    stem: `Current assets are ${dollars(currentAssets)}, inventory is ${dollars(inventory)}, and current liabilities are ${dollars(currentLiabilities)}. What is the quick ratio?`,
    correct: ratio(correct),
    distractors: [
      ratio(currentAssets / currentLiabilities),
      ratio(inventory / currentLiabilities),
      ratio(currentLiabilities / (currentAssets - inventory)),
    ],
    rationale: `Quick ratio excludes inventory: (${dollars(currentAssets)} - ${dollars(inventory)}) / ${dollars(currentLiabilities)} = ${ratio(correct)}.`,
  });
}

function qCash(seed: number) {
  const bank = 93000 + seed * 1100;
  const deposits = 12000 + seed * 120;
  const checks = 8000 + seed * 90;
  const bankError = 1000 + seed * 20;
  const correct = bank + deposits - checks - bankError;
  return makeQuestion({
    id: `gen-cash-bankrec-${seed}`,
    areaId: "area-2",
    topicId: "cash-and-cash-equivalents",
    difficulty: difficultyFor(seed),
    stem: `Bank statement balance is ${dollars(bank)}. Deposits in transit are ${dollars(deposits)}, outstanding checks are ${dollars(checks)}, and the bank erroneously credited the account by ${dollars(bankError)}. What is the adjusted bank balance?`,
    correct: dollars(correct),
    distractors: [dollars(bank + deposits - checks), dollars(bank - deposits + checks), dollars(bank + deposits + checks - bankError)],
    rationale: `Adjusted bank balance equals bank balance plus deposits in transit, less outstanding checks, less bank errors: ${dollars(correct)}.`,
  });
}

function qReceivables(seed: number) {
  const requiredAllowance = 24000 + seed * 500;
  const existingCredit = 5000 + seed * 80;
  const correct = requiredAllowance - existingCredit;
  return makeQuestion({
    id: `gen-receivables-${seed}`,
    areaId: "area-2",
    topicId: "trade-receivables",
    difficulty: difficultyFor(seed),
    stem: `An aging analysis requires an ending allowance for credit losses of ${dollars(requiredAllowance)}. Before adjustment, the allowance has a ${dollars(existingCredit)} credit balance. What bad debt expense is recorded?`,
    correct: dollars(correct),
    distractors: [dollars(requiredAllowance), dollars(requiredAllowance + existingCredit), dollars(existingCredit)],
    rationale: `Under an aging approach, bad debt expense adjusts the allowance to the required ending balance: ${dollars(requiredAllowance)} - ${dollars(existingCredit)} = ${dollars(correct)}.`,
  });
}

function qInventory(seed: number) {
  const counted = 310000 + seed * 1800;
  const fobShipping = 24000 + seed * 300;
  const consignedIn = 17000 + seed * 150;
  const fobDestinationSale = 21000 + seed * 250;
  const correct = counted + fobShipping - consignedIn + fobDestinationSale;
  return makeQuestion({
    id: `gen-inventory-${seed}`,
    areaId: "area-2",
    topicId: "inventory",
    difficulty: "hard",
    stem: `Physical inventory counted ${dollars(counted)}. Goods purchased FOB shipping point and in transit were ${dollars(fobShipping)}. Goods held on consignment from another company were included at ${dollars(consignedIn)}. Goods sold FOB destination and still in transit to the customer were excluded at ${dollars(fobDestinationSale)}. What is adjusted ending inventory?`,
    correct: dollars(correct),
    distractors: [
      dollars(counted + fobShipping),
      dollars(counted - consignedIn),
      dollars(counted + fobShipping + consignedIn + fobDestinationSale),
    ],
    rationale: `Include owned goods and exclude goods owned by others: ${dollars(counted)} + ${dollars(fobShipping)} - ${dollars(consignedIn)} + ${dollars(fobDestinationSale)} = ${dollars(correct)}.`,
  });
}

function qPpe(seed: number) {
  const cost = 260000 + seed * 3000;
  const residual = 20000 + seed * 200;
  const life = 5 + (seed % 4);
  const years = 2;
  const fairValue = cost - 90000 - seed * 600;
  const carrying = cost - ((cost - residual) / life) * years;
  const correct = Math.max(0, carrying - fairValue);
  return makeQuestion({
    id: `gen-ppe-impairment-${seed}`,
    areaId: "area-2",
    topicId: "property-plant-equipment",
    difficulty: "hard",
    stem: `Equipment cost ${dollars(cost)}, has residual value of ${dollars(residual)}, and a ${life}-year life. After two years of straight-line depreciation, undiscounted cash flows are below carrying amount and fair value is ${dollars(fairValue)}. What impairment loss is measured?`,
    correct: dollars(correct),
    distractors: [dollars(cost - fairValue), dollars(fairValue), dollars(carrying)],
    rationale: `Once impairment recognition is triggered, loss equals carrying amount less fair value. Carrying amount is ${dollars(carrying)}, so loss is ${dollars(correct)}.`,
  });
}

function qIntangible(seed: number) {
  const preliminary = 30000 + seed * 300;
  const development = 110000 + seed * 1200;
  const training = 14000 + seed * 200;
  return makeQuestion({
    id: `gen-intangible-software-${seed}`,
    areaId: "area-2",
    topicId: "finite-lived-intangible-assets",
    difficulty: difficultyFor(seed),
    stem: `Internal-use software costs include ${dollars(preliminary)} in preliminary project costs, ${dollars(development)} in application development costs after authorization, and ${dollars(training)} in training. How much is capitalized?`,
    correct: dollars(development),
    distractors: [dollars(preliminary + development), dollars(development + training), dollars(preliminary + development + training)],
    rationale: `For internal-use software, qualifying application development costs are capitalized; preliminary and training costs are expensed.`,
  });
}

function qInvestmentFairValue(seed: number) {
  const cost = 180000 + seed * 2200;
  const fairValue = cost + 15000 + seed * 250;
  const dividends = 5000 + seed * 80;
  const correct = fairValue - cost;
  return makeQuestion({
    id: `gen-invest-fv-${seed}`,
    areaId: "area-2",
    topicId: "investments-fair-value",
    difficulty: difficultyFor(seed),
    stem: `A company classifies an equity investment as a fair-value investment. Cost was ${dollars(cost)}, year-end fair value is ${dollars(fairValue)}, and dividends received were ${dollars(dividends)}. What unrealized holding gain is recognized for the year?`,
    correct: dollars(correct),
    distractors: [dollars(correct + dividends), dollars(dividends), dollars(fairValue)],
    rationale: `The unrealized holding gain is the increase from cost to fair value: ${dollars(fairValue)} - ${dollars(cost)} = ${dollars(correct)}. Dividends are investment income, not part of the fair value adjustment.`,
  });
}

function qInvestmentAmortized(seed: number) {
  const face = 200000 + seed * 2000;
  const price = face - (12000 + seed * 100);
  const couponRate = 0.04;
  const yieldRate = 0.06;
  const cashInterest = face * couponRate;
  const interestIncome = price * yieldRate;
  const correct = price + interestIncome - cashInterest;
  return makeQuestion({
    id: `gen-invest-amortized-${seed}`,
    areaId: "area-2",
    topicId: "investments-amortized-cost",
    difficulty: "hard",
    stem: `A held-to-maturity debt security has face value ${dollars(face)}, was purchased for ${dollars(price)}, pays 4% annual cash interest, and has a 6% effective yield. What is the carrying amount after the first interest recognition?`,
    correct: dollars(correct),
    distractors: [dollars(price), dollars(price - (interestIncome - cashInterest)), dollars(face)],
    rationale: `For a discount investment, carrying amount increases by discount amortization. Interest income is ${dollars(interestIncome)}, cash interest is ${dollars(cashInterest)}, so ending carrying amount is ${dollars(correct)}.`,
  });
}

function qEquityMethod(seed: number) {
  const cost = 300000 + seed * 2500;
  const ownership = 0.25;
  const investeeIncome = 90000 + seed * 1000;
  const dividends = 24000 + seed * 300;
  const basisAmort = 5000 + seed * 50;
  const correct = cost + investeeIncome * ownership - dividends * ownership - basisAmort;
  return makeQuestion({
    id: `gen-equity-method-${seed}`,
    areaId: "area-2",
    topicId: "equity-method-investments",
    difficulty: "hard",
    stem: `An investor buys 25% of an investee for ${dollars(cost)} and can exercise significant influence. The investee reports income of ${dollars(investeeIncome)} and pays dividends of ${dollars(dividends)}. Annual basis-difference amortization is ${dollars(basisAmort)}. What is ending investment carrying amount?`,
    correct: dollars(correct),
    distractors: [dollars(cost + investeeIncome * ownership), dollars(cost - dividends * ownership), dollars(cost + investeeIncome * ownership - dividends * ownership)],
    rationale: `Equity method carrying amount equals cost plus share of income, less share of dividends, less basis-difference amortization: ${dollars(correct)}.`,
  });
}

function qPayables(seed: number) {
  const payroll = 82000 + seed * 900;
  const employerTaxes = 6200 + seed * 80;
  const earnedVacation = 18000 + seed * 220;
  const correct = payroll + employerTaxes + earnedVacation;
  return makeQuestion({
    id: `gen-payables-${seed}`,
    areaId: "area-2",
    topicId: "payables-and-accrued-liabilities",
    difficulty: difficultyFor(seed),
    stem: `At year-end, earned unpaid wages are ${dollars(payroll)}, employer payroll taxes on those wages are ${dollars(employerTaxes)}, and vested vacation earned but unused is ${dollars(earnedVacation)}. What total accrued compensation-related liability should be recognized?`,
    correct: dollars(correct),
    distractors: [dollars(payroll), dollars(payroll + employerTaxes), dollars(payroll + earnedVacation)],
    rationale: `Accrue the earned wage obligation, related employer taxes, and vested/accumulated compensated absences: ${dollars(correct)}.`,
  });
}

function qAro(seed: number) {
  const futureCost = 160000 + seed * 1800;
  const factor = 0.68 + (seed % 5) * 0.02;
  const rate = 0.06;
  const initialAro = futureCost * factor;
  const correct = initialAro * rate;
  return makeQuestion({
    id: `gen-aro-${seed}`,
    areaId: "area-2",
    topicId: "asset-retirement-exit-obligations",
    difficulty: "hard",
    stem: `A company is legally required to restore a leased site at the end of the asset's life. Expected retirement cost is ${dollars(futureCost)}, the present value factor is ${factor.toFixed(2)}, and the credit-adjusted risk-free rate is 6%. What accretion expense is recognized in the first year after initial recognition?`,
    correct: dollars(correct),
    distractors: [dollars(initialAro), dollars(futureCost * rate), dollars(futureCost - initialAro)],
    rationale: `Initial ARO is present value of the future obligation: ${dollars(initialAro)}. First-year accretion is initial ARO x 6% = ${dollars(correct)}.`,
  });
}

function qDebt(seed: number) {
  const carrying = 480000 + seed * 4000;
  const cashInterest = 24000 + seed * 200;
  const effectiveInterest = 30000 + seed * 230;
  const correct = carrying + effectiveInterest - cashInterest;
  return makeQuestion({
    id: `gen-debt-${seed}`,
    areaId: "area-2",
    topicId: "long-term-debt",
    difficulty: "hard",
    stem: `A bond payable is carried at ${dollars(carrying)} at the start of the year. Cash interest paid is ${dollars(cashInterest)}, and effective interest expense is ${dollars(effectiveInterest)}. What is the carrying amount after interest recognition?`,
    correct: dollars(correct),
    distractors: [dollars(carrying), dollars(carrying - effectiveInterest + cashInterest), dollars(carrying + cashInterest)],
    rationale: `When effective interest exceeds cash paid, discount amortization increases the carrying amount: ${dollars(carrying)} + ${dollars(effectiveInterest)} - ${dollars(cashInterest)} = ${dollars(correct)}.`,
  });
}

function qEquity(seed: number) {
  const sharesOutstanding = 100000 + seed * 1000;
  const dividendShares = sharesOutstanding * 0.1;
  const par = 5;
  const market = 18 + (seed % 6);
  const correct = dividendShares * market;
  return makeQuestion({
    id: `gen-equity-${seed}`,
    areaId: "area-2",
    topicId: "equity-accounts",
    difficulty: difficultyFor(seed),
    stem: `A corporation declares a 10% small stock dividend when ${sharesOutstanding.toLocaleString("en-US")} shares are outstanding, par value is ${dollars(par)}, and market price is ${dollars(market)} per share. What amount is debited to retained earnings?`,
    correct: dollars(correct),
    distractors: [
      dollars(dividendShares * par),
      dollars(dividendShares * (market - par)),
      dollars(0),
    ],
    rationale: `A small stock dividend is capitalized at fair value. Shares issued are ${dividendShares.toLocaleString("en-US")}, so retained earnings is debited for fair value: ${dollars(correct)}.`,
  });
}

function qErrorCorrection(seed: number) {
  const error = 42000 + seed * 700;
  const taxRate = 0.25;
  const correct = error * (1 - taxRate);
  return makeQuestion({
    id: `gen-error-correction-${seed}`,
    areaId: "area-3",
    topicId: "accounting-changes-error-corrections",
    difficulty: "hard",
    stem: `Prior-year ending inventory was understated by ${dollars(error)}. The error is discovered after prior-year statements were issued, and the tax rate is 25%. What is the net-of-tax increase to opening retained earnings in the correction year?`,
    correct: dollars(correct),
    distractors: [dollars(error), dollars(error * taxRate), dollars(-correct)],
    rationale: `An understated ending inventory understated prior-year income and retained earnings. Correct opening retained earnings for the after-tax effect: ${dollars(error)} x 75% = ${dollars(correct)}.`,
  });
}

function qContingency(seed: number) {
  const low = 80000 + seed * 1000;
  const high = low + 50000;
  return makeQuestion({
    id: `gen-contingency-${seed}`,
    areaId: "area-3",
    topicId: "contingencies-and-commitments",
    difficulty: difficultyFor(seed),
    stem: `Counsel says a year-end lawsuit loss is probable and reasonably estimates a range from ${dollars(low)} to ${dollars(high)}. No amount in the range is more likely than another. What amount should be accrued?`,
    correct: dollars(low),
    distractors: [dollars(high), dollars((low + high) / 2), "$0"],
    rationale: `When a probable loss range has no better estimate, accrue the low end of the range and disclose the exposure to additional loss if material.`,
  });
}

function qRevenue(seed: number) {
  const contractPrice = 150000 + seed * 1800;
  const sspA = 120000 + seed * 900;
  const sspB = 60000 + seed * 500;
  const correct = contractPrice * (sspA / (sspA + sspB));
  return makeQuestion({
    id: `gen-revenue-${seed}`,
    areaId: "area-3",
    topicId: "revenue-recognition",
    difficulty: "hard",
    stem: `A contract price of ${dollars(contractPrice)} covers two performance obligations. Standalone selling prices are ${dollars(sspA)} for Product A and ${dollars(sspB)} for Service B. How much transaction price is allocated to Product A?`,
    correct: dollars(correct),
    distractors: [dollars(sspA), dollars(contractPrice - correct), dollars(contractPrice / 2)],
    rationale: `Allocate based on relative standalone selling price: ${dollars(contractPrice)} x ${dollars(sspA)} / (${dollars(sspA)} + ${dollars(sspB)}) = ${dollars(correct)}.`,
  });
}

function qTax(seed: number) {
  const pretax = 520000 + seed * 3500;
  const permanent = 18000 + seed * 150;
  const futureTaxable = 30000 + seed * 400;
  const rate = 0.21;
  const taxable = pretax + permanent - futureTaxable;
  const currentTax = taxable * rate;
  const deferredTax = futureTaxable * rate;
  const correct = currentTax + deferredTax;
  return makeQuestion({
    id: `gen-income-tax-${seed}`,
    areaId: "area-3",
    topicId: "deferred-taxes-income-taxes",
    difficulty: "hard",
    stem: `Pretax financial income is ${dollars(pretax)}. Nondeductible expenses are ${dollars(permanent)}, and a taxable temporary difference of ${dollars(futureTaxable)} increased book income before it is taxable. The enacted tax rate is 21%. What total income tax expense is recognized?`,
    correct: dollars(correct),
    distractors: [dollars(currentTax), dollars(pretax * rate), dollars((pretax + permanent) * rate)],
    rationale: `Taxable income is pretax income plus permanent additions less the taxable temporary difference. Total tax expense equals current tax plus deferred tax on the temporary difference: ${dollars(correct)}.`,
  });
}

function qFairValue(seed: number) {
  const cases = [
    {
      stem: "quoted price for an identical asset in an active market",
      correct: "Level 1 input",
      distractors: ["Level 2 input", "Level 3 input", "Cost approach by default"] as [
        string,
        string,
        string,
      ],
    },
    {
      stem: "quoted prices for similar assets in active markets",
      correct: "Level 2 input",
      distractors: ["Level 1 input", "Level 3 input", "Entity-specific assumption only"] as [
        string,
        string,
        string,
      ],
    },
    {
      stem: "an internally developed discounted cash flow model using unobservable assumptions",
      correct: "Level 3 input",
      distractors: ["Level 1 input", "Level 2 input", "No fair value measurement allowed"] as [
        string,
        string,
        string,
      ],
    },
  ];
  const item = cases[seed % cases.length];
  return makeQuestion({
    id: `gen-fair-value-${seed}`,
    areaId: "area-3",
    topicId: "fair-value-measurements",
    difficulty: seed % 3 === 0 ? "easy" : "medium",
    stem: `A fair value estimate relies primarily on ${item.stem}. How should the input generally be classified in the fair value hierarchy?`,
    correct: item.correct,
    distractors: item.distractors,
    rationale: `The fair value hierarchy prioritizes observable market inputs. ${item.correct} is the proper classification for this fact pattern.`,
  });
}

function qLease(seed: number) {
  const annualPayment = 60000 + seed * 500;
  const pvFactor = 4.21 + (seed % 4) * 0.1;
  const incentive = 9000 + seed * 80;
  const initialDirect = 6000 + seed * 60;
  const correct = annualPayment * pvFactor - incentive + initialDirect;
  return makeQuestion({
    id: `gen-lease-${seed}`,
    areaId: "area-3",
    topicId: "lessee-accounting",
    difficulty: "hard",
    stem: `A lessee records a lease with annual payments of ${dollars(annualPayment)} and a present value annuity factor of ${pvFactor.toFixed(2)}. The lessor gives a ${dollars(incentive)} incentive, and the lessee incurs ${dollars(initialDirect)} of initial direct costs. What initial ROU asset is recorded?`,
    correct: dollars(correct),
    distractors: [dollars(annualPayment * pvFactor), dollars(annualPayment * pvFactor - incentive), dollars(annualPayment * pvFactor + incentive + initialDirect)],
    rationale: `Initial ROU asset starts with the lease liability, subtracts lease incentives, and adds initial direct costs: ${dollars(correct)}.`,
  });
}

function qSubsequent(seed: number) {
  const cases = [
    {
      event: "a customer bankruptcy caused by financial difficulty that existed at year-end",
      correct: "Recognize an adjustment",
      rationale: "The bankruptcy provides evidence about conditions existing at the balance sheet date.",
    },
    {
      event: "a fire destroying a warehouse after year-end",
      correct: "Disclose if material",
      rationale: "The casualty arose after year-end, so it is generally nonrecognized.",
    },
    {
      event: "issuance of new debt after year-end",
      correct: "Disclose if material",
      rationale: "The financing transaction arose after year-end and is not a balance sheet-date condition.",
    },
  ];
  const item = cases[seed % cases.length];
  return makeQuestion({
    id: `gen-subsequent-${seed}`,
    areaId: "area-3",
    topicId: "subsequent-events",
    difficulty: difficultyFor(seed),
    stem: `After year-end but before financial statements are issued, management learns of ${item.event}. What is the usual treatment?`,
    correct: item.correct,
    distractors: ["Recognize an adjustment", "Disclose if material", "Ignore in all cases"].filter(
      (choice) => choice !== item.correct,
    ).concat("Report in OCI") as [string, string, string],
    rationale: item.rationale,
  });
}

function qConsolidation(seed: number) {
  const ownership = 0.8;
  const subIncome = 140000 + seed * 1200;
  const upstreamProfit = 16000 + seed * 150;
  const correct = subIncome * (1 - ownership) - upstreamProfit * (1 - ownership);
  return makeQuestion({
    id: `gen-consolidation-${seed}`,
    areaId: "area-1",
    topicId: "consolidated-financial-statements",
    difficulty: "hard",
    stem: `Parent owns 80% of Subsidiary. Subsidiary reports net income of ${dollars(subIncome)}, including unrealized upstream inventory profit of ${dollars(upstreamProfit)} still in ending inventory. What income is attributable to the noncontrolling interest?`,
    correct: dollars(correct),
    distractors: [dollars(subIncome * 0.2), dollars(subIncome * 0.8), dollars((subIncome - upstreamProfit) * 0.8)],
    rationale: `For upstream profit, reduce subsidiary income before assigning NCI share: (${dollars(subIncome)} - ${dollars(upstreamProfit)}) x 20% = ${dollars(correct)}.`,
  });
}

function qForeignCurrency(seed: number) {
  const euros = 70000 + seed * 1000;
  const originalRate = 1.08 + (seed % 3) * 0.01;
  const yearEndRate = originalRate + 0.04;
  const correct = euros * (yearEndRate - originalRate);
  return makeQuestion({
    id: `gen-foreign-currency-${seed}`,
    areaId: "area-1",
    topicId: "foreign-currency",
    difficulty: difficultyFor(seed),
    stem: `A U.S. company has a ${euros.toLocaleString("en-US")} euro receivable recorded when the spot rate was $${originalRate.toFixed(2)}. At year-end, the rate is $${yearEndRate.toFixed(2)}. What transaction gain is recognized?`,
    correct: dollars(correct),
    distractors: [dollars(euros * yearEndRate), dollars(euros * originalRate), dollars(0)],
    rationale: `A foreign-currency receivable creates a transaction gain when the euro strengthens: ${euros.toLocaleString("en-US")} x $${(yearEndRate - originalRate).toFixed(2)} = ${dollars(correct)}.`,
  });
}

const factories: QuestionFactory[] = [
  qStatementPrep,
  qCashFlow,
  qNfp,
  qGovernment,
  qEps,
  qSpecialPurpose,
  qRatios,
  qCash,
  qReceivables,
  qInventory,
  qPpe,
  qIntangible,
  qInvestmentFairValue,
  qInvestmentAmortized,
  qEquityMethod,
  qPayables,
  qAro,
  qDebt,
  qEquity,
  qErrorCorrection,
  qContingency,
  qRevenue,
  qTax,
  qFairValue,
  qLease,
  qSubsequent,
  qConsolidation,
  qForeignCurrency,
];

export const generatedFarQuestions: Question[] = factories.flatMap((factory) =>
  Array.from({ length: 16 }, (_, index) => factory(index + 1)),
);
