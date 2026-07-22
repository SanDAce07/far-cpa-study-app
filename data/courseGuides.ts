import type { CourseGuide, CourseGuideModule } from "@/types";

export const courseGuides: CourseGuide[] = [
  {
    id: "f1",
    title: "F1 - Financial Statements, EPS, and Equity",
    sourceFileName: "FAR F1.docx",
    summary:
      "Use this guide for statement presentation, comprehensive income, discontinued operations, SEC reporting, EPS, and stockholders' equity.",
    modules: [
      {
        id: "f1-m1",
        courseId: "f1",
        moduleCode: "M1",
        title: "Balance sheet, income statement, and comprehensive income",
        relatedTopicIds: [
          "financial-statement-preparation",
          "statement-of-cash-flows",
          "foreign-currency",
        ],
        summary:
          "Financial statements are tested as classification and presentation problems. The balance sheet explains liquidity and solvency, the income statement explains operating performance, and comprehensive income captures selected gains and losses that bypass net income at first.",
        highYieldRules: [
          "Current assets and current liabilities drive liquidity analysis; noncurrent assets and debt drive solvency analysis.",
          "OCI is separate from net income and accumulates in AOCI within equity.",
          "Discontinued operations are reported separately only when the disposal represents a strategic shift with a major effect.",
          "Foreign currency transaction gains and losses usually affect net income; translation adjustments for foreign functional-currency subsidiaries usually affect OCI.",
        ],
        formulasAndEntries: [
          "Working capital = current assets - current liabilities.",
          "Comprehensive income = net income + other comprehensive income.",
          "Gross profit = net sales - cost of goods sold.",
          "Discontinued operations are generally presented net of tax.",
        ],
        examTraps: [
          "Do not report extraordinary items under current U.S. GAAP.",
          "Do not put OCI items directly in retained earnings.",
          "Update depreciation to the disposal date before calculating a discontinued operation or disposal gain/loss.",
        ],
      },
      {
        id: "f1-m2",
        courseId: "f1",
        moduleCode: "M2",
        title: "EPS and public company reporting",
        relatedTopicIds: ["public-company-reporting"],
        summary:
          "Public-company reporting questions focus on SEC filings, interim reporting, MD&A, basic EPS, diluted EPS, and whether potential common shares are dilutive.",
        highYieldRules: [
          "Basic EPS uses income available to common shareholders divided by weighted-average common shares.",
          "Diluted EPS includes only securities that reduce EPS or increase loss per share.",
          "Options and warrants use the treasury stock method when average market price exceeds exercise price.",
          "Reportable segments are based on the chief operating decision maker view plus quantitative tests.",
        ],
        formulasAndEntries: [
          "Basic EPS = (net income - preferred dividends) / weighted-average common shares.",
          "Treasury stock method incremental shares = assumed shares issued - shares repurchased with assumed proceeds.",
          "Segment 10 percent tests: revenue, profit/loss, or assets.",
        ],
        examTraps: [
          "Exclude antidilutive securities from diluted EPS.",
          "Adjust EPS retroactively for stock splits and stock dividends.",
          "Quarterly SEC filings may be condensed, but they still need fair presentation and required disclosures.",
        ],
      },
      {
        id: "f1-m3",
        courseId: "f1",
        moduleCode: "M3",
        title: "Stockholders' equity accounts",
        relatedTopicIds: ["equity-accounts"],
        summary:
          "Equity is the residual interest after liabilities. FAR tests the separation of capital stock, APIC, retained earnings, treasury stock, and accumulated OCI.",
        highYieldRules: [
          "Common and preferred stock are credited at par or stated value when shares are issued.",
          "APIC captures proceeds above par and certain treasury stock transactions.",
          "Retained earnings accumulates net income less dividends and prior-period adjustments.",
          "Treasury stock is a contra-equity account, not an asset.",
        ],
        formulasAndEntries: [
          "Book value per common share = common equity / common shares outstanding.",
          "Issue stock above par: debit cash; credit common stock at par; credit APIC for excess.",
          "Declare cash dividend: debit retained earnings or dividends; credit dividends payable.",
        ],
        examTraps: [
          "Legal capital is not the same as total proceeds.",
          "Dividends are distributions, not income statement expenses.",
          "Appropriated retained earnings is still retained earnings; it does not create cash.",
        ],
      },
      {
        id: "f1-m4",
        courseId: "f1",
        moduleCode: "M4",
        title: "Stock issuance and shareholder distributions",
        relatedTopicIds: ["equity-accounts", "public-company-reporting"],
        summary:
          "This module reinforces stock issuances, subscriptions, nonemployee stock transactions, dividends, stock splits, and treasury stock accounting.",
        highYieldRules: [
          "Stock subscriptions create a receivable and subscribed stock equity account until shares are issued.",
          "Small stock dividends are generally recorded at fair value; large stock dividends are generally recorded at par or stated value.",
          "Stock splits change shares and par value but usually do not create a journal entry.",
          "Treasury stock purchases reduce equity and are financing cash outflows.",
        ],
        formulasAndEntries: [
          "Cash stock issue above par: debit cash; credit stock at par; credit APIC.",
          "Treasury stock purchase under cost method: debit treasury stock; credit cash.",
          "Cash dividend declaration: debit retained earnings; credit dividends payable.",
        ],
        examTraps: [
          "Do not recognize gain or loss on transactions in a company's own stock.",
          "Do not confuse stock dividends with stock splits for journal-entry purposes.",
          "For EPS, stock splits and stock dividends require retroactive share adjustment.",
        ],
      },
    ],
  },
  {
    id: "f2",
    title: "F2 - Revenue, Changes, Disclosures, Fair Value, and Analysis",
    sourceFileName: "FAR F2.docx",
    summary:
      "Use this guide for ASC 606, accounting changes, adjusting entries, disclosure logic, subsequent events, fair value, special purpose frameworks, and ratios.",
    modules: [
      {
        id: "f2-m1",
        courseId: "f2",
        moduleCode: "M1",
        title: "Revenue recognition introduction",
        relatedTopicIds: ["revenue-recognition"],
        summary:
          "Revenue is recognized when control of goods or services transfers to the customer in an amount the entity expects to receive.",
        highYieldRules: [
          "Apply the five steps: identify contract, identify performance obligations, determine transaction price, allocate price, recognize revenue.",
          "A contract modification is a separate contract when it adds distinct goods or services at standalone selling price.",
          "Variable consideration is included only to the extent it is probable a significant reversal will not occur.",
          "Bill-and-hold revenue needs a substantive reason, identified goods, readiness for transfer, and no ability to use the goods for another customer.",
        ],
        formulasAndEntries: [
          "Relative allocation = transaction price x SSP of obligation / total SSP.",
          "Over-time revenue = transaction price x progress measure.",
          "Unearned cash received: debit cash; credit contract liability.",
        ],
        examTraps: [
          "Cash collection does not equal revenue if the performance obligation is not satisfied.",
          "A right of return creates a refund liability and an asset for expected recoveries.",
          "Consignment revenue waits until the consignee sells to the end customer.",
        ],
      },
      {
        id: "f2-m2",
        courseId: "f2",
        moduleCode: "M2",
        title: "Accounting changes and error corrections",
        relatedTopicIds: ["accounting-changes-error-corrections"],
        summary:
          "FAR heavily tests whether a change is prospective, retrospective, or a prior-period adjustment.",
        highYieldRules: [
          "Changes in estimate are accounted for prospectively.",
          "Changes in accounting principle are generally retrospective unless impracticable.",
          "Changes in reporting entity are retrospective.",
          "Material errors are corrected by restating prior periods and adjusting beginning retained earnings when needed.",
        ],
        formulasAndEntries: [
          "New depreciation after estimate change = (current carrying amount - revised salvage) / revised remaining life.",
          "Error correction entry adjusts the misstated accounts and retained earnings when the error affects prior income.",
        ],
        examTraps: [
          "Do not restate prior periods for a normal estimate change.",
          "A change from an unacceptable principle to GAAP is an error correction, not a change in principle.",
          "Changing depreciation method is treated like a change in estimate effected by a change in principle.",
        ],
      },
      {
        id: "f2-m3",
        courseId: "f2",
        moduleCode: "M3",
        title: "Adjusting journal entries",
        relatedTopicIds: [
          "prepaid-expenses-and-other-assets",
          "payables-and-accrued-liabilities",
          "financial-statement-preparation",
        ],
        summary:
          "Adjusting entries make accrual-basis statements complete before issuance by recording earned revenue, incurred expenses, deferrals, depreciation, and estimates.",
        highYieldRules: [
          "Accrue revenue when earned but not billed or collected.",
          "Accrue expense when incurred but not yet paid or invoiced.",
          "Defer cash receipts as liabilities until earned.",
          "Defer cash payments as assets until consumed.",
        ],
        formulasAndEntries: [
          "Accrued expense: debit expense; credit payable/accrued liability.",
          "Prepaid expense used: debit expense; credit prepaid asset.",
          "Unearned revenue earned: debit unearned revenue; credit revenue.",
        ],
        examTraps: [
          "Use the accounting period, not the payment date, to decide the adjustment.",
          "Do not double-count an amount already recorded in the unadjusted trial balance.",
          "Classify the remaining deferral as current or noncurrent based on expected use or settlement.",
        ],
      },
      {
        id: "f2-m4-disclosures",
        courseId: "f2",
        moduleCode: "M4",
        title: "Significant accounting policies and disclosures",
        relatedTopicIds: ["notes-and-disclosures"],
        summary:
          "Notes are part of the financial statements and explain the policies, estimates, risks, and concentrations needed to understand the numbers.",
        highYieldRules: [
          "Disclose significant accounting policies, measurement bases, and methods that materially affect the statements.",
          "Disclose major estimates and concentrations when they create near-term vulnerability.",
          "Related-party disclosures include relationship, nature of transactions, amounts, and balances.",
          "Disclosure does not replace required recognition.",
        ],
        formulasAndEntries: [
          "Disclosure decision model: recognize if GAAP criteria are met; disclose if material context is needed.",
          "Loss contingency rule: probable and estimable = accrue; reasonably possible = disclose.",
        ],
        examTraps: [
          "Do not accrue a loss that is only reasonably possible.",
          "Do not disclose immaterial routine policy details as if they fix recognition errors.",
          "Do not confuse accounting-policy disclosure with management commentary.",
        ],
      },
      {
        id: "f2-m4-subsequent",
        courseId: "f2",
        moduleCode: "M4",
        title: "Subsequent events",
        relatedTopicIds: ["subsequent-events", "contingencies-and-commitments"],
        summary:
          "Subsequent events occur after the balance sheet date but before financial statements are issued or available to be issued.",
        highYieldRules: [
          "Recognized subsequent events provide evidence about conditions that existed at the balance sheet date.",
          "Nonrecognized subsequent events relate to conditions that arose after the balance sheet date.",
          "Material nonrecognized events are disclosed so statements are not misleading.",
          "Entities disclose the date through which subsequent events were evaluated when required.",
        ],
        formulasAndEntries: [
          "Type 1 event: adjust the statements.",
          "Type 2 event: disclose if material; do not adjust year-end balances.",
        ],
        examTraps: [
          "Customer bankruptcy can be recognized if financial difficulty existed at year-end.",
          "A casualty loss after year-end is usually disclosure only.",
          "Do not ignore the issuance date in the fact pattern.",
        ],
      },
      {
        id: "f2-m6",
        courseId: "f2",
        moduleCode: "M6",
        title: "Fair value measurements",
        relatedTopicIds: [
          "conceptual-framework-gaap-hierarchy",
          "business-combinations",
          "derivatives-and-hedging",
        ],
        summary:
          "Fair value is an exit price based on market participant assumptions in the principal market, or the most advantageous market if no principal market exists.",
        highYieldRules: [
          "Fair value is market-based, not entity-specific.",
          "Maximize observable inputs and minimize unobservable inputs.",
          "Level 1 inputs are quoted prices in active markets for identical assets or liabilities.",
          "Level 3 inputs are unobservable and require the most disclosure.",
        ],
        formulasAndEntries: [
          "Fair value hierarchy: Level 1 > Level 2 > Level 3 reliability.",
          "Exit price = price received to sell an asset or paid to transfer a liability.",
        ],
        examTraps: [
          "Do not use replacement cost or book value when the question asks for fair value.",
          "The most advantageous market is used only when there is no principal market.",
          "Transaction costs are not part of fair value measurement, though transport costs may matter for location.",
        ],
      },
      {
        id: "f2-m7",
        courseId: "f2",
        moduleCode: "M7",
        title: "Special purpose frameworks",
        relatedTopicIds: ["conceptual-framework-gaap-hierarchy", "notes-and-disclosures"],
        summary:
          "Special purpose frameworks are non-GAAP bases such as cash basis, modified cash basis, tax basis, regulatory basis, and contractual basis.",
        highYieldRules: [
          "A special purpose framework must have substantial support and be clearly described.",
          "Cash basis recognizes receipts and disbursements; modified cash basis may capitalize selected long-lived items.",
          "Tax basis follows tax law recognition and measurement.",
          "Financial statements should not imply GAAP compliance when a special purpose framework is used.",
        ],
        formulasAndEntries: [
          "Accrual conversion begins with cash-basis income, then adjusts for AR, AP, prepaid, unearned, inventory, depreciation, and accruals.",
        ],
        examTraps: [
          "Do not call tax-basis statements GAAP statements.",
          "Modified cash basis must be applied consistently.",
          "Cash-basis statements still need clear titles and framework disclosure.",
        ],
      },
      {
        id: "f2-m8",
        courseId: "f2",
        moduleCode: "M8",
        title: "Ratio and variance analysis",
        relatedTopicIds: ["financial-statement-preparation"],
        summary:
          "Ratios compress financial statement information into liquidity, solvency, profitability, market, and activity indicators.",
        highYieldRules: [
          "Liquidity ratios measure short-term ability to pay current obligations.",
          "Solvency ratios measure long-term creditor protection and capital structure risk.",
          "Profitability ratios measure operating success relative to sales, assets, or equity.",
          "Variance analysis compares actual results to budget or standard and explains price, rate, usage, and volume effects.",
        ],
        formulasAndEntries: [
          "Current ratio = current assets / current liabilities.",
          "Quick ratio = quick assets / current liabilities.",
          "Debt-to-equity = total liabilities / total equity.",
          "Gross margin = gross profit / net sales.",
        ],
        examTraps: [
          "A ratio can improve for a bad reason, such as write-offs reducing receivables.",
          "Use averages for turnover ratios when the question provides beginning and ending balances.",
          "Watch whether the question asks for percentage, times, days, or dollars.",
        ],
      },
    ],
  },
  {
    id: "f3",
    title: "F3 - Cash, Receivables, Inventory, PP&E, and Intangibles",
    sourceFileName: "FAR F3.docx",
    summary:
      "Use this guide for the core asset accounts: cash, receivables, inventory, PP&E, depreciation, impairment, finite-lived intangibles, and software arrangements.",
    modules: [
      {
        id: "f3-m1",
        courseId: "f3",
        moduleCode: "M1",
        title: "Cash and cash equivalents",
        relatedTopicIds: ["cash-and-cash-equivalents"],
        summary:
          "Cash includes currency and demand deposits. Cash equivalents are short-term, highly liquid investments readily convertible to known cash amounts and acquired with original maturities of 90 days or less.",
        highYieldRules: [
          "Bank overdrafts are usually current liabilities unless legally offset.",
          "Restricted cash is presented separately or disclosed with the nature of the restriction.",
          "Compensating balances are cash unless legally restricted.",
          "Bank reconciliations adjust book and bank balances to true cash.",
        ],
        formulasAndEntries: [
          "Adjusted bank balance = bank statement + deposits in transit - outstanding checks +/- bank errors.",
          "Adjusted book balance = book cash + collections by bank + interest - service charges - NSF checks +/- book errors.",
        ],
        examTraps: [
          "Use original maturity from purchase date for cash equivalents.",
          "Deposits in transit adjust the bank side, not the book side.",
          "NSF checks reduce book cash and restore receivables.",
        ],
      },
      {
        id: "f3-m2",
        courseId: "f3",
        moduleCode: "M2",
        title: "Trade receivables",
        relatedTopicIds: ["trade-receivables"],
        summary:
          "Receivables are measured at net realizable value after allowances for expected credit losses, returns, discounts, and other adjustments.",
        highYieldRules: [
          "Trade receivables come from normal sales; nontrade receivables come from other sources.",
          "The allowance method records expected credit losses before specific accounts are written off.",
          "Write-offs reduce both accounts receivable and the allowance.",
          "Factoring with recourse may require a liability for recourse obligations.",
        ],
        formulasAndEntries: [
          "NRV = gross accounts receivable - allowance for credit losses.",
          "Allowance adjustment = required ending allowance - existing credit balance.",
          "Write-off: debit allowance; credit accounts receivable.",
        ],
        examTraps: [
          "Do not debit bad debt expense when writing off a specific account under the allowance method.",
          "A debit balance in allowance increases the needed bad debt expense.",
          "Sales discounts and returns reduce expected collections.",
        ],
      },
      {
        id: "f3-m3",
        courseId: "f3",
        moduleCode: "M3",
        title: "Inventory",
        relatedTopicIds: ["inventory"],
        summary:
          "Inventory includes goods held for sale, goods in production, raw materials, and goods the company legally owns even if they are in transit.",
        highYieldRules: [
          "FOB shipping point transfers title when shipped; FOB destination transfers title when delivered.",
          "Consigned goods remain inventory of the consignor.",
          "FIFO and average inventory are generally tested at lower of cost and NRV.",
          "Freight-in is inventoriable; abnormal spoilage is expensed.",
        ],
        formulasAndEntries: [
          "COGS = beginning inventory + purchases - ending inventory.",
          "Gross profit method ending inventory = goods available for sale - estimated COGS.",
          "LCNRV write-down = cost - NRV when NRV is lower.",
        ],
        examTraps: [
          "Do not include goods held on consignment from another company.",
          "Separate purchase discounts, purchase returns, and freight-in correctly.",
          "Under perpetual systems, moving average differs from periodic weighted average.",
        ],
      },
      {
        id: "f3-m4-cost",
        courseId: "f3",
        moduleCode: "M4",
        title: "PP&E cost basis",
        relatedTopicIds: ["property-plant-equipment"],
        summary:
          "PP&E is recorded at historical cost: the cash price plus costs necessary to get the asset ready for intended use.",
        highYieldRules: [
          "Capitalize purchase price, freight-in, installation, testing, legal fees, and site preparation.",
          "Expense training, maintenance, and ordinary repairs.",
          "Land is not depreciated; land improvements usually are depreciated.",
          "Self-constructed assets may include avoidable interest during construction.",
        ],
        formulasAndEntries: [
          "Capitalized cost = purchase price + directly attributable ready-for-use costs.",
          "Asset retirement obligation initial asset = capitalized retirement cost with corresponding liability.",
        ],
        examTraps: [
          "Do not capitalize costs after the asset is ready for use unless they improve service potential.",
          "Do not depreciate land.",
          "Repairs maintain; improvements extend life, increase capacity, or improve quality.",
        ],
      },
      {
        id: "f3-m4-dep",
        courseId: "f3",
        moduleCode: "M4",
        title: "Depreciation, disposal, and impairment",
        relatedTopicIds: ["property-plant-equipment", "accounting-changes-error-corrections"],
        summary:
          "Depreciation allocates depreciable cost over useful life. Disposals require depreciation through the sale date, and impairment uses recoverability and fair value logic.",
        highYieldRules: [
          "Straight-line uses depreciable base evenly over the useful life.",
          "Double-declining balance applies twice the straight-line rate to beginning book value, stopping at salvage.",
          "Changes in depreciation estimates are prospective.",
          "Long-lived asset impairment is recognized when carrying amount is not recoverable and exceeds fair value.",
        ],
        formulasAndEntries: [
          "Straight-line depreciation = (cost - salvage) / useful life.",
          "DDB depreciation = beginning book value x 2 / useful life.",
          "Disposal gain/loss = proceeds - carrying amount after updated depreciation.",
        ],
        examTraps: [
          "Always update depreciation before disposal.",
          "Do not write the asset below salvage under depreciation methods.",
          "Impairment recoverability uses undiscounted cash flows; measurement uses fair value.",
        ],
      },
      {
        id: "f3-m6",
        courseId: "f3",
        moduleCode: "M6",
        title: "Finite-lived intangible assets",
        relatedTopicIds: ["finite-lived-intangible-assets", "research-development-software"],
        summary:
          "Purchased finite-lived intangibles are recorded at cost and amortized over useful life. Internally generated intangibles are often expensed unless specific capitalization criteria are met.",
        highYieldRules: [
          "Capitalize purchased intangibles and directly related legal or registration fees.",
          "Amortize finite-lived intangibles over the shorter of legal life or useful life when appropriate.",
          "Indefinite-lived intangibles are not amortized but are tested for impairment.",
          "Internal-use software costs are expensed in preliminary and post-implementation stages and capitalized during application development.",
        ],
        formulasAndEntries: [
          "Amortization = capitalized cost / useful life, unless another pattern better reflects benefits.",
          "Impairment loss = carrying amount - fair value when impairment criteria are met.",
        ],
        examTraps: [
          "Do not capitalize internally generated goodwill.",
          "Training costs are expensed, not capitalized as software.",
          "Legal defense costs can be capitalized only when they successfully defend the intangible right.",
        ],
      },
    ],
  },
  {
    id: "f4",
    title: "F4 - Liabilities, Bonds, Contingencies, and Leases",
    sourceFileName: "FAR F4.docx",
    summary:
      "Use this guide for payables, accrued liabilities, contingencies, time value of money, notes, bonds, extinguishments, troubled debt, and lessee accounting.",
    modules: [
      {
        id: "f4-m1",
        courseId: "f4",
        moduleCode: "M1",
        title: "Payables and accrued liabilities",
        relatedTopicIds: ["payables-and-accrued-liabilities"],
        summary:
          "Liabilities are probable future sacrifices from present obligations. Current liabilities are due within one year or the operating cycle, whichever is longer.",
        highYieldRules: [
          "Trade accounts payable are operating liabilities tied to purchases or inventory.",
          "Accrue payroll, compensated absences, taxes, interest, and other expenses when earned or incurred.",
          "Exit and disposal obligations are recognized when the obligating event occurs.",
          "Asset retirement obligations are initially recorded at fair value when a legal obligation exists.",
        ],
        formulasAndEntries: [
          "Interest payable = principal x annual rate x time outstanding.",
          "Accrued expense: debit expense; credit accrued liability.",
          "ARO setup: debit asset retirement cost; credit ARO liability.",
        ],
        examTraps: [
          "Do not wait for an invoice when the expense has already been incurred and is estimable.",
          "Current classification depends on settlement timing, not whether the liability is operating.",
          "Payroll tax liabilities are separate from gross wage expense.",
        ],
      },
      {
        id: "f4-m2",
        courseId: "f4",
        moduleCode: "M2",
        title: "Contingencies, premiums, and warranties",
        relatedTopicIds: ["contingencies-and-commitments"],
        summary:
          "Contingencies depend on uncertain future events. Loss contingencies can create accruals or disclosures; gain contingencies are generally not recognized before realization.",
        highYieldRules: [
          "Accrue a loss contingency when loss is probable and reasonably estimable.",
          "If a probable loss range has no best estimate, accrue the low end and disclose the range.",
          "Reasonably possible losses are disclosed but not accrued.",
          "Assurance-type warranties are accrued when related sales occur.",
        ],
        formulasAndEntries: [
          "Warranty liability = covered sales x expected claims rate.",
          "Premium liability = expected redemptions x cost per premium - premiums already distributed.",
        ],
        examTraps: [
          "Gain contingencies are usually disclosed only when realization is probable, not accrued.",
          "Remote losses usually need no disclosure unless guarantees or special rules apply.",
          "Do not confuse service-type warranty revenue with assurance warranty expense accruals.",
        ],
      },
      {
        id: "f4-m3",
        courseId: "f4",
        moduleCode: "M3",
        title: "Long-term liabilities, notes, TVM, and covenants",
        relatedTopicIds: ["long-term-debt"],
        summary:
          "Long-term liability questions often turn on present value, stated versus market rates, amortized cost, current classification, and covenant compliance.",
        highYieldRules: [
          "Use the market rate to initially measure notes issued for cash or property when stated terms are not market terms.",
          "Current maturities of long-term debt are current liabilities unless refinancing criteria are met.",
          "Debt covenants often depend on ratios like debt-to-equity, current ratio, or interest coverage.",
          "Annuity factors apply to equal periodic payments; lump-sum factors apply to principal.",
        ],
        formulasAndEntries: [
          "Present value of note = PV of principal + PV of interest payments.",
          "Interest expense = carrying amount x effective interest rate.",
          "Cash interest = face amount x stated rate.",
        ],
        examTraps: [
          "Match rate and periods; semiannual debt uses semiannual rate and number of semiannual periods.",
          "Do not use the coupon rate to compute effective interest expense unless issued at par.",
          "Watch whether payments are ordinary annuity or annuity due.",
        ],
      },
      {
        id: "f4-m4",
        courseId: "f4",
        moduleCode: "M4",
        title: "Bonds payable part 1",
        relatedTopicIds: ["long-term-debt"],
        summary:
          "Bond issue price depends on the relationship between the stated coupon rate and the market yield at issuance.",
        highYieldRules: [
          "Market rate equals stated rate: issue at par.",
          "Market rate exceeds stated rate: issue at discount.",
          "Market rate is below stated rate: issue at premium.",
          "Bond issuance costs generally reduce the carrying amount of the debt.",
        ],
        formulasAndEntries: [
          "Issue price = PV of principal + PV of interest payments using market rate.",
          "Cash interest = face value x coupon rate x portion of year.",
          "Discount issue: debit cash and discount; credit bonds payable.",
        ],
        examTraps: [
          "Use market rate for present value, not stated rate.",
          "If interest is semiannual, divide annual rates by two.",
          "Bond face value is not always the cash received at issuance.",
        ],
      },
      {
        id: "f4-m5",
        courseId: "f4",
        moduleCode: "M5",
        title: "Bonds payable part 2",
        relatedTopicIds: ["long-term-debt"],
        summary:
          "Bond amortization allocates premium, discount, and issuance costs over the period the bond is outstanding.",
        highYieldRules: [
          "Effective interest produces a constant yield on carrying amount.",
          "Discount amortization increases carrying amount.",
          "Premium amortization decreases carrying amount.",
          "Bonds issued between interest dates require accrued interest accounting.",
        ],
        formulasAndEntries: [
          "Discount amortization = interest expense - cash interest.",
          "Premium amortization = cash interest - interest expense.",
          "Ending carrying amount = beginning carrying amount +/- amortization.",
        ],
        examTraps: [
          "Interest expense is greater than cash interest for a discount bond.",
          "Interest expense is less than cash interest for a premium bond.",
          "Amortize over the period the bond is actually outstanding.",
        ],
      },
      {
        id: "f4-m6",
        courseId: "f4",
        moduleCode: "M6",
        title: "Troubled debt restructuring and extinguishment",
        relatedTopicIds: ["long-term-debt"],
        summary:
          "Debt modifications and extinguishments test whether old debt remains outstanding, whether gain or loss is recognized, and how concessions are measured.",
        highYieldRules: [
          "Extinguishment removes old debt and recognizes gain or loss for the difference between carrying amount and reacquisition price.",
          "A modification that is not an extinguishment adjusts the carrying amount and effective yield prospectively.",
          "Troubled debt restructuring involves a concession granted because the debtor is experiencing financial difficulty.",
          "Fees and costs follow different treatment depending on whether the transaction is a modification or extinguishment.",
        ],
        formulasAndEntries: [
          "Extinguishment gain/loss = carrying amount of debt - reacquisition price.",
          "Debtor gain can result when future cash flows are less than the carrying amount.",
        ],
        examTraps: [
          "Do not recognize extinguishment accounting for every modification.",
          "Identify whether the creditor granted a concession because of financial difficulty.",
          "Use carrying amount including unamortized premium, discount, and issuance costs.",
        ],
      },
      {
        id: "f4-m7",
        courseId: "f4",
        moduleCode: "M7",
        title: "Lessee accounting",
        relatedTopicIds: ["lessee-accounting"],
        summary:
          "A lease conveys the right to control use of an identified asset for a period of time in exchange for consideration.",
        highYieldRules: [
          "A lease requires an identified asset and customer control of its use.",
          "Finance lease classification can result from transfer of ownership, purchase option, major part of life, substantially all fair value, or specialized nature.",
          "Both finance and operating leases generally recognize a right-of-use asset and lease liability.",
          "Lease liability is measured at present value of lease payments.",
        ],
        formulasAndEntries: [
          "Initial lease liability = present value of fixed lease payments and other included payments.",
          "Interest expense = beginning lease liability x discount rate.",
          "Principal reduction = cash payment - interest expense.",
        ],
        examTraps: [
          "Do not include executory costs unless they are part of lease payments under the rules.",
          "Short-term lease election can keep leases off balance sheet only when criteria are met.",
          "Operating lease expense is usually straight-line, but liability amortization still uses interest.",
        ],
      },
    ],
  },
  {
    id: "f5",
    title: "F5 - Financial Instruments, Consolidations, Cash Flows, and Taxes",
    sourceFileName: "FAR F5.docx",
    summary:
      "Use this guide for financial assets, equity method, consolidations, partnerships, statement of cash flows, and income taxes.",
    modules: [
      {
        id: "f5-m1",
        courseId: "f5",
        moduleCode: "M1",
        title: "Financial instruments",
        relatedTopicIds: ["derivatives-and-hedging", "equity-accounts"],
        summary:
          "Financial instruments include cash, ownership interests, and contracts to receive or exchange financial instruments. FAR tests classification and fair value flow-through.",
        highYieldRules: [
          "Trading debt securities are fair value through net income.",
          "Available-for-sale debt securities are fair value through OCI except credit-loss effects.",
          "Held-to-maturity debt securities are reported at amortized cost.",
          "Equity securities generally flow fair value changes through net income unless a scope exception applies.",
        ],
        formulasAndEntries: [
          "Unrealized gain/loss = fair value - carrying amount.",
          "AFS unrealized holding gain: debit fair value adjustment; credit OCI.",
          "Derivative instruments are recognized at fair value.",
        ],
        examTraps: [
          "Do not send trading security unrealized gains to OCI.",
          "AFS debt credit losses may hit earnings through an allowance model.",
          "Derivative hedge accounting requires documentation and qualifying criteria.",
        ],
      },
      {
        id: "f5-m2",
        courseId: "f5",
        moduleCode: "M2",
        title: "Equity method",
        relatedTopicIds: ["business-combinations", "consolidated-financial-statements"],
        summary:
          "The equity method applies when the investor has significant influence, usually presumed at 20 percent to 50 percent ownership, but not control.",
        highYieldRules: [
          "Increase investment for investor share of investee income.",
          "Decrease investment for dividends received from the investee.",
          "Amortize basis differences when investee assets have fair value differences.",
          "Use consolidation, not equity method, when control exists unless control is temporary or not present in substance.",
        ],
        formulasAndEntries: [
          "Investment income = investor ownership percentage x investee net income, adjusted for basis differences.",
          "Dividend receipt: debit cash; credit investment in investee.",
        ],
        examTraps: [
          "Dividends under the equity method are return of investment, not dividend income.",
          "Significant influence can exist below 20 percent or be absent above 20 percent depending on facts.",
          "Do not consolidate an investee controlled by bankruptcy court or severe restrictions.",
        ],
      },
      {
        id: "f5-m3",
        courseId: "f5",
        moduleCode: "M3",
        title: "Consolidated financial statements",
        relatedTopicIds: ["consolidated-financial-statements", "business-combinations"],
        summary:
          "Consolidation presents parent and subsidiary as one economic entity and eliminates intercompany balances and transactions.",
        highYieldRules: [
          "Majority-owned subsidiaries are generally consolidated when control exists.",
          "Acquisition accounting measures identifiable assets and liabilities at fair value on acquisition date.",
          "Intercompany sales, receivables, payables, debt, and unrealized profits are eliminated.",
          "Noncontrolling interest is presented in equity separately from parent equity.",
        ],
        formulasAndEntries: [
          "Goodwill = consideration + fair value of NCI + fair value of prior interest - fair value of identifiable net assets.",
          "Unrealized inventory profit = intercompany profit x ending inventory percentage.",
          "NCI income = NCI ownership percentage x adjusted subsidiary income.",
        ],
        examTraps: [
          "Eliminate 100 percent of intercompany balances, not just the parent's ownership percentage.",
          "Downstream and upstream inventory profits can affect allocation differently.",
          "Goodwill is not amortized under U.S. GAAP.",
        ],
      },
      {
        id: "f5-m4",
        courseId: "f5",
        moduleCode: "M4",
        title: "Partnerships",
        relatedTopicIds: ["equity-accounts"],
        summary:
          "Partnership accounting is outside the main FAR blueprint emphasis but helps with capital accounts, admissions, withdrawals, and liquidation logic.",
        highYieldRules: [
          "A purchase of an existing partner interest transfers ownership between partners and usually does not change total partnership assets.",
          "A new partner contribution increases partnership assets and total capital.",
          "Bonus and goodwill methods allocate differences among partner capital accounts.",
          "Liquidation pays creditors before partners and uses capital balances after loss allocation.",
        ],
        formulasAndEntries: [
          "Partner capital after income allocation = beginning capital + contributions + income share - withdrawals.",
          "Liquidation loss allocation follows the profit/loss sharing ratio unless otherwise specified.",
        ],
        examTraps: [
          "Do not record a partnership asset when the new partner pays an old partner directly.",
          "Capital balances do not always equal profit-sharing percentages.",
          "Negative capital balances may require partner contribution if legally required.",
        ],
      },
      {
        id: "f5-m5",
        courseId: "f5",
        moduleCode: "M5",
        title: "Statement of cash flows",
        relatedTopicIds: ["statement-of-cash-flows"],
        summary:
          "The statement of cash flows classifies cash receipts and payments into operating, investing, and financing activities. The indirect method reconciles net income to operating cash flow.",
        highYieldRules: [
          "Operating cash flows generally relate to income statement items and non-interest-bearing current operating assets and liabilities.",
          "Investing cash flows generally involve long-lived assets and non-cash-equivalent investments.",
          "Financing cash flows generally involve debt principal and owners.",
          "Noncash investing and financing transactions are disclosed separately.",
        ],
        formulasAndEntries: [
          "CFO indirect = net income + noncash expenses - gains + losses +/- working capital changes.",
          "Cash collections = sales + beginning AR - ending AR.",
          "Cash paid to suppliers = COGS + ending inventory - beginning inventory + beginning AP - ending AP.",
        ],
        examTraps: [
          "Under U.S. GAAP, interest paid and interest received are operating.",
          "Dividends paid are financing; dividends received are operating under U.S. GAAP.",
          "Remove gains and losses from operating cash flow because proceeds are investing or financing.",
        ],
      },
      {
        id: "f5-m6",
        courseId: "f5",
        moduleCode: "M6",
        title: "Income taxes part 1",
        relatedTopicIds: ["deferred-taxes-income-taxes"],
        summary:
          "Income tax accounting reconciles GAAP income to taxable income and allocates tax expense among financial statement components.",
        highYieldRules: [
          "Permanent differences affect the effective tax rate but do not create deferred taxes.",
          "Temporary differences create deferred tax assets or liabilities.",
          "Intraperiod tax allocation assigns tax effects to continuing operations, discontinued operations, OCI, and equity items when applicable.",
          "Use enacted tax rates expected to apply when temporary differences reverse.",
        ],
        formulasAndEntries: [
          "Deferred tax liability = future taxable difference x enacted tax rate.",
          "Deferred tax asset = future deductible difference x enacted tax rate.",
          "Income tax expense = current tax expense + deferred tax expense.",
        ],
        examTraps: [
          "Municipal bond interest is a permanent difference.",
          "Penalties and certain nondeductible expenses are permanent differences.",
          "Do not use proposed tax rates; use enacted rates.",
        ],
      },
      {
        id: "f5-m7",
        courseId: "f5",
        moduleCode: "M7",
        title: "Income taxes part 2",
        relatedTopicIds: ["deferred-taxes-income-taxes"],
        summary:
          "Advanced tax topics include uncertain tax positions, valuation allowances, changes in tax rates, operating losses, and disclosure.",
        highYieldRules: [
          "A tax benefit is recognized only when it is more likely than not to be sustained based on technical merits.",
          "Measurement uses the largest amount of benefit greater than 50 percent likely of being realized.",
          "Record a valuation allowance when some or all of a DTA is not more likely than not to be realized.",
          "Changes in enacted tax rates adjust deferred tax balances in the period of enactment.",
        ],
        formulasAndEntries: [
          "Net DTA = gross DTA - valuation allowance.",
          "Tax benefit recognized for UTP = largest benefit amount with cumulative probability above 50 percent.",
        ],
        examTraps: [
          "Do not recognize the full claimed tax benefit if the recognition or measurement threshold is not met.",
          "A valuation allowance reduces DTA, not DTL.",
          "Operating loss carryforwards usually create DTAs before valuation allowance analysis.",
        ],
      },
    ],
  },
  {
    id: "f6",
    title: "F6 - Not-for-Profit and Governmental Accounting",
    sourceFileName: "FAR F6.docx",
    summary:
      "Use this guide for NFP financial reporting, NFP revenue and transfers, governmental reporting objectives, fund types, measurement focus, and basis of accounting.",
    modules: [
      {
        id: "f6-m1",
        courseId: "f6",
        moduleCode: "M1",
        title: "NFP financial reporting part 1",
        relatedTopicIds: ["not-for-profit-financial-statements"],
        summary:
          "NFPs follow GAAP and accrual accounting but report around stewardship, donor restrictions, and mission-focused resource use rather than ownership interests.",
        highYieldRules: [
          "NFP net assets are reported with donor restrictions or without donor restrictions.",
          "The statement of financial position reports assets, liabilities, and net assets.",
          "The statement of activities reports changes in net asset classes.",
          "Expenses are reported by both nature and function.",
        ],
        formulasAndEntries: [
          "Ending net assets = beginning net assets + revenues/support - expenses +/- reclassifications.",
          "Restriction release: debit net assets with donor restrictions; credit net assets without donor restrictions.",
        ],
        examTraps: [
          "Board designations do not create donor restrictions.",
          "NFPs can have profit, but profit distribution to owners is not their purpose.",
          "Do not use for-profit equity terminology for NFP net assets.",
        ],
      },
      {
        id: "f6-m2",
        courseId: "f6",
        moduleCode: "M2",
        title: "NFP financial reporting part 2",
        relatedTopicIds: [
          "not-for-profit-financial-statements",
          "statement-of-cash-flows",
        ],
        summary:
          "NFP cash flow reporting follows ASC 230 unless industry guidance changes the presentation. NFPs also disclose liquidity and availability of resources.",
        highYieldRules: [
          "NFP cash flows are classified as operating, investing, and financing.",
          "The direct method for NFP operating cash flows does not require an indirect reconciliation.",
          "Donor restrictions can affect liquidity even when assets exist.",
          "Investment returns are generally reported net of related expenses unless separately required.",
        ],
        formulasAndEntries: [
          "Change in net assets available for benefits = contributions + investment return - benefits - expenses, for plan-style reporting.",
          "Liquidity disclosure focuses on financial assets available within one year for general expenditures.",
        ],
        examTraps: [
          "Do not assume all cash is available for general use.",
          "Restrictions and board designations are different.",
          "NFP operating cash flow classification can differ from the user's intuition because mission activity may not equal operating classification.",
        ],
      },
      {
        id: "f6-m3",
        courseId: "f6",
        moduleCode: "M3",
        title: "NFP revenue recognition",
        relatedTopicIds: ["not-for-profit-financial-statements", "revenue-recognition"],
        summary:
          "NFP revenue questions ask whether support is a contribution or exchange transaction, conditional or unconditional, restricted or unrestricted.",
        highYieldRules: [
          "Contributions are voluntary, nonreciprocal transfers.",
          "Unconditional promises to give are recognized when promised if collection is reasonably assured.",
          "Conditional contributions are recognized when barriers are overcome and the right of release expires.",
          "Donor-restricted contributions increase net assets with donor restrictions until released.",
        ],
        formulasAndEntries: [
          "Contribution revenue is measured at fair value on the gift date.",
          "Multi-year pledge = present value of expected future cash flows.",
          "Conditional cash received before conditions are met: debit cash; credit refundable advance.",
        ],
        examTraps: [
          "Do not recognize conditional grants as revenue before the condition is substantially met.",
          "A donor restriction is not the same as a donor condition.",
          "Contributed services are recognized only when they meet specialized-skill or asset-enhancement criteria.",
        ],
      },
      {
        id: "f6-m4",
        courseId: "f6",
        moduleCode: "M4",
        title: "NFP transfers of assets and other issues",
        relatedTopicIds: [
          "not-for-profit-financial-statements",
          "nonreciprocal-nonmonetary-transfers",
        ],
        summary:
          "Asset transfers involving NFPs require analysis of variance power, beneficiary rights, agency transactions, and donor restrictions.",
        highYieldRules: [
          "A transfer may be contribution revenue, agency liability, or change in interest depending on control and variance power.",
          "Financially interrelated organizations require special recognition when one can influence the other and has an economic interest.",
          "Collections can avoid capitalization when strict criteria are met.",
          "Donated noncash assets are generally measured at fair value.",
        ],
        formulasAndEntries: [
          "Donated asset: debit asset at fair value; credit contribution revenue in the appropriate net asset class.",
          "Agency transaction: debit cash or asset; credit agency liability.",
        ],
        examTraps: [
          "Do not recognize contribution revenue if the NFP is merely acting as an agent.",
          "Variance power can change the accounting conclusion.",
          "Restrictions affect classification, not whether fair value is used initially.",
        ],
      },
      {
        id: "f6-m5",
        courseId: "f6",
        moduleCode: "M5",
        title: "Governmental accounting overview",
        relatedTopicIds: ["governmental-accounting-foundations"],
        summary:
          "Governmental accounting emphasizes accountability, budgetary compliance, service delivery, and stewardship of public resources.",
        highYieldRules: [
          "GASB standards apply to state and local governments.",
          "Government reporting includes both government-wide statements and fund financial statements.",
          "Government-wide statements use economic resources measurement focus and accrual basis.",
          "Fund accounting helps demonstrate compliance with legal restrictions and budgets.",
        ],
        formulasAndEntries: [
          "Government-wide net position = assets + deferred outflows - liabilities - deferred inflows.",
          "Fund balance classifications include nonspendable, restricted, committed, assigned, and unassigned for governmental funds.",
        ],
        examTraps: [
          "Do not use FASB NFP net asset classes for governmental funds.",
          "Government-wide and fund statements can report the same activity differently.",
          "Budgetary accountability is central to governmental reporting.",
        ],
      },
      {
        id: "f6-m6",
        courseId: "f6",
        moduleCode: "M6",
        title: "Governmental fund structure and fund accounting",
        relatedTopicIds: ["governmental-accounting-foundations"],
        summary:
          "Governmental funds focus on current financial resources and modified accrual; proprietary and fiduciary funds use economic resources and accrual.",
        highYieldRules: [
          "Governmental funds include general, special revenue, debt service, capital projects, and permanent funds.",
          "GRaSPP governmental funds use modified accrual and current financial resources measurement focus.",
          "SE-PAPI proprietary funds include enterprise and internal service funds and use accrual accounting.",
          "Fiduciary funds report resources held for others and are not included in government-wide governmental activities.",
        ],
        formulasAndEntries: [
          "Modified accrual revenue = measurable and available.",
          "Governmental fund bond proceeds are other financing sources, not revenue.",
          "Capital asset purchases in governmental funds are expenditures, not capital assets in the fund statements.",
        ],
        examTraps: [
          "Do not record long-term debt or capital assets in governmental fund balance sheets.",
          "Property tax availability periods matter.",
          "Enterprise funds look more like business accounting than governmental funds.",
        ],
      },
    ],
  },
];

export const courseGuideModules: CourseGuideModule[] = courseGuides.flatMap(
  (guide) => guide.modules,
);

export function getCourseGuide(courseId: string) {
  return courseGuides.find((guide) => guide.id === courseId);
}

export function getCourseModulesByTopic(topicId: string) {
  return courseGuideModules.filter((module) =>
    module.relatedTopicIds.includes(topicId),
  );
}
