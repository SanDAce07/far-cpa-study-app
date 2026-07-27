import type { AreaId, FormulaDrill } from "@/types";

type DrillFactory = (seed: number) => FormulaDrill;

function dollars(amount: number) {
  return `$${Math.round(amount).toLocaleString("en-US")}`;
}

function makeDrill(
  id: string,
  topicId: string,
  areaId: AreaId,
  title: string,
  prompt: string,
  formula: string,
  correctAnswer: string,
  explanation: string,
  tolerance = 0,
): FormulaDrill {
  return {
    id,
    topicId,
    areaId,
    title,
    prompt,
    formula,
    correctAnswer,
    tolerance,
    explanation,
  };
}

const factories: DrillFactory[] = [
  (seed) => {
    const cash = 420000 + seed * 2500;
    const begAr = 28000 + seed * 250;
    const endAr = 36000 + seed * 300;
    const correct = cash - begAr + endAr;
    return makeDrill(
      `gen-drill-special-purpose-revenue-${seed}`,
      "special-purpose-frameworks",
      "area-1",
      "Cash-to-accrual revenue",
      `Cash receipts are ${dollars(cash)}, beginning AR is ${dollars(begAr)}, and ending AR is ${dollars(endAr)}. What is accrual revenue before unearned revenue adjustments?`,
      "Accrual revenue = cash receipts - beginning AR + ending AR",
      Math.round(correct).toString(),
      `${dollars(cash)} - ${dollars(begAr)} + ${dollars(endAr)} = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const ca = 520000 + seed * 3000;
    const inventory = 150000 + seed * 1000;
    const cl = 280000 + seed * 1800;
    const correct = (ca - inventory) / cl;
    return makeDrill(
      `gen-drill-quick-ratio-${seed}`,
      "financial-statement-ratios-performance-metrics",
      "area-1",
      "Quick ratio",
      `Current assets are ${dollars(ca)}, inventory is ${dollars(inventory)}, and current liabilities are ${dollars(cl)}. What is the quick ratio?`,
      "Quick ratio = (current assets - inventory) / current liabilities",
      correct.toFixed(2),
      `(${dollars(ca)} - ${dollars(inventory)}) / ${dollars(cl)} = ${correct.toFixed(2)}.`,
      0.01,
    );
  },
  (seed) => {
    const fv = 190000 + seed * 2200;
    const cost = fv - (11000 + seed * 150);
    const correct = fv - cost;
    return makeDrill(
      `gen-drill-invest-fv-${seed}`,
      "investments-fair-value",
      "area-2",
      "Fair value adjustment",
      `A fair-value investment cost ${dollars(cost)} and has year-end fair value of ${dollars(fv)}. What unrealized gain is recognized?`,
      "Unrealized gain = fair value - carrying amount before adjustment",
      Math.round(correct).toString(),
      `${dollars(fv)} - ${dollars(cost)} = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const carry = 95000 + seed * 900;
    const effective = carry * 0.06;
    const cash = 4000 + seed * 30;
    const correct = carry + effective - cash;
    return makeDrill(
      `gen-drill-amortized-cost-${seed}`,
      "investments-amortized-cost",
      "area-2",
      "Amortized-cost carrying amount",
      `Beginning carrying amount is ${dollars(carry)}, effective interest is 6%, and cash interest is ${dollars(cash)}. What is ending carrying amount for a discount debt investment?`,
      "Ending carrying amount = beginning carrying amount + effective interest - cash interest",
      Math.round(correct).toString(),
      `${dollars(carry)} + ${dollars(effective)} - ${dollars(cash)} = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const cost = 250000 + seed * 2500;
    const income = 80000 + seed * 1000;
    const dividends = 16000 + seed * 200;
    const correct = cost + income * 0.3 - dividends * 0.3;
    return makeDrill(
      `gen-drill-equity-method-${seed}`,
      "equity-method-investments",
      "area-2",
      "Equity-method rollforward",
      `Investor owns 30%, cost is ${dollars(cost)}, investee income is ${dollars(income)}, and dividends are ${dollars(dividends)}. What is ending investment before basis amortization?`,
      "Ending investment = cost + share of income - share of dividends",
      Math.round(correct).toString(),
      `${dollars(cost)} + 30% x ${dollars(income)} - 30% x ${dollars(dividends)} = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const future = 180000 + seed * 2000;
    const factor = 0.72;
    const correct = future * factor;
    return makeDrill(
      `gen-drill-aro-initial-${seed}`,
      "asset-retirement-exit-obligations",
      "area-2",
      "Initial ARO",
      `Expected retirement cash flow is ${dollars(future)} and the present value factor is 0.72. What initial ARO is recognized?`,
      "Initial ARO = expected future cash flow x present value factor",
      Math.round(correct).toString(),
      `${dollars(future)} x 0.72 = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const required = 26000 + seed * 400;
    const credit = 7000 + seed * 100;
    const correct = required - credit;
    return makeDrill(
      `gen-drill-allowance-${seed}`,
      "trade-receivables",
      "area-2",
      "Allowance adjustment",
      `Required ending allowance is ${dollars(required)} and the preadjustment allowance has a ${dollars(credit)} credit balance. What bad debt expense is recorded?`,
      "Bad debt expense = required ending allowance - existing credit balance",
      Math.round(correct).toString(),
      `${dollars(required)} - ${dollars(credit)} = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const counted = 240000 + seed * 1800;
    const inTransit = 18000 + seed * 200;
    const consigned = 9000 + seed * 100;
    const correct = counted + inTransit - consigned;
    return makeDrill(
      `gen-drill-inventory-cutoff-${seed}`,
      "inventory",
      "area-2",
      "Inventory cutoff",
      `Counted inventory is ${dollars(counted)}, FOB shipping point purchases in transit are ${dollars(inTransit)}, and goods held on consignment from others are ${dollars(consigned)}. What adjusted inventory is reported?`,
      "Adjusted inventory = counted inventory + owned goods in transit - goods owned by others",
      Math.round(correct).toString(),
      `${dollars(counted)} + ${dollars(inTransit)} - ${dollars(consigned)} = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const pretax = 420000 + seed * 3000;
    const permanent = 12000 + seed * 100;
    const temporary = 24000 + seed * 200;
    const correct = (pretax + permanent - temporary) * 0.21;
    return makeDrill(
      `gen-drill-current-tax-${seed}`,
      "deferred-taxes-income-taxes",
      "area-3",
      "Current tax provision",
      `Pretax income is ${dollars(pretax)}, nondeductible expenses are ${dollars(permanent)}, and a taxable temporary difference increased book income by ${dollars(temporary)} before tax. At 21%, what is current tax expense?`,
      "Current tax = taxable income x enacted tax rate",
      Math.round(correct).toString(),
      `Taxable income is ${dollars(pretax + permanent - temporary)}; current tax is 21% = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const price = 140000 + seed * 1500;
    const sspA = 90000 + seed * 700;
    const sspB = 60000 + seed * 500;
    const correct = price * (sspB / (sspA + sspB));
    return makeDrill(
      `gen-drill-revenue-allocation-${seed}`,
      "revenue-recognition",
      "area-3",
      "Transaction price allocation",
      `Contract price is ${dollars(price)}. SSP is ${dollars(sspA)} for Product A and ${dollars(sspB)} for Service B. How much is allocated to Service B?`,
      "Allocated price = transaction price x relative SSP",
      Math.round(correct).toString(),
      `${dollars(price)} x ${dollars(sspB)} / (${dollars(sspA)} + ${dollars(sspB)}) = ${dollars(correct)}.`,
    );
  },
  (seed) => {
    const payment = 56000 + seed * 400;
    const factor = 4.33;
    const incentive = 8000 + seed * 50;
    const correct = payment * factor - incentive;
    return makeDrill(
      `gen-drill-lease-liability-${seed}`,
      "lessee-accounting",
      "area-3",
      "Initial lease measurement",
      `Lease payments are ${dollars(payment)} annually and the present value factor is 4.33. The lessee receives a ${dollars(incentive)} incentive. What initial ROU asset is recorded before initial direct costs?`,
      "ROU asset = lease liability - lease incentives",
      Math.round(correct).toString(),
      `${dollars(payment)} x 4.33 - ${dollars(incentive)} = ${dollars(correct)}.`,
    );
  },
  (seed) =>
    makeDrill(
      `gen-drill-fair-value-level-${seed}`,
      "fair-value-measurements",
      "area-3",
      "Fair value hierarchy",
      "What fair value hierarchy level applies to a quoted price for an identical asset in an active market?",
      "Identical active-market quoted price = Level 1",
      "Level 1",
      "Level 1 inputs are the highest-priority observable inputs.",
    ),
];

export const generatedFormulaDrills: FormulaDrill[] = factories.flatMap((factory) =>
  Array.from({ length: 10 }, (_, index) => factory(index + 1)),
);

