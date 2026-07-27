import { generatedStudyDeepDives } from "@/data/generatedStudyDeepDives";
import type { StudyDeepDive } from "@/types";

const baseStudyDeepDives: StudyDeepDive[] = [
  {
    topicId: "conceptual-framework-gaap-hierarchy",
    concepts: [
      "Start with the objective of reporting: useful information about resources, claims, and changes in resources and claims.",
      "Relevance means predictive value, confirmatory value, and materiality; faithful representation means completeness, neutrality, and freedom from material error.",
      "Recognition requires an element definition, measurable amount, and decision usefulness. Disclosure supports recognition but does not replace required recognition.",
    ],
    formulas: [
      {
        name: "Basic accounting equation",
        expression: "Assets = Liabilities + Equity",
        explanation:
          "Every recognition question eventually preserves this equation, including OCI and owner transactions.",
      },
      {
        name: "Comprehensive income",
        expression: "Comprehensive income = Net income + Other comprehensive income",
        explanation:
          "Owner investments and distributions are excluded from comprehensive income.",
      },
    ],
    accountingRules: [
      "Use the FASB ASC as the authoritative source for nongovernmental U.S. GAAP.",
      "Use SEC rules in addition to FASB guidance when the entity is an SEC registrant.",
      "Do not choose a treatment merely because it is conservative; neutrality is required.",
    ],
    journalEntries: [
      {
        label: "Conceptual framework questions usually do not require entries",
        debits: ["Use entries only after identifying the GAAP element and measurement basis."],
        credits: ["Do not book transactions from nonauthoritative guidance that conflicts with ASC."],
        note: "The testable skill is source hierarchy and recognition logic.",
      },
    ],
    examFocus: [
      "Know the difference between fundamental and enhancing qualitative characteristics.",
      "Materiality has no fixed percentage threshold under GAAP.",
      "Going concern, economic entity, monetary unit, and periodicity are assumptions, not recognition criteria.",
    ],
  },
  {
    topicId: "financial-statement-preparation",
    concepts: [
      "The balance sheet is a point-in-time statement; the income statement and comprehensive income statement cover a period.",
      "Classified balance sheets separate current and noncurrent items based on one year or the operating cycle, whichever is longer.",
      "OCI bypasses net income but still affects accumulated other comprehensive income in equity.",
    ],
    formulas: [
      {
        name: "Working capital",
        expression: "Working capital = Current assets - Current liabilities",
        explanation:
          "Use classified balance sheet amounts, not total assets and total liabilities.",
      },
      {
        name: "Gross profit",
        expression: "Gross profit = Net sales - Cost of goods sold",
        explanation:
          "Gross profit is before selling, general, administrative, interest, and tax items.",
      },
      {
        name: "Retained earnings ending balance",
        expression: "Ending RE = Beginning RE + Net income - Dividends +/- prior-period adjustments",
        explanation:
          "OCI does not close to retained earnings; it accumulates in AOCI.",
      },
    ],
    accountingRules: [
      "Report discontinued operations separately, net of tax, only when a disposal represents a strategic shift with a major effect.",
      "Report unusual or infrequent gains and losses within continuing operations, not as extraordinary items.",
      "Split long-term obligations into current and noncurrent portions when principal is due within the next year.",
    ],
    journalEntries: [
      {
        label: "Declare a cash dividend",
        debits: ["Retained earnings"],
        credits: ["Dividends payable"],
        note: "Dividends are owner distributions, not income statement expenses.",
      },
      {
        label: "Record an OCI gain on AFS debt securities",
        debits: ["Fair value adjustment - AFS debt securities"],
        credits: ["Unrealized holding gain - OCI"],
        note: "AFS unrealized gains generally bypass net income unless an impairment model requires otherwise.",
      },
    ],
    examFocus: [
      "Know current versus noncurrent classification.",
      "Separate net income, OCI, comprehensive income, and retained earnings.",
      "Do not use extraordinary item presentation under current U.S. GAAP.",
    ],
  },
  {
    topicId: "statement-of-cash-flows",
    concepts: [
      "Operating activities are generally tied to net income; investing activities involve long-lived assets and non-cash-equivalent investments; financing activities involve creditors and owners.",
      "The indirect method reconciles net income to operating cash flow by removing accrual and noncash effects.",
      "Noncash investing and financing transactions are disclosed separately rather than placed in the statement totals.",
    ],
    formulas: [
      {
        name: "Indirect operating cash flow",
        expression:
          "CFO = Net income + noncash expenses - gains + losses +/- working capital changes",
        explanation:
          "Increases in current operating assets reduce CFO; increases in current operating liabilities increase CFO.",
      },
      {
        name: "Cash collected from customers",
        expression: "Cash collections = Sales revenue + Beginning AR - Ending AR",
        explanation:
          "Adjust further for write-offs or unusual receivable facts when the question provides them.",
      },
      {
        name: "Cash paid to suppliers",
        expression:
          "Cash paid = COGS + Ending inventory - Beginning inventory + Beginning AP - Ending AP",
        explanation:
          "Purchases are derived from COGS and inventory movement, then adjusted for accounts payable.",
      },
    ],
    accountingRules: [
      "Under U.S. GAAP, interest paid and interest received are operating cash flows.",
      "Dividends paid are financing cash flows; dividends received are operating cash flows under U.S. GAAP.",
      "Purchasing equipment for cash is investing; issuing stock or debt for cash is financing.",
    ],
    journalEntries: [
      {
        label: "Remove a gain in indirect CFO",
        debits: ["Gain on sale of equipment"],
        credits: ["Operating cash flow reconciliation adjustment"],
        note: "The cash proceeds are investing; the gain included in net income is removed from CFO.",
      },
    ],
    examFocus: [
      "Memorize U.S. GAAP classifications for interest and dividends.",
      "Handle AR, inventory, AP, prepaid, and accrued liability changes correctly.",
      "Exclude noncash transactions from the body of the statement.",
    ],
  },
  {
    topicId: "notes-and-disclosures",
    concepts: [
      "Notes are part of the financial statements and explain recognition methods, estimates, risks, commitments, contingencies, and related-party transactions.",
      "Disclosure is required when information affects user understanding even if no balance is recognized.",
      "Disclosure cannot fix an amount that should have been recognized or measured differently under GAAP.",
    ],
    formulas: [
      {
        name: "Loss contingency decision rule",
        expression: "Accrue only when loss is probable and reasonably estimable",
        explanation:
          "Reasonably possible losses are disclosed; remote losses are usually not disclosed.",
      },
    ],
    accountingRules: [
      "Disclose significant accounting policies and methods that materially affect the statements.",
      "Disclose related-party relationship, transaction nature, amounts, and balances when material.",
      "Disclose major estimates and concentrations when they create significant near-term vulnerability.",
    ],
    journalEntries: [
      {
        label: "Disclosure-only matter",
        debits: ["No journal entry"],
        credits: ["No journal entry"],
        note: "Examples include certain commitments, concentrations, or reasonably possible contingencies.",
      },
    ],
    examFocus: [
      "Decide whether the item is recognized, disclosed, both, or neither.",
      "Do not accrue a loss that is only reasonably possible.",
      "Related-party disclosures are about transparency, not automatic gain or loss recognition.",
    ],
  },
  {
    topicId: "employee-benefit-plan-financial-statements",
    concepts: [
      "Plan financial statements report the plan as the reporting entity, not the employer sponsor.",
      "Defined contribution plans focus on participant accounts and net assets available for benefits.",
      "Defined benefit plan statements include actuarial present value information for accumulated plan benefits.",
    ],
    formulas: [
      {
        name: "Change in net assets available for benefits",
        expression:
          "Ending net assets = Beginning net assets + Contributions + Investment income - Benefits paid - Admin expenses",
        explanation:
          "Include realized and unrealized investment gains and losses when measuring investment performance.",
      },
    ],
    accountingRules: [
      "Report plan investments generally at fair value.",
      "Report benefits paid as reductions in plan net assets, not employer payroll expense.",
      "Keep plan reporting separate from the sponsor's ASC 715 pension accounting.",
    ],
    journalEntries: [
      {
        label: "Plan receives contributions",
        debits: ["Cash or investments"],
        credits: ["Contributions"],
        note: "This is recorded by the plan; employer-side entries are separate.",
      },
      {
        label: "Plan pays benefits",
        debits: ["Benefits paid"],
        credits: ["Cash or investments"],
        note: "Benefit payments reduce net assets available for benefits.",
      },
    ],
    examFocus: [
      "Do not confuse plan statements with sponsor statements.",
      "Fair value is central for plan investments.",
      "Know the titles: net assets available for benefits and changes in net assets available for benefits.",
    ],
  },
  {
    topicId: "public-company-reporting",
    concepts: [
      "EPS is required for public companies with common stock or potential common stock.",
      "Basic EPS uses actual weighted-average common shares; diluted EPS includes only dilutive potential shares.",
      "Segment reporting follows how the chief operating decision maker reviews operations.",
    ],
    formulas: [
      {
        name: "Basic EPS",
        expression:
          "Basic EPS = (Net income - preferred dividends) / weighted-average common shares",
        explanation:
          "Use income available to common shareholders, not total net income when preferred dividends exist.",
      },
      {
        name: "Treasury stock method incremental shares",
        expression:
          "Incremental shares = Shares assumed issued - shares hypothetically repurchased with proceeds",
        explanation:
          "Use for options and warrants when average market price exceeds exercise price.",
      },
      {
        name: "Segment 10 percent tests",
        expression:
          "Reportable if revenue, profit/loss, or assets are at least 10 percent of the combined benchmark",
        explanation:
          "After identifying reportable segments, apply the 75 percent external revenue test.",
      },
    ],
    accountingRules: [
      "Exclude antidilutive securities from diluted EPS.",
      "Use weighted-average shares and adjust retroactively for stock splits and stock dividends.",
      "A reportable segment can be based on revenue, profit or loss, or asset thresholds.",
    ],
    journalEntries: [
      {
        label: "EPS and segment reporting are disclosure/presentation topics",
        debits: ["No routine EPS entry"],
        credits: ["No routine segment entry"],
        note: "The accounting records feed the calculation; the requirement is presentation and disclosure.",
      },
    ],
    examFocus: [
      "Subtract preferred dividends in basic EPS.",
      "Never include antidilutive instruments.",
      "Remember the CODM management approach for segments.",
    ],
  },
  {
    topicId: "not-for-profit-financial-statements",
    concepts: [
      "NFP equity is presented as net assets with donor restrictions or without donor restrictions.",
      "Donor restrictions are external restrictions; board designations are internal and remain without donor restrictions.",
      "Expenses are reported by both nature and function.",
    ],
    formulas: [
      {
        name: "Restriction release",
        expression: "Net assets released = Restricted resources used for the donor's purpose or time period",
        explanation:
          "Report the release as an increase without donor restrictions and a decrease with donor restrictions.",
      },
      {
        name: "Contribution receivable present value",
        expression: "PV = Future promise / (1 + discount rate)^n",
        explanation:
          "Long-term unconditional promises are measured at present value.",
      },
    ],
    accountingRules: [
      "Recognize unconditional promises to give when promised, not when cash is collected.",
      "Conditional promises are recognized only when the barrier is substantially overcome.",
      "Donor-restricted contributions increase net assets with donor restrictions until the restriction is satisfied.",
    ],
    journalEntries: [
      {
        label: "Receive donor-restricted contribution",
        debits: ["Cash or contributions receivable"],
        credits: ["Contribution revenue with donor restrictions"],
        note: "Classification depends on donor restrictions at the recognition date.",
      },
      {
        label: "Release a purpose restriction",
        debits: ["Net assets released from restriction - with donor restrictions"],
        credits: ["Net assets released from restriction - without donor restrictions"],
        note: "This reclassification is reported within the statement of activities.",
      },
    ],
    examFocus: [
      "Separate donor restrictions from board designations.",
      "Recognize unconditional promises before cash collection.",
      "Know liquidity and functional expense disclosure requirements.",
    ],
  },
  {
    topicId: "governmental-accounting-foundations",
    concepts: [
      "Governmental fund statements use current financial resources measurement focus and modified accrual.",
      "Government-wide statements use economic resources measurement focus and accrual basis.",
      "Fund categories are governmental, proprietary, and fiduciary; fiduciary funds are excluded from government-wide statements.",
    ],
    formulas: [
      {
        name: "Modified accrual revenue test",
        expression: "Recognize revenue when measurable and available",
        explanation:
          "Available generally means collectible soon enough to pay current-period obligations.",
      },
      {
        name: "Government-wide net position",
        expression: "Net position = Assets + Deferred outflows - Liabilities - Deferred inflows",
        explanation:
          "This is the government-wide residual measure, not governmental fund balance.",
      },
    ],
    accountingRules: [
      "Record long-term debt proceeds in governmental funds as other financing sources.",
      "Record capital assets and long-term liabilities in government-wide statements, generally not in governmental funds.",
      "Use proprietary funds for business-type activities and fiduciary funds for resources held for others.",
    ],
    journalEntries: [
      {
        label: "Governmental fund bond issuance",
        debits: ["Cash"],
        credits: ["Other financing sources - bond proceeds"],
        note: "At the government-wide level, the same issuance creates a long-term liability.",
      },
      {
        label: "Governmental fund capital outlay",
        debits: ["Expenditures - capital outlay"],
        credits: ["Cash or vouchers payable"],
        note: "The asset is capitalized in government-wide statements.",
      },
    ],
    examFocus: [
      "Modified accrual belongs to governmental funds.",
      "Accrual belongs to proprietary funds and government-wide statements.",
      "Know which fund type to use before answering measurement questions.",
    ],
  },
  {
    topicId: "cash-and-cash-equivalents",
    concepts: [
      "Cash includes currency and demand deposits available for use.",
      "Cash equivalents are short-term, highly liquid investments with original maturities of three months or less.",
      "Restricted cash is still cash, but it needs separate presentation or disclosure based on the restriction.",
    ],
    formulas: [
      {
        name: "Adjusted bank balance",
        expression: "Adjusted bank = Bank statement balance + deposits in transit - outstanding checks +/- bank errors",
        explanation:
          "The adjusted bank balance should equal adjusted book cash.",
      },
      {
        name: "Adjusted book balance",
        expression: "Adjusted books = Book balance + collections/interest - NSF checks - service charges +/- book errors",
        explanation:
          "Book-side reconciling items require journal entries.",
      },
    ],
    accountingRules: [
      "Use original maturity, not remaining maturity, to identify cash equivalents.",
      "Classify bank overdrafts as liabilities unless legal offset criteria are met.",
      "Disclose compensating balances and restrictions when material.",
    ],
    journalEntries: [
      {
        label: "Record bank service charge",
        debits: ["Bank service charge expense"],
        credits: ["Cash"],
        note: "Book-side reconciliation items require entries.",
      },
      {
        label: "Record NSF customer check",
        debits: ["Accounts receivable"],
        credits: ["Cash"],
        note: "The customer still owes the amount after the bank reverses the deposit.",
      },
    ],
    examFocus: [
      "Original maturity of three months or less is the cash equivalent rule.",
      "Deposits in transit and outstanding checks are bank-side reconciling items.",
      "NSF checks, bank fees, and collections are book-side reconciling items.",
    ],
  },
  {
    topicId: "trade-receivables",
    concepts: [
      "Receivables are reported at net realizable value using an allowance for expected credit losses.",
      "A write-off under the allowance method does not create new bad debt expense.",
      "Transfers of receivables can be sales or secured borrowings depending on control and recourse facts.",
    ],
    formulas: [
      {
        name: "Net realizable value",
        expression: "NRV = Gross accounts receivable - allowance for credit losses",
        explanation:
          "The balance sheet shows the amount expected to be collected.",
      },
      {
        name: "Allowance adjustment",
        expression: "Bad debt expense = Required ending allowance - existing allowance balance",
        explanation:
          "Use this when the problem gives an aging-based required allowance.",
      },
    ],
    accountingRules: [
      "Use the allowance method for GAAP reporting rather than direct write-off for material receivables.",
      "Write-offs debit the allowance and credit accounts receivable.",
      "Recoveries first reinstate the receivable, then record the cash collection.",
    ],
    journalEntries: [
      {
        label: "Record expected credit losses",
        debits: ["Bad debt expense"],
        credits: ["Allowance for credit losses"],
        note: "This adjusts receivables to net realizable value.",
      },
      {
        label: "Write off a receivable",
        debits: ["Allowance for credit losses"],
        credits: ["Accounts receivable"],
        note: "No new expense is recorded at write-off under the allowance method.",
      },
    ],
    examFocus: [
      "Distinguish percentage-of-sales from aging-of-receivables questions.",
      "Do not confuse factoring with pledging.",
      "Watch recourse terms in receivable transfers.",
    ],
  },
  {
    topicId: "inventory",
    concepts: [
      "Inventory cost includes costs necessary to acquire or produce goods and prepare them for sale.",
      "Ownership depends on shipping terms: FOB shipping point transfers to buyer at shipment; FOB destination transfers on delivery.",
      "Inventory is tested for write-down when cost exceeds the applicable recoverable measure.",
    ],
    formulas: [
      {
        name: "Cost of goods sold",
        expression: "COGS = Beginning inventory + Purchases - Ending inventory",
        explanation:
          "Adjust purchases for freight-in, purchase returns, and discounts when provided.",
      },
      {
        name: "FIFO/average lower of cost and NRV",
        expression: "Reported inventory = lower of cost or net realizable value",
        explanation:
          "NRV is estimated selling price less costs to complete, sell, and dispose.",
      },
      {
        name: "Inventory turnover",
        expression: "Inventory turnover = COGS / Average inventory",
        explanation:
          "Useful for analytics, but FAR usually tests cost and valuation first.",
      },
    ],
    accountingRules: [
      "Capitalize freight-in; expense freight-out as selling cost.",
      "Expense abnormal spoilage and most storage costs after production.",
      "Do not reverse inventory write-downs under U.S. GAAP for inventory carried under FIFO or average.",
    ],
    journalEntries: [
      {
        label: "Purchase inventory on account",
        debits: ["Inventory"],
        credits: ["Accounts payable"],
        note: "Include freight-in and purchase costs necessary to bring goods to saleable condition.",
      },
      {
        label: "Write inventory down to NRV",
        debits: ["Loss on inventory write-down or COGS"],
        credits: ["Inventory"],
        note: "Use the presentation specified by the question.",
      },
    ],
    examFocus: [
      "Shipping terms decide ownership.",
      "Freight-in is inventory; freight-out is selling expense.",
      "Lower-of-cost rules differ for LIFO/retail versus other methods.",
    ],
  },
  {
    topicId: "prepaid-expenses-and-other-assets",
    concepts: [
      "Prepaids are assets because cash was paid before the benefit was consumed.",
      "Expense recognition follows the benefit period, not the payment date.",
      "Classify the portion consumed within one year or the operating cycle as current.",
    ],
    formulas: [
      {
        name: "Prepaid expense amortization",
        expression: "Expense = Prepaid cost x expired benefit period / total benefit period",
        explanation:
          "The unexpired portion remains an asset.",
      },
      {
        name: "Current prepaid amount",
        expression: "Current prepaid = Benefit expected to be consumed within next 12 months or operating cycle",
        explanation:
          "Longer benefit periods may require a current and noncurrent split.",
      },
    ],
    accountingRules: [
      "Capitalize only costs with probable future economic benefit.",
      "Expense start-up, training, and routine administrative costs unless another GAAP rule allows capitalization.",
      "Review other assets for impairment indicators when facts suggest recoverability issues.",
    ],
    journalEntries: [
      {
        label: "Pay annual insurance in advance",
        debits: ["Prepaid insurance"],
        credits: ["Cash"],
        note: "The asset is relieved as the coverage period expires.",
      },
      {
        label: "Record expired coverage",
        debits: ["Insurance expense"],
        credits: ["Prepaid insurance"],
        note: "Adjust at period end for the consumed benefit.",
      },
    ],
    examFocus: [
      "Do not expense the full payment if future benefit remains.",
      "Split current and noncurrent portions when the benefit extends beyond a year.",
      "Use accrual accounting, not cash basis.",
    ],
  },
  {
    topicId: "property-plant-equipment",
    concepts: [
      "PPE cost includes purchase price and all costs needed to bring the asset to intended use.",
      "Subsequent costs are capitalized only if they increase future benefits; routine repairs are expensed.",
      "Depreciation allocates cost over useful life; it is not a valuation method.",
    ],
    formulas: [
      {
        name: "Straight-line depreciation",
        expression: "Depreciation = (Cost - salvage value) / useful life",
        explanation:
          "Use partial-year depreciation when the asset is placed in service during the year.",
      },
      {
        name: "Double-declining balance",
        expression: "Depreciation = Beginning book value x (2 / useful life)",
        explanation:
          "Do not depreciate below salvage value.",
      },
      {
        name: "Disposal gain or loss",
        expression: "Gain/loss = Proceeds - carrying amount",
        explanation:
          "Update depreciation through the disposal date before computing the gain or loss.",
      },
    ],
    accountingRules: [
      "Capitalize freight, installation, testing, and site preparation needed for intended use.",
      "Expense ordinary repairs and maintenance as incurred.",
      "For assets held and used, test recoverability before measuring impairment.",
    ],
    journalEntries: [
      {
        label: "Acquire equipment for cash",
        debits: ["Equipment"],
        credits: ["Cash"],
        note: "Include all directly attributable costs to prepare the asset for use.",
      },
      {
        label: "Record depreciation",
        debits: ["Depreciation expense"],
        credits: ["Accumulated depreciation"],
        note: "Depreciation reduces carrying amount through a contra-asset account.",
      },
    ],
    examFocus: [
      "Separate capital improvements from repairs.",
      "Watch salvage value treatment under depreciation methods.",
      "Update depreciation before disposal.",
    ],
  },
  {
    topicId: "finite-lived-intangible-assets",
    concepts: [
      "Purchased finite-lived intangibles are recognized at cost and amortized over useful life.",
      "Internally generated goodwill is not recognized.",
      "Useful life can be shorter than legal life when expected benefit ends earlier.",
    ],
    formulas: [
      {
        name: "Straight-line amortization",
        expression: "Amortization = Capitalized cost / useful life",
        explanation:
          "Use residual value only when a residual value is supportable, which is uncommon for many intangibles.",
      },
      {
        name: "Carrying amount",
        expression: "Carrying amount = Cost - accumulated amortization - impairment losses",
        explanation:
          "Finite-lived intangibles are subject to amortization and impairment review.",
      },
    ],
    accountingRules: [
      "Amortize over the shorter of useful life or legal life when legal rights limit use.",
      "Expense internally generated goodwill and most internally generated brand costs.",
      "Test for impairment when events indicate the carrying amount may not be recoverable.",
    ],
    journalEntries: [
      {
        label: "Purchase a patent",
        debits: ["Patent"],
        credits: ["Cash"],
        note: "A purchased identifiable intangible is capitalized.",
      },
      {
        label: "Record amortization",
        debits: ["Amortization expense"],
        credits: ["Accumulated amortization or intangible asset"],
        note: "Use the pattern of benefit if reliably determinable; otherwise straight-line is common.",
      },
    ],
    examFocus: [
      "Purchased intangibles can be assets; internally generated goodwill cannot.",
      "Finite-lived equals amortize; indefinite-lived equals no amortization but impairment testing.",
      "Legal life is a ceiling, not always the useful life.",
    ],
  },
  {
    topicId: "payables-and-accrued-liabilities",
    concepts: [
      "Accrued liabilities record obligations incurred before cash is paid or an invoice is received.",
      "The obligating event is the key: goods received, services used, wages earned, or interest incurred.",
      "Current liabilities are expected to be settled within one year or the operating cycle.",
    ],
    formulas: [
      {
        name: "Simple interest accrual",
        expression: "Interest payable = Principal x annual rate x time outstanding",
        explanation:
          "Use the fraction of the year through the balance sheet date.",
      },
      {
        name: "Accrued payroll",
        expression: "Accrued wages = Daily wage cost x days earned but unpaid",
        explanation:
          "Record wages in the period employees rendered service.",
      },
    ],
    accountingRules: [
      "Record payables when goods or services are received.",
      "Accrue expenses incurred but unpaid at period end.",
      "Do not wait for an invoice if the liability is known and estimable.",
    ],
    journalEntries: [
      {
        label: "Accrue wages at year-end",
        debits: ["Wage expense"],
        credits: ["Wages payable"],
        note: "Reverse or settle when payroll is paid in the next period.",
      },
      {
        label: "Accrue utilities",
        debits: ["Utilities expense"],
        credits: ["Utilities payable"],
        note: "Use the period benefited by the utility service.",
      },
    ],
    examFocus: [
      "Use accrual basis, not invoice date.",
      "Check current versus noncurrent classification.",
      "Separate normal accruals from contingency recognition thresholds.",
    ],
  },
  {
    topicId: "long-term-debt",
    concepts: [
      "Long-term debt is usually reported at amortized cost.",
      "Discounts increase interest expense above cash interest; premiums reduce interest expense below cash interest.",
      "Debt issuance costs generally reduce the carrying amount of the related debt.",
    ],
    formulas: [
      {
        name: "Bond issue price",
        expression: "Issue price = PV of principal + PV of interest payments at market rate",
        explanation:
          "Use the market yield at issuance, not the stated coupon rate, to price the bond.",
      },
      {
        name: "Effective interest expense",
        expression: "Interest expense = Beginning carrying amount x effective market rate",
        explanation:
          "Cash paid equals face amount x stated rate.",
      },
      {
        name: "Extinguishment gain or loss",
        expression: "Gain/loss = Net carrying amount - reacquisition price",
        explanation:
          "If reacquisition price is lower than carrying amount, record a gain.",
      },
    ],
    accountingRules: [
      "Use the effective interest method unless a permitted shortcut is immaterial.",
      "Classify principal due within the next year as current unless refinancing criteria are met.",
      "Evaluate covenant violations based on waiver timing and agreement terms.",
    ],
    journalEntries: [
      {
        label: "Issue bonds at a discount",
        debits: ["Cash"],
        credits: ["Bonds payable"],
        note: "The difference is reflected through a discount or net carrying amount presentation.",
      },
      {
        label: "Record effective interest on discounted debt",
        debits: ["Interest expense"],
        credits: ["Cash", "Discount on bonds payable"],
        note: "Discount amortization increases the carrying amount.",
      },
    ],
    examFocus: [
      "Separate stated rate, market rate, cash interest, and interest expense.",
      "Use carrying amount for amortization and extinguishment.",
      "Debt issuance costs reduce debt, not a separate asset for ordinary term debt.",
    ],
  },
  {
    topicId: "equity-accounts",
    concepts: [
      "Equity includes contributed capital, retained earnings, accumulated OCI, and contra-equity items such as treasury stock.",
      "Owner distributions reduce equity and are not expenses.",
      "Stock splits change share counts and par value but not total equity.",
    ],
    formulas: [
      {
        name: "Common stock issuance split",
        expression: "Common stock = shares issued x par value; APIC = proceeds - par value",
        explanation:
          "No-par stock may credit common stock for total proceeds depending on legal facts.",
      },
      {
        name: "Retained earnings",
        expression: "Ending RE = Beginning RE + net income - dividends +/- prior-period adjustments",
        explanation:
          "Stock dividends may move amounts from retained earnings to contributed capital.",
      },
    ],
    accountingRules: [
      "Treasury stock is a contra-equity account, not an asset.",
      "Cash dividends are recorded as liabilities when declared.",
      "Do not recognize gains or losses from transactions in a company's own stock in income.",
    ],
    journalEntries: [
      {
        label: "Issue common stock above par",
        debits: ["Cash"],
        credits: ["Common stock", "Additional paid-in capital"],
        note: "Credit common stock for par and APIC for excess proceeds.",
      },
      {
        label: "Purchase treasury stock using cost method",
        debits: ["Treasury stock"],
        credits: ["Cash"],
        note: "Treasury stock reduces total shareholders' equity.",
      },
    ],
    examFocus: [
      "Dividends are not expenses.",
      "Treasury stock is contra-equity.",
      "Know par, APIC, retained earnings, and AOCI roles.",
    ],
  },
  {
    topicId: "deferred-taxes-income-taxes",
    concepts: [
      "Temporary differences create future taxable or deductible amounts.",
      "Permanent differences affect the effective tax rate but do not create deferred tax accounts.",
      "Deferred tax assets require valuation allowance assessment.",
    ],
    formulas: [
      {
        name: "Deferred tax liability",
        expression: "DTL = Future taxable temporary difference x enacted tax rate",
        explanation:
          "A DTL means taxable income will be higher than book income in future periods when the difference reverses.",
      },
      {
        name: "Deferred tax asset",
        expression: "DTA = Future deductible temporary difference x enacted tax rate",
        explanation:
          "Reduce DTAs with a valuation allowance when realization is not more likely than not.",
      },
      {
        name: "Income tax expense",
        expression: "Tax expense = Current tax expense + deferred tax expense - deferred tax benefit",
        explanation:
          "Deferred tax changes reconcile tax payable to GAAP tax expense.",
      },
    ],
    accountingRules: [
      "Measure deferred taxes using enacted rates expected to apply when differences reverse.",
      "Classify deferred tax assets and liabilities as noncurrent under current U.S. GAAP.",
      "Do not record deferred taxes for permanent differences.",
    ],
    journalEntries: [
      {
        label: "Record tax provision with DTL increase",
        debits: ["Income tax expense"],
        credits: ["Income taxes payable", "Deferred tax liability"],
        note: "Use when taxable income is lower now but future taxable income will increase.",
      },
      {
        label: "Record valuation allowance",
        debits: ["Income tax expense"],
        credits: ["Valuation allowance for deferred tax asset"],
        note: "Recognize when DTA realization is not more likely than not.",
      },
    ],
    examFocus: [
      "Temporary differences create deferred taxes; permanent differences do not.",
      "Use enacted, not proposed, tax rates.",
      "Know DTA versus DTL direction.",
    ],
  },
  {
    topicId: "accounting-changes-error-corrections",
    concepts: [
      "Changes in principle are generally retrospective; changes in estimate are prospective.",
      "Changes in reporting entity are retrospective.",
      "Material errors are prior-period adjustments, not changes in estimate or principle.",
    ],
    formulas: [
      {
        name: "Prospective depreciation after estimate change",
        expression: "New depreciation = (Current carrying amount - revised salvage) / revised remaining life",
        explanation:
          "Do not restate prior depreciation for a change in estimate.",
      },
      {
        name: "Prior-period adjustment",
        expression: "Opening RE adjustment = Cumulative error effect, net of tax",
        explanation:
          "Apply to the earliest period presented when correcting material prior-period errors.",
      },
    ],
    accountingRules: [
      "Apply a change in accounting principle retrospectively unless impracticable or specific guidance says otherwise.",
      "Account for changes in estimates prospectively in current and future periods.",
      "Restate prior financial statements for material errors.",
    ],
    journalEntries: [
      {
        label: "Correct prior-period error",
        debits: ["Affected asset, liability, or retained earnings account"],
        credits: ["Affected asset, liability, or retained earnings account"],
        note: "Record the cumulative correction net of tax through opening retained earnings when prior periods are affected.",
      },
    ],
    examFocus: [
      "Estimate equals prospective.",
      "Principle usually equals retrospective.",
      "Error correction is not a voluntary accounting change.",
    ],
  },
  {
    topicId: "contingencies-and-commitments",
    concepts: [
      "Loss contingencies depend on probability and estimability.",
      "Gain contingencies are not recognized before realization.",
      "Commitments can require disclosure even when they do not create a recognized liability.",
    ],
    formulas: [
      {
        name: "Loss range accrual",
        expression: "If probable and no amount is better, accrue the low end of the range",
        explanation:
          "Disclose the range and possible additional loss.",
      },
      {
        name: "Warranty liability",
        expression: "Estimated warranty liability = Expected claim rate x covered sales or units",
        explanation:
          "Warranties commonly meet probable and estimable recognition criteria.",
      },
    ],
    accountingRules: [
      "Accrue probable and reasonably estimable losses.",
      "Disclose reasonably possible losses without accrual.",
      "Do not recognize gain contingencies until realized or realizable under the applicable guidance.",
    ],
    journalEntries: [
      {
        label: "Accrue loss contingency",
        debits: ["Loss expense"],
        credits: ["Estimated liability"],
        note: "Use only when probable and reasonably estimable.",
      },
      {
        label: "Accrue product warranty",
        debits: ["Warranty expense"],
        credits: ["Estimated warranty liability"],
        note: "Match expected warranty costs to the related sales period.",
      },
    ],
    examFocus: [
      "Probable plus estimable equals accrue.",
      "Reasonably possible equals disclose.",
      "Remote usually means no disclosure, except special cases such as guarantees.",
    ],
  },
  {
    topicId: "revenue-recognition",
    concepts: [
      "ASC 606 uses five steps: contract, performance obligations, transaction price, allocation, and recognition.",
      "Revenue is recognized when control transfers to the customer.",
      "Variable consideration is constrained to amounts not probable of significant reversal.",
    ],
    formulas: [
      {
        name: "Relative standalone selling price allocation",
        expression: "Allocated price = Transaction price x SSP of obligation / Total SSP",
        explanation:
          "Use this when a bundled contract has multiple distinct performance obligations.",
      },
      {
        name: "Input method over-time revenue",
        expression: "Revenue to date = Transaction price x costs incurred to date / total expected costs",
        explanation:
          "Use only when over-time recognition criteria are met and cost-to-cost depicts performance.",
      },
    ],
    accountingRules: [
      "Do not recognize revenue before a contract exists and collection is probable.",
      "Separate distinct goods or services into performance obligations.",
      "Recognize over time only when ASC 606 over-time criteria are satisfied; otherwise recognize at a point in time.",
    ],
    journalEntries: [
      {
        label: "Receive cash before performance",
        debits: ["Cash"],
        credits: ["Contract liability or deferred revenue"],
        note: "Recognize revenue later as performance obligations are satisfied.",
      },
      {
        label: "Recognize earned revenue",
        debits: ["Contract liability or accounts receivable"],
        credits: ["Revenue"],
        note: "Use when control transfers or service performance occurs.",
      },
    ],
    examFocus: [
      "Memorize and apply the five-step model.",
      "Separate performance obligations and allocate transaction price.",
      "Watch principal-agent and variable consideration constraints.",
    ],
  },
  {
    topicId: "lessee-accounting",
    concepts: [
      "A lease exists when the customer controls the use of an identified asset for a period of time.",
      "Most lessee leases create a right-of-use asset and lease liability.",
      "Classification affects expense pattern: finance leases separate amortization and interest; operating leases usually produce single lease cost.",
    ],
    formulas: [
      {
        name: "Lease liability",
        expression: "Lease liability = Present value of unpaid lease payments",
        explanation:
          "Use the implicit rate if readily determinable; otherwise use the lessee's incremental borrowing rate.",
      },
      {
        name: "Finance lease interest",
        expression: "Interest expense = Beginning lease liability x discount rate",
        explanation:
          "Principal reduction equals cash payment minus interest expense.",
      },
    ],
    accountingRules: [
      "Include renewal options in lease term when reasonably certain to be exercised.",
      "Classify as finance lease when ownership transfer, purchase option, major life, substantially all fair value, or specialized asset criteria are met.",
      "Short-term lease exemption can apply to leases of 12 months or less with no reasonably certain purchase option.",
    ],
    journalEntries: [
      {
        label: "Initial lessee recognition",
        debits: ["Right-of-use asset"],
        credits: ["Lease liability"],
        note: "Adjust ROU asset for initial direct costs, prepaid lease payments, incentives, and restoration obligations when applicable.",
      },
      {
        label: "Finance lease payment",
        debits: ["Interest expense", "Lease liability"],
        credits: ["Cash"],
        note: "Also record amortization of the ROU asset separately.",
      },
    ],
    examFocus: [
      "Operating leases are generally on the balance sheet under ASC 842.",
      "Classification criteria drive expense pattern.",
      "Discount rate and lease term assumptions matter.",
    ],
  },
  {
    topicId: "business-combinations",
    concepts: [
      "Business combinations use the acquisition method.",
      "The acquirer recognizes identifiable assets acquired and liabilities assumed at acquisition-date fair value.",
      "Goodwill is the excess of consideration and NCI over identifiable net assets acquired.",
    ],
    formulas: [
      {
        name: "Goodwill",
        expression:
          "Goodwill = Consideration transferred + NCI + fair value of prior interest - fair value of identifiable net assets",
        explanation:
          "If the result is negative, recognize a bargain purchase gain after reassessing measurements.",
      },
      {
        name: "Identifiable net assets",
        expression: "Identifiable net assets = FV assets acquired - FV liabilities assumed",
        explanation:
          "Use fair values, not acquiree book values, subject to GAAP exceptions.",
      },
    ],
    accountingRules: [
      "Expense acquisition-related legal, accounting, and advisory costs.",
      "Recognize contingent consideration at acquisition-date fair value when it is part of consideration transferred.",
      "Measurement-period adjustments are allowed for facts and circumstances existing at acquisition date.",
    ],
    journalEntries: [
      {
        label: "Record acquisition",
        debits: ["Identifiable assets at fair value", "Goodwill if any"],
        credits: ["Liabilities assumed at fair value", "Cash/equity consideration", "NCI if any"],
        note: "Use acquisition-date fair values.",
      },
      {
        label: "Expense acquisition costs",
        debits: ["Acquisition expense"],
        credits: ["Cash or accounts payable"],
        note: "Do not include ordinary acquisition costs in goodwill.",
      },
    ],
    examFocus: [
      "Use fair values at acquisition date.",
      "Acquisition costs are expensed.",
      "Negative goodwill is a bargain purchase gain after reassessment.",
    ],
  },
  {
    topicId: "consolidated-financial-statements",
    concepts: [
      "Consolidation presents the parent and controlled subsidiaries as one economic entity.",
      "Intercompany balances and transactions are eliminated.",
      "Noncontrolling interest represents subsidiary equity not owned by the parent.",
    ],
    formulas: [
      {
        name: "NCI share of subsidiary income",
        expression: "NCI in income = Subsidiary net income x NCI ownership percentage",
        explanation:
          "Adjust for consolidation effects when the facts require it.",
      },
      {
        name: "Unrealized inventory profit",
        expression: "Unrealized profit = Ending intercompany inventory x gross profit percentage",
        explanation:
          "Eliminate profit until inventory is sold to outsiders.",
      },
    ],
    accountingRules: [
      "Eliminate parent investment against subsidiary equity in consolidation.",
      "Eliminate intercompany receivables, payables, sales, purchases, dividends, and profit.",
      "Present NCI in equity, separate from parent shareholders' equity.",
    ],
    journalEntries: [
      {
        label: "Eliminate intercompany sale",
        debits: ["Sales"],
        credits: ["Cost of goods sold"],
        note: "Also eliminate unrealized profit in ending inventory when goods remain unsold to outsiders.",
      },
      {
        label: "Eliminate intercompany receivable/payable",
        debits: ["Accounts payable"],
        credits: ["Accounts receivable"],
        note: "Consolidated statements cannot show the group owing itself.",
      },
    ],
    examFocus: [
      "Always look for intercompany balances.",
      "NCI is equity, not a liability.",
      "Control drives consolidation.",
    ],
  },
  {
    topicId: "foreign-currency",
    concepts: [
      "Foreign currency transaction gains and losses usually affect net income.",
      "Translation of foreign financial statements depends on functional currency.",
      "CTA is reported in OCI when translating from foreign functional currency to reporting currency.",
    ],
    formulas: [
      {
        name: "Foreign transaction gain or loss",
        expression: "Gain/loss = Foreign currency amount x change in exchange rate",
        explanation:
          "Receivables gain when the foreign currency strengthens against the reporting currency; payables lose in that case.",
      },
      {
        name: "Current rate translation",
        expression: "Assets and liabilities use current rate; income statement generally uses average rate",
        explanation:
          "Equity accounts use historical rates; CTA balances the translation.",
      },
    ],
    accountingRules: [
      "Recognize transaction gains and losses in net income unless specific hedge accounting applies.",
      "Use remeasurement when the books are not in the functional currency.",
      "Report translation adjustment in OCI for foreign-currency functional currency subsidiaries.",
    ],
    journalEntries: [
      {
        label: "Record foreign currency transaction loss",
        debits: ["Foreign currency transaction loss"],
        credits: ["Accounts receivable or payable adjustment"],
        note: "Use net income for transaction gains and losses.",
      },
      {
        label: "Record CTA",
        debits: ["Other comprehensive income or cumulative translation adjustment"],
        credits: ["Translation adjustment account"],
        note: "Direction depends on rate movement and translated balances.",
      },
    ],
    examFocus: [
      "Transaction gains/losses usually go to net income.",
      "Translation adjustments can go to OCI.",
      "Functional currency determines the method.",
    ],
  },
  {
    topicId: "nonreciprocal-nonmonetary-transfers",
    concepts: [
      "A nonreciprocal transfer gives or receives value without equal direct exchange.",
      "A nonmonetary exchange swaps noncash assets and often uses fair value if commercial substance exists.",
      "Owner contributions and distributions are equity transactions, not revenue or expense.",
    ],
    formulas: [
      {
        name: "Exchange gain or loss",
        expression: "Gain/loss = Fair value of asset surrendered - carrying amount",
        explanation:
          "Use when fair value is determinable and the exchange has commercial substance.",
      },
      {
        name: "New asset measurement",
        expression: "New asset = Fair value of asset surrendered + cash paid - cash received",
        explanation:
          "If fair value is not determinable or commercial substance is absent, book value may be used.",
      },
    ],
    accountingRules: [
      "Recognize gains and losses on nonmonetary exchanges with commercial substance.",
      "Use book value when fair value cannot be determined or commercial substance is absent, subject to specific guidance.",
      "Record contributions received at fair value when recognized.",
    ],
    journalEntries: [
      {
        label: "Exchange equipment with commercial substance",
        debits: ["New equipment", "Accumulated depreciation"],
        credits: ["Old equipment", "Cash paid if any", "Gain on exchange if any"],
        note: "Record a loss instead of gain when carrying amount exceeds fair value.",
      },
      {
        label: "Receive contributed asset",
        debits: ["Asset received"],
        credits: ["Contribution revenue or contributed capital, depending on source"],
        note: "Classify based on whether the transfer is from an owner or nonowner.",
      },
    ],
    examFocus: [
      "Commercial substance is the decision point.",
      "Fair value is used when determinable and appropriate.",
      "Owner transfers are equity, not income statement items.",
    ],
  },
  {
    topicId: "research-development-software",
    concepts: [
      "R&D costs are generally expensed as incurred under U.S. GAAP.",
      "Internal-use software has stages: preliminary project, application development, and post-implementation.",
      "Qualifying application development costs for internal-use software can be capitalized.",
    ],
    formulas: [
      {
        name: "Capitalized software amortization",
        expression: "Amortization = Capitalized software cost / useful life",
        explanation:
          "Begin amortization when the software is ready for intended use.",
      },
      {
        name: "R&D expense",
        expression: "R&D expense = Research costs + development costs without capitalization exception",
        explanation:
          "Materials or equipment with alternative future use are capitalized and depreciated or expensed as consumed.",
      },
    ],
    accountingRules: [
      "Expense preliminary project stage costs for internal-use software.",
      "Capitalize qualifying application development stage costs after authorization and commitment.",
      "Expense training, maintenance, and post-implementation support costs.",
    ],
    journalEntries: [
      {
        label: "Expense R&D",
        debits: ["Research and development expense"],
        credits: ["Cash, AP, or payroll liabilities"],
        note: "Use for ordinary research and development costs without future alternative use.",
      },
      {
        label: "Capitalize internal-use software development",
        debits: ["Internal-use software asset"],
        credits: ["Cash, AP, or payroll liabilities"],
        note: "Only qualifying application development costs are capitalized.",
      },
    ],
    examFocus: [
      "Know the software stage before deciding.",
      "Training is expensed.",
      "R&D is generally expensed unless a specific exception applies.",
    ],
  },
  {
    topicId: "subsequent-events",
    concepts: [
      "Subsequent events occur after the balance sheet date but before financial statements are issued or available to be issued.",
      "Recognized subsequent events confirm conditions that existed at the balance sheet date.",
      "Nonrecognized subsequent events arise after the balance sheet date and may require disclosure.",
    ],
    formulas: [
      {
        name: "Recognition decision",
        expression: "Existing condition at balance sheet date = adjust; new condition after date = disclose if material",
        explanation:
          "The key is whether the later event provides evidence about year-end conditions.",
      },
    ],
    accountingRules: [
      "Adjust financial statements for recognized subsequent events.",
      "Disclose material nonrecognized subsequent events so statements are not misleading.",
      "Disclose the date through which subsequent events were evaluated when required.",
    ],
    journalEntries: [
      {
        label: "Customer bankruptcy confirms year-end collectibility problem",
        debits: ["Bad debt expense or allowance adjustment"],
        credits: ["Allowance for credit losses"],
        note: "Adjust if the bankruptcy provides evidence of conditions existing at year-end.",
      },
      {
        label: "Fire after year-end",
        debits: ["No year-end entry"],
        credits: ["No year-end entry"],
        note: "Disclose if material because the condition arose after the balance sheet date.",
      },
    ],
    examFocus: [
      "Existing condition equals recognized event.",
      "New condition equals disclosure if material.",
      "Know issued versus available-to-be-issued evaluation dates.",
    ],
  },
  {
    topicId: "compensation-benefits-pensions",
    concepts: [
      "Compensation costs are accrued when employees render service and the obligation is probable and estimable.",
      "Compensated absences are accrued when they vest or accumulate and payment is probable and estimable.",
      "Defined benefit pension accounting reports the funded status on the employer balance sheet.",
    ],
    formulas: [
      {
        name: "Funded status",
        expression: "Funded status = Fair value of plan assets - projected benefit obligation",
        explanation:
          "A negative funded status is a pension liability; a positive status is a pension asset subject to presentation rules.",
      },
      {
        name: "Basic pension expense components",
        expression:
          "Pension expense = Service cost + interest cost - expected return on plan assets +/- amortizations",
        explanation:
          "FAR usually tests the direction and presentation rather than advanced actuarial detail.",
      },
      {
        name: "Compensated absence accrual",
        expression: "Liability = Earned unused hours x expected pay rate",
        explanation:
          "Accrue when the rights vest or accumulate and are probable and estimable.",
      },
    ],
    accountingRules: [
      "Accrue bonuses when earned and reasonably estimable.",
      "Record defined contribution pension expense as the required contribution for the period.",
      "Recognize defined benefit funded status on the balance sheet.",
    ],
    journalEntries: [
      {
        label: "Accrue vacation",
        debits: ["Compensation expense"],
        credits: ["Accrued compensated absences"],
        note: "Use when vesting or accumulation criteria are met.",
      },
      {
        label: "Record employer defined contribution",
        debits: ["Pension expense"],
        credits: ["Cash or contributions payable"],
        note: "Defined contribution accounting is contribution-based.",
      },
    ],
    examFocus: [
      "Compensated absences have specific accrual criteria.",
      "Defined contribution is simpler than defined benefit.",
      "Funded status equals plan assets minus PBO.",
    ],
  },
  {
    topicId: "derivatives-and-hedging",
    concepts: [
      "Derivatives are recognized as assets or liabilities at fair value.",
      "Without qualifying hedge accounting, fair value changes generally go to earnings.",
      "Cash flow hedge effective gains and losses go to OCI and are reclassified when the hedged item affects earnings.",
    ],
    formulas: [
      {
        name: "Derivative fair value change",
        expression: "Gain/loss = Ending fair value - Beginning fair value",
        explanation:
          "Direction depends on whether the derivative is an asset or liability.",
      },
      {
        name: "Cash flow hedge OCI release",
        expression: "Reclassify OCI when the forecasted hedged transaction affects earnings",
        explanation:
          "This matches hedge effects with the hedged cash flow's income statement impact.",
      },
    ],
    accountingRules: [
      "Recognize all derivatives on the balance sheet at fair value.",
      "Document the hedging relationship and risk management objective at inception to qualify for hedge accounting.",
      "Fair value hedge gains and losses generally affect earnings along with the hedged item's offsetting change.",
    ],
    journalEntries: [
      {
        label: "Record derivative gain without hedge accounting",
        debits: ["Derivative asset"],
        credits: ["Gain on derivative"],
        note: "Changes go to earnings unless hedge accounting applies.",
      },
      {
        label: "Record effective cash flow hedge gain",
        debits: ["Derivative asset"],
        credits: ["Other comprehensive income"],
        note: "Reclassify from OCI when the hedged forecasted item affects earnings.",
      },
    ],
    examFocus: [
      "Derivatives are never left off balance sheet merely because no cash changed hands.",
      "Hedge documentation is required.",
      "Fair value hedge and cash flow hedge accounting differ.",
    ],
  },
];

export const studyDeepDives: StudyDeepDive[] = [
  ...baseStudyDeepDives,
  ...generatedStudyDeepDives,
];

export function getStudyDeepDive(topicId: string) {
  return studyDeepDives.find((deepDive) => deepDive.topicId === topicId);
}
