import { generatedStudyGuides } from "@/data/generatedStudyGuides";
import type { StudyGuide } from "@/types";

const baseStudyGuides: StudyGuide[] = [
  {
    topicId: "conceptual-framework-gaap-hierarchy",
    explanation: `The conceptual framework explains what financial reporting is trying to accomplish: useful information for investors, creditors, and other users. FAR questions usually test whether you can connect recognition, measurement, relevance, faithful representation, comparability, consistency, and materiality to a practical fact pattern.

The GAAP hierarchy matters when a question gives conflicting sources. Authoritative FASB Accounting Standards Codification guidance sits at the top for nongovernmental entities; nonauthoritative guidance can help only when the Codification does not address the issue directly.`,
    keyRules: [
      "General-purpose financial reporting focuses on decision-useful information about resources, claims, and changes in those resources and claims.",
      "Relevance and faithful representation are fundamental qualitative characteristics; comparability, verifiability, timeliness, and understandability enhance usefulness.",
      "For nongovernmental entities, the FASB ASC is the source of authoritative U.S. GAAP, with SEC rules also applying to SEC registrants.",
      "A treatment is recognized when it meets the definition of an element, can be measured reliably enough, and is relevant to users.",
    ],
    example: `A controller finds industry guidance that conflicts with ASC inventory guidance. The company should follow the ASC guidance because the Codification is authoritative. The industry article can support analysis only if the ASC does not address the transaction.`,
    commonPitfalls: [
      "Treating consistency as a reason to keep an accounting method that is not GAAP.",
      "Using tax rules as financial reporting rules without checking GAAP.",
      "Assuming conservative reporting means deliberately understating assets or income.",
      "Ignoring SEC guidance when the fact pattern says the entity is public.",
    ],
  },
  {
    topicId: "financial-statement-preparation",
    explanation: `Financial statement preparation questions test classification and clean articulation between statements. The balance sheet presents assets, liabilities, and equity at a point in time; the income statement reports performance over a period; comprehensive income adds other comprehensive income items that bypass net income.

For FAR, focus on current versus noncurrent classification, operating versus nonoperating items, discontinued operations, unusual or infrequent items, and the way retained earnings rolls forward from net income and dividends.`,
    keyRules: [
      "Current assets are expected to be realized in cash, sold, or consumed within one year or the operating cycle, whichever is longer.",
      "Current liabilities are obligations expected to be settled within one year or the operating cycle, unless properly refinanced on a long-term basis before issuance when GAAP allows.",
      "Discontinued operations are reported separately, net of tax, when a component has been disposed of or is held for sale and represents a strategic shift.",
      "Other comprehensive income includes items such as certain unrealized gains and losses, foreign currency translation adjustments, and pension-related amounts.",
    ],
    example: `A company reports net income of $420,000, declares common dividends of $60,000, and has a $15,000 unrealized gain on available-for-sale debt securities in OCI. Retained earnings increases by $360,000, while comprehensive income is $435,000 before tax effects if the OCI item is presented gross.`,
    commonPitfalls: [
      "Putting OCI items in retained earnings instead of accumulated other comprehensive income.",
      "Classifying long-term debt as noncurrent without checking due dates and refinancing facts.",
      "Reporting discontinued operations before confirming the disposal is a strategic shift.",
      "Mixing owner transactions, such as dividends, into net income.",
    ],
  },
  {
    topicId: "statement-of-cash-flows",
    explanation: `The statement of cash flows explains how cash changed during the period. FAR questions heavily test classification: operating activities usually come from income-statement items, investing activities involve long-lived assets and investments, and financing activities involve owners and creditors.

Under the indirect method, operating cash flow starts with net income and adjusts for noncash items and working capital changes. Under the direct method, operating cash flow shows major classes of cash receipts and cash payments.`,
    keyRules: [
      "Operating activities include cash effects of transactions that enter into net income, such as collections from customers and payments to suppliers.",
      "Investing activities include purchases and sales of property, plant, equipment, and debt or equity investments not classified as cash equivalents.",
      "Financing activities include borrowing, debt principal repayment, issuing stock, reacquiring stock, and dividend payments.",
      "Noncash investing and financing transactions are excluded from the body of the statement and disclosed separately.",
    ],
    example: `Net income is $100,000, depreciation is $15,000, accounts receivable increased $8,000, inventory decreased $5,000, and accounts payable decreased $3,000. Indirect operating cash flow is $109,000: $100,000 + $15,000 - $8,000 + $5,000 - $3,000.`,
    commonPitfalls: [
      "Adding an increase in accounts receivable instead of subtracting it under the indirect method.",
      "Classifying dividends paid as operating cash flow under U.S. GAAP; they are financing outflows.",
      "Including gains on sale of equipment in operating cash flow without removing the gain under the indirect method.",
      "Putting a noncash lease or asset acquisition directly in cash flow subtotals.",
    ],
  },
  {
    topicId: "notes-and-disclosures",
    explanation: `Notes are part of the financial statements, not optional commentary. They explain accounting policies, estimates, risks, commitments, contingencies, related-party transactions, and details that cannot fit cleanly on the face of the statements.

FAR questions often ask whether disclosure alone is enough. The answer depends on whether the item meets recognition criteria; disclosure supplements recognition but normally does not replace it.`,
    keyRules: [
      "Significant accounting policies disclose the measurement bases and methods that materially affect the statements.",
      "Major estimates and concentrations should be disclosed when they create significant risk of near-term change or vulnerability.",
      "Related-party disclosures include the nature of the relationship, transaction description, amounts, and balances when material.",
      "Disclosure does not cure a material recognition or measurement error.",
    ],
    example: `A manufacturer depends on one supplier for 80% of a key component and no alternate supplier is ready. Even if no liability exists, the concentration can require disclosure because a near-term supply interruption could materially affect operations.`,
    commonPitfalls: [
      "Assuming disclosure can replace accrual of a probable and estimable loss.",
      "Omitting the accounting policy note because the method is common in the industry.",
      "Treating immaterial related-party balances as automatically requiring lengthy disclosure.",
      "Forgetting that notes should be consistent with amounts presented on the statements.",
    ],
  },
  {
    topicId: "employee-benefit-plan-financial-statements",
    explanation: `Employee benefit plan financial statements focus on plan assets and obligations to participants, not the sponsoring employer's full business. Common FAR coverage includes defined contribution plans, defined benefit pension plans, and health and welfare benefit plans.

Plan reporting emphasizes net assets available for benefits, changes in those net assets, fair value of plan investments, benefit obligations when applicable, and participant-directed investment disclosures.`,
    keyRules: [
      "A plan statement of net assets available for benefits presents investments generally at fair value and plan obligations separately when required.",
      "The statement of changes in net assets available for benefits reports contributions, investment income, benefits paid, and administrative expenses.",
      "Defined benefit pension plan statements include actuarial present value information for accumulated plan benefits.",
      "Plan financial statements are separate from the employer's pension accounting under ASC 715.",
    ],
    example: `A 401(k) plan receives $900,000 of employee and employer contributions, earns $120,000 of investment income, pays $70,000 of benefits, and incurs $10,000 of expenses. Net assets available for benefits increase by $940,000 before any investment fair value changes not included in income.`,
    commonPitfalls: [
      "Confusing the plan's financial statements with the sponsor's pension expense calculation.",
      "Carrying plan investments at historical cost when fair value reporting is required.",
      "Ignoring benefits paid when reconciling changes in net assets.",
      "Treating participant loans as normal trade receivables of the employer.",
    ],
  },
  {
    topicId: "public-company-reporting",
    explanation: `Public-company FAR topics often center on earnings per share and segment reporting. Basic EPS uses income available to common shareholders divided by weighted-average common shares; diluted EPS includes the effect of dilutive potential common shares.

Segment reporting uses the management approach. Operating segments are based on how the chief operating decision maker reviews the business, and reportable segments are identified using quantitative tests and aggregation rules.`,
    keyRules: [
      "Basic EPS is required on the face of the income statement for public companies with common stock or potential common stock.",
      "Diluted EPS includes only securities that reduce EPS or increase loss per share.",
      "Segment reporting starts with operating segments reviewed by the chief operating decision maker.",
      "A segment may be reportable if it meets revenue, profit or loss, or asset threshold tests, subject to the 75% external revenue test.",
    ],
    example: `A company has net income of $500,000, preferred dividends of $20,000, and 120,000 weighted-average common shares. Basic EPS is $4.00: ($500,000 - $20,000) / 120,000.`,
    commonPitfalls: [
      "Including antidilutive securities in diluted EPS.",
      "Using ending shares outstanding instead of weighted-average shares.",
      "Identifying reportable segments by legal entity instead of CODM review structure.",
      "Forgetting to subtract preferred dividends when computing income available to common shareholders.",
    ],
  },
  {
    topicId: "not-for-profit-financial-statements",
    explanation: `Not-for-profit financial statements classify net assets based on donor restrictions rather than ownership equity. The two main classes are net assets without donor restrictions and net assets with donor restrictions.

FAR questions commonly test contribution timing, restriction releases, functional expense reporting, liquidity disclosures, and the difference between donor restrictions and board designations.`,
    keyRules: [
      "Contributions are generally recognized when promised, if unconditional, and measured at fair value.",
      "Donor-imposed restrictions create net assets with donor restrictions until the purpose or time restriction is satisfied.",
      "Expenses are reported by both nature and function, with program and supporting service categories.",
      "Liquidity disclosures explain availability of financial assets to meet cash needs for general expenditures within one year.",
    ],
    example: `A donor gives $50,000 on December 20, Year 1 and requires it to be used for a Year 2 literacy program. The NFP recognizes contribution revenue with donor restrictions in Year 1, then releases the restriction when the qualifying program costs are incurred.`,
    commonPitfalls: [
      "Treating board-designated net assets as donor restricted.",
      "Waiting to recognize an unconditional promise until cash is received.",
      "Reporting donor-restricted expenses as restricted expenses instead of releasing restrictions when costs are incurred.",
      "Ignoring the required analysis of expenses by nature and function.",
    ],
  },
  {
    topicId: "governmental-accounting-foundations",
    explanation: `GASB reporting uses both government-wide statements and fund financial statements. Government-wide statements use the economic resources measurement focus and accrual basis; governmental fund statements use the current financial resources measurement focus and modified accrual basis.

The first FAR hurdle is knowing the fund categories: governmental, proprietary, and fiduciary. Then identify whether the question is asking for fund-level or government-wide reporting.`,
    keyRules: [
      "Governmental funds use modified accrual and focus on current financial resources.",
      "Proprietary funds use accrual accounting and focus on economic resources.",
      "Fiduciary funds report resources held for others and are excluded from government-wide statements.",
      "Government-wide statements report governmental activities and business-type activities on the accrual basis.",
    ],
    example: `A city issues a long-term bond to finance a courthouse. In the governmental fund, the bond proceeds are reported as an other financing source. In government-wide statements, the city reports a long-term liability.`,
    commonPitfalls: [
      "Using full accrual accounting in governmental fund statements.",
      "Including fiduciary fund balances in government-wide net position.",
      "Treating an enterprise fund like a governmental fund because the owner is a government.",
      "Forgetting that capital assets usually appear in government-wide statements, not governmental funds.",
    ],
  },
  {
    topicId: "cash-and-cash-equivalents",
    explanation: `Cash includes currency, demand deposits, and other accounts available for current use. Cash equivalents are short-term, highly liquid investments that are readily convertible to known amounts of cash and so near maturity that interest-rate risk is insignificant.

FAR questions also test restricted cash and bank reconciliations. Restricted cash is not ignored; it is presented and reconciled appropriately, with disclosure of the nature of restrictions.`,
    keyRules: [
      "Cash equivalents generally have original maturities of three months or less.",
      "Bank overdrafts are usually liabilities unless offset is allowed with the same bank and legal right of offset exists.",
      "Restricted cash is included in the cash flow reconciliation when required and disclosed by nature.",
      "Outstanding checks reduce book cash in a bank reconciliation; deposits in transit increase bank cash.",
    ],
    example: `A company buys a Treasury bill on October 1 that matures December 20. Because the original maturity is less than three months, it can qualify as a cash equivalent if it is highly liquid and readily convertible to known cash.`,
    commonPitfalls: [
      "Using remaining maturity instead of original maturity for cash-equivalent classification.",
      "Netting overdrafts against positive cash accounts without a right of offset.",
      "Leaving restricted cash out of required cash flow reconciliations.",
      "Recording deposits in transit as new revenue during the bank reconciliation.",
    ],
  },
  {
    topicId: "trade-receivables",
    explanation: `Trade receivables are reported at net realizable value: the amount expected to be collected. The allowance method recognizes expected credit losses before specific accounts are written off.

FAR questions frequently ask about write-offs, recoveries, aging schedules, factoring, and pledging. The key is separating valuation of receivables from cash collection and financing transactions.`,
    keyRules: [
      "Accounts receivable are reduced by an allowance for expected uncollectible amounts.",
      "Writing off a receivable under the allowance method reduces both accounts receivable and the allowance, with no new bad debt expense at write-off.",
      "Recoveries reverse the write-off and then record the cash collection.",
      "Factoring with recourse may create a liability if the transferor retains risk.",
    ],
    example: `A company has $200,000 of receivables and estimates 4% will be uncollectible. If the allowance has a $1,000 credit balance before adjustment, bad debt expense is $7,000 so the ending allowance equals $8,000.`,
    commonPitfalls: [
      "Debiting bad debt expense again when writing off an account already covered by the allowance.",
      "Using sales percentages and receivable aging interchangeably without reading the required approach.",
      "Treating pledged receivables as sold receivables.",
      "Ignoring recourse obligations in a factoring arrangement.",
    ],
  },
  {
    topicId: "inventory",
    explanation: `Inventory includes costs necessary to acquire or produce goods and bring them to saleable condition. FAR questions commonly test what belongs in inventory, cost flow assumptions, lower of cost and net realizable value, and periodic versus perpetual systems.

Under U.S. GAAP, inventory measured using methods other than LIFO or retail inventory is generally tested at lower of cost and net realizable value. LIFO and retail inventory have their own lower-of-cost-or-market model.`,
    keyRules: [
      "Product costs include purchase price, freight-in, conversion costs, and other costs necessary to prepare inventory for sale.",
      "Selling costs, abnormal waste, and most storage costs after production are expensed.",
      "For FIFO and weighted-average inventory, write inventory down to net realizable value when NRV is below cost.",
      "LIFO conformity matters for tax use, and LIFO liquidation can distort income.",
    ],
    example: `Inventory cost is $80,000 and net realizable value is $73,000 for FIFO inventory. The company reports inventory at $73,000 and recognizes a $7,000 loss or cost of goods sold effect, depending on presentation.`,
    commonPitfalls: [
      "Capitalizing freight-out as inventory instead of selling expense.",
      "Using replacement cost as the ceiling for FIFO lower-of-cost-and-NRV questions.",
      "Ignoring goods in transit terms such as FOB shipping point and FOB destination.",
      "Reversing a U.S. GAAP inventory write-down upward in a later period.",
    ],
  },
  {
    topicId: "prepaid-expenses-and-other-assets",
    explanation: `Prepaid expenses are assets because the entity has paid for benefits that will be consumed in future periods. The accounting pattern is deferral first, then systematic expense recognition as the benefit is used.

Other assets may be current or noncurrent depending on when the benefit is expected to be realized. FAR questions usually test classification, amortization, and whether a cost creates a future economic benefit.`,
    keyRules: [
      "Prepaid costs are expensed over the period benefited.",
      "Current classification depends on use or realization within one year or the operating cycle.",
      "Costs that do not create a probable future benefit are expensed as incurred.",
      "Impairment indicators require testing when the carrying amount may not be recoverable.",
    ],
    example: `A company pays $24,000 on July 1 for a one-year insurance policy. At December 31, six months have expired, so insurance expense is $12,000 and prepaid insurance remains $12,000.`,
    commonPitfalls: [
      "Expensing an annual policy entirely when paid under accrual accounting.",
      "Classifying all prepaids as current without checking the benefit period.",
      "Capitalizing routine training or start-up costs without a recognized asset.",
      "Forgetting to adjust prepaids at period end.",
    ],
  },
  {
    topicId: "property-plant-equipment",
    explanation: `Property, plant, and equipment is initially measured at cost, including costs necessary to acquire the asset and prepare it for intended use. After acquisition, costs are capitalized only when they extend useful life, increase capacity, or improve efficiency beyond ordinary repairs.

Depreciation allocates depreciable cost over useful life. FAR commonly tests straight-line, units-of-production, double-declining balance, componentization concepts, impairment, and disposal gains or losses.`,
    keyRules: [
      "Depreciable base is cost minus estimated salvage value, except accelerated methods may apply rates to book value.",
      "Ordinary repairs and maintenance are expensed; betterments and major replacements are capitalized.",
      "Long-lived assets held and used are tested for recoverability before measuring impairment.",
      "A disposal gain or loss equals proceeds minus carrying amount at the disposal date.",
    ],
    example: `Equipment costs $100,000, has $10,000 salvage value, and a five-year life. Straight-line depreciation is $18,000 per year: ($100,000 - $10,000) / 5.`,
    commonPitfalls: [
      "Including salvage value in straight-line depreciable base.",
      "Capitalizing routine repairs because they are large in dollar amount.",
      "Forgetting partial-year depreciation before recording a sale.",
      "Measuring impairment before first testing recoverability for assets held and used.",
    ],
  },
  {
    topicId: "finite-lived-intangible-assets",
    explanation: `Finite-lived intangible assets are identifiable nonphysical assets that provide benefits over a limited period. Purchased finite-lived intangibles are recognized at cost and amortized over useful life; many internally generated intangibles are expensed unless specific GAAP permits capitalization.

FAR questions test amortization, legal life versus useful life, impairment, and the distinction between finite-lived intangibles, indefinite-lived intangibles, and goodwill.`,
    keyRules: [
      "Finite-lived intangible assets are amortized over the shorter of useful life or legal life when legal rights limit use.",
      "Straight-line amortization is used unless another pattern better reflects consumption of benefits.",
      "Internally generated goodwill is not recognized.",
      "Finite-lived intangibles are reviewed for impairment when events or changes in circumstances indicate possible nonrecoverability.",
    ],
    example: `A company buys a customer list for $60,000 and expects to use it for six years, even though no legal expiration exists. Annual straight-line amortization is $10,000.`,
    commonPitfalls: [
      "Amortizing an indefinite-lived intangible simply because it has been held for several years.",
      "Recognizing internally generated goodwill as an asset.",
      "Using legal life when the expected useful life is shorter.",
      "Ignoring impairment indicators after amortization begins.",
    ],
  },
  {
    topicId: "payables-and-accrued-liabilities",
    explanation: `Payables and accrued liabilities arise when an obligating event has occurred before payment. Accrual accounting records expenses and liabilities in the period incurred, not merely when cash is paid.

FAR questions often use unpaid utilities, wages, interest, payroll taxes, warranty estimates, and vendor invoices received after year-end. The best answer usually identifies the period that received the goods or services.`,
    keyRules: [
      "Accounts payable are recognized when goods or services are received and the entity has an obligation to pay.",
      "Accrued liabilities are recorded for expenses incurred but not yet billed or paid.",
      "Short-term obligations are current liabilities unless specific refinancing criteria support noncurrent classification.",
      "Estimated liabilities require accrual when the obligation is probable and reasonably estimable.",
    ],
    example: `Employees earn $18,000 of wages in the last week of December, paid January 5. The company records wage expense and accrued wages payable of $18,000 at December 31.`,
    commonPitfalls: [
      "Waiting for an invoice before accruing a known year-end liability.",
      "Recording payments after year-end as current-year expense without checking when the obligation arose.",
      "Classifying a short-term payable as noncurrent based only on management intent.",
      "Mixing probable contingency rules with normal accrued expense obligations.",
    ],
  },
  {
    topicId: "long-term-debt",
    explanation: `Long-term debt is generally reported at amortized cost, reflecting principal adjusted for unamortized discounts, premiums, and issuance costs. The effective interest method is the default FAR model for recognizing interest expense.

Debt questions often involve bond issuance, coupon payments, amortization, extinguishment, troubled debt modifications, and debt covenant ratios. Keep cash interest separate from interest expense.`,
    keyRules: [
      "A bond issued at a discount has interest expense greater than cash interest; a premium has interest expense less than cash interest.",
      "Debt issuance costs are generally presented as a direct deduction from the related debt liability.",
      "A debt extinguishment gain or loss compares reacquisition price with net carrying amount.",
      "Covenant calculations should follow the definitions in the debt agreement, not a generic ratio shortcut.",
    ],
    example: `A bond carrying amount is $960,000, the stated cash interest is $50,000, and the effective interest expense is $57,600. The discount amortization is $7,600 and the carrying amount increases to $967,600.`,
    commonPitfalls: [
      "Using stated rate instead of market rate for interest expense after issuance at a discount or premium.",
      "Reporting debt issuance costs as a separate asset for ordinary term debt.",
      "Ignoring unamortized discount or premium when computing an extinguishment gain or loss.",
      "Classifying covenant violations without checking waiver timing and terms.",
    ],
  },
  {
    topicId: "equity-accounts",
    explanation: `Equity accounts report owners' residual interest after liabilities. Corporations commonly present common stock, preferred stock, additional paid-in capital, retained earnings, treasury stock, and accumulated other comprehensive income.

FAR questions frequently test stock issuance, dividends, stock splits, treasury stock transactions, retained earnings corrections, and preferred stock features.`,
    keyRules: [
      "Stock issued for cash increases contributed capital; par value goes to the stock account and excess goes to additional paid-in capital.",
      "Cash dividends reduce retained earnings when declared, not when paid.",
      "Treasury stock is a contra-equity account, not an asset.",
      "Stock splits change shares and par value but do not change total equity.",
    ],
    example: `A corporation issues 10,000 shares of $1 par common stock for $14 per share. Common stock increases $10,000 and additional paid-in capital increases $130,000.`,
    commonPitfalls: [
      "Recording treasury shares as investments or assets.",
      "Recognizing dividend expense for dividends to owners.",
      "Changing retained earnings for a stock split with no distribution of value.",
      "Ignoring preferred dividends when computing income available to common shareholders.",
    ],
  },
  {
    topicId: "deferred-taxes-income-taxes",
    explanation: `Income tax accounting separates taxes currently payable from deferred tax effects caused by temporary differences. Temporary differences create future taxable or deductible amounts when the financial reporting basis and tax basis of assets or liabilities differ.

Deferred tax liabilities usually arise from future taxable amounts; deferred tax assets arise from future deductions or loss/credit carryforwards. Valuation allowances reduce deferred tax assets when realization is not more likely than not.`,
    keyRules: [
      "Deferred taxes are measured using enacted tax rates expected to apply when temporary differences reverse.",
      "A deferred tax liability reflects future taxable amounts; a deferred tax asset reflects future deductible amounts.",
      "Permanent differences affect the effective tax rate but do not create deferred tax assets or liabilities.",
      "A valuation allowance is recognized when it is more likely than not that some or all of a deferred tax asset will not be realized.",
    ],
    example: `Book depreciation exceeds tax depreciation by $40,000 in Year 1, creating future taxable income. At a 25% enacted tax rate, the company records a $10,000 deferred tax liability.`,
    commonPitfalls: [
      "Creating deferred taxes for permanent differences such as municipal bond interest.",
      "Using a proposed tax rate that has not been enacted.",
      "Classifying deferred taxes based on the related asset or liability under current U.S. GAAP instead of presenting them as noncurrent.",
      "Forgetting valuation allowance assessment for deferred tax assets.",
    ],
  },
  {
    topicId: "accounting-changes-error-corrections",
    explanation: `Accounting changes are not all handled the same way. A change in accounting principle is usually retrospective, a change in estimate is prospective, and a change in reporting entity is retrospective. Material error corrections are prior-period adjustments.

FAR questions often try to blur the line between estimate and principle. If new information changes an expected amount or useful life, think estimate. If the entity switches from one acceptable method to another, think principle.`,
    keyRules: [
      "Changes in accounting principle are generally applied retrospectively unless impracticable or specifically treated prospectively.",
      "Changes in accounting estimate are accounted for prospectively in current and future periods.",
      "Changes in reporting entity are applied retrospectively to show all periods on the new basis.",
      "Material prior-period errors are corrected by restating prior statements and adjusting opening retained earnings for the earliest period presented.",
    ],
    example: `A machine's useful life is revised from 10 years to 8 years because of new usage information. The company does not restate prior depreciation; it depreciates the remaining book value prospectively over the revised remaining life.`,
    commonPitfalls: [
      "Restating prior periods for a change in estimate.",
      "Treating a correction of a mathematical error as a change in principle.",
      "Calling a switch to a preferable accounting method an error when the old method was acceptable.",
      "Ignoring tax effects in prior-period adjustments.",
    ],
  },
  {
    topicId: "contingencies-and-commitments",
    explanation: `Loss contingencies are recognized when a future event will confirm a loss from a condition existing at the balance sheet date, and the loss is both probable and reasonably estimable. If only reasonably possible, disclosure is usually required; if remote, disclosure is generally not required except for certain guarantees.

Gain contingencies are treated more conservatively. They are generally not recognized before realization because doing so could overstate income.`,
    keyRules: [
      "Accrue a loss contingency when loss is probable and reasonably estimable.",
      "If a probable loss is a range and no amount is better, accrue the low end of the range and disclose the range.",
      "Reasonably possible losses are disclosed but not accrued.",
      "Gain contingencies are disclosed only when realization is probable enough to avoid misleading users, but they are not recognized before realization.",
    ],
    example: `Counsel says a lawsuit loss is probable and estimates a range of $300,000 to $500,000 with no best estimate. The company accrues $300,000 and discloses the exposure to additional loss.`,
    commonPitfalls: [
      "Accruing reasonably possible losses.",
      "Recording expected insurance recovery before it meets recognition criteria.",
      "Recognizing gain contingencies because management believes collection is likely.",
      "Ignoring commitments that require disclosure even when no liability is recognized.",
    ],
  },
  {
    topicId: "revenue-recognition",
    explanation: `ASC 606 uses a five-step model: identify the contract, identify performance obligations, determine transaction price, allocate the price, and recognize revenue when or as obligations are satisfied. The model focuses on transfer of control to the customer.

FAR questions often test multiple performance obligations, variable consideration, significant financing components, principal-agent issues, contract modifications, and over-time recognition criteria.`,
    keyRules: [
      "A contract exists when approval, rights, payment terms, commercial substance, and probable collection are present.",
      "Distinct goods or services are separate performance obligations.",
      "Variable consideration is included only to the extent it is probable that a significant reversal will not occur.",
      "Revenue is recognized over time only if ASC 606 over-time criteria are met; otherwise, recognize at a point in time.",
    ],
    example: `A vendor sells equipment and a separate two-year service plan for one bundled price. If both are distinct, the vendor allocates the transaction price based on relative standalone selling prices and recognizes equipment revenue at transfer and service revenue over the service period.`,
    commonPitfalls: [
      "Recognizing all cash received as revenue before performance obligations are satisfied.",
      "Ignoring material rights in customer options.",
      "Treating shipping or service promises as immaterial without checking whether they are distinct.",
      "Including unconstrained variable consideration in the transaction price.",
    ],
  },
  {
    topicId: "lessee-accounting",
    explanation: `ASC 842 generally puts leases on the lessee's balance sheet through a right-of-use asset and lease liability. Classification still matters because finance leases and operating leases have different expense patterns.

FAR questions test lease identification, lease term, discount rate, initial measurement, classification criteria, and subsequent recognition. Short-term lease exceptions may apply if the lease term is 12 months or less and no purchase option is reasonably certain to be exercised.`,
    keyRules: [
      "A lease conveys the right to control the use of an identified asset for a period of time in exchange for consideration.",
      "The lease liability is measured at the present value of lease payments not yet paid.",
      "Finance lease classification applies when criteria such as transfer of ownership, reasonably certain purchase option, major part of economic life, substantially all fair value, or specialized nature are met.",
      "Operating leases generally recognize a single lease cost, while finance leases recognize interest expense and amortization separately.",
    ],
    example: `A lessee signs a five-year equipment lease and is reasonably certain to exercise a bargain purchase option. The lease is classified as a finance lease because the purchase option criterion is met.`,
    commonPitfalls: [
      "Leaving operating leases completely off the balance sheet.",
      "Using the stated rate when the implicit rate is readily determinable and lower facts support its use.",
      "Ignoring renewal options that are reasonably certain to be exercised.",
      "Confusing lessor sales-type classification with lessee finance classification details.",
    ],
  },
  {
    topicId: "business-combinations",
    explanation: `Business combinations are accounted for using the acquisition method. The acquirer recognizes identifiable assets acquired and liabilities assumed at acquisition-date fair values, recognizes noncontrolling interest when applicable, and records goodwill or a bargain purchase gain.

Introductory FAR coverage usually avoids advanced valuation but expects you to know what is included in consideration transferred, what is expensed, and how measurement-period adjustments work.`,
    keyRules: [
      "Identify the acquirer and acquisition date before measuring the combination.",
      "Recognize identifiable assets acquired and liabilities assumed at acquisition-date fair value, with limited exceptions.",
      "Goodwill equals consideration transferred plus noncontrolling interest and previously held interest, less fair value of identifiable net assets acquired.",
      "Acquisition-related costs such as legal and advisory fees are expensed, not included in consideration transferred.",
    ],
    example: `An acquirer pays $1,200,000 for a business with identifiable assets of $1,500,000 and liabilities of $500,000. Goodwill is $200,000 because consideration of $1,200,000 exceeds identifiable net assets of $1,000,000.`,
    commonPitfalls: [
      "Capitalizing acquisition-related professional fees as part of goodwill.",
      "Measuring acquired assets at the acquiree's book values.",
      "Recording bargain purchase gains as negative goodwill.",
      "Ignoring contingent consideration that meets the definition of consideration transferred.",
    ],
  },
  {
    topicId: "consolidated-financial-statements",
    explanation: `Consolidated statements present a parent and controlled subsidiaries as one economic entity. The consolidation process eliminates the parent's investment account, subsidiary equity, and intercompany transactions and balances.

FAR commonly tests acquisition-date eliminations, noncontrolling interest, intercompany inventory profits, intercompany debt, and dividends between consolidated entities.`,
    keyRules: [
      "Consolidation is generally required when a parent controls a subsidiary.",
      "Intercompany receivables, payables, sales, purchases, dividends, and profits are eliminated in consolidation.",
      "Noncontrolling interest represents the portion of subsidiary net assets and income not owned by the parent.",
      "Unrealized intercompany profit in ending inventory is deferred until the inventory is sold to outsiders.",
    ],
    example: `Parent sells inventory to Subsidiary for $100,000 with a $20,000 profit, and Subsidiary still holds the goods at year-end. Consolidation eliminates the intercompany sale and defers the $20,000 unrealized profit from ending inventory.`,
    commonPitfalls: [
      "Leaving intercompany balances in consolidated totals.",
      "Treating consolidated statements as if the parent sold goods to an outside customer.",
      "Ignoring noncontrolling interest when ownership is less than 100%.",
      "Eliminating only the balance sheet effect of intercompany inventory profit and not the income effect.",
    ],
  },
  {
    topicId: "foreign-currency",
    explanation: `Foreign currency accounting separates transactions denominated in a foreign currency from translation of foreign-entity financial statements. Transaction gains and losses usually affect net income when exchange rates change before settlement.

Translation depends on functional currency. When the foreign currency is the functional currency, the current-rate method generally sends translation adjustments to OCI as cumulative translation adjustment.`,
    keyRules: [
      "Foreign currency transaction gains and losses are generally recognized in net income.",
      "Remeasurement into the functional currency uses temporal-method concepts and remeasurement gains or losses go to net income.",
      "Translation from functional currency to reporting currency generally uses current rates for assets and liabilities and records CTA in OCI.",
      "The functional currency is the currency of the primary economic environment in which the entity operates.",
    ],
    example: `A U.S. company records a euro receivable when 1 euro equals $1.10. At year-end, before collection, 1 euro equals $1.15. The company recognizes a transaction gain in net income because the dollar value of the receivable increased.`,
    commonPitfalls: [
      "Putting foreign currency transaction gains in OCI by default.",
      "Using the current-rate method when the foreign subsidiary's functional currency is the U.S. dollar.",
      "Translating equity accounts at current exchange rates.",
      "Ignoring rate changes between transaction date and settlement date.",
    ],
  },
  {
    topicId: "nonreciprocal-nonmonetary-transfers",
    explanation: `Nonreciprocal transfers involve giving or receiving value without directly receiving or giving equal value in exchange. Nonmonetary exchanges involve assets exchanged for other nonmonetary assets, often requiring fair value measurement when commercial substance exists.

FAR questions focus on whether the exchange has commercial substance, whether fair value is determinable, and whether the transfer resembles a contribution, distribution, or exchange transaction.`,
    keyRules: [
      "Nonmonetary exchanges with commercial substance are generally measured at fair value, recognizing gains or losses.",
      "If fair value is not determinable or commercial substance is absent, book value may be used and gain recognition may be limited.",
      "Nonreciprocal transfers to owners are distributions, not expenses.",
      "Contributions received are measured at fair value when recognized, subject to donor restriction rules for NFPs.",
    ],
    example: `A company exchanges old equipment with a carrying amount of $40,000 plus $10,000 cash for new equipment with a fair value of $70,000, and the exchange has commercial substance. The new asset is measured at fair value and a gain is recognized based on the old asset's fair value less carrying amount.`,
    commonPitfalls: [
      "Automatically recording every nonmonetary exchange at book value.",
      "Recognizing revenue for owner contributions.",
      "Ignoring commercial substance in exchange transactions.",
      "Treating a donation to charity as an asset exchange with equal consideration.",
    ],
  },
  {
    topicId: "research-development-software",
    explanation: `Research and development costs are generally expensed as incurred under U.S. GAAP, with specific exceptions such as materials or equipment with alternative future use. Internal-use software has staged accounting that can allow capitalization after the preliminary project stage.

FAR commonly tests whether a software cost is preliminary project stage, application development stage, or post-implementation operation stage.`,
    keyRules: [
      "R&D costs are generally expensed as incurred unless a specific asset has alternative future use.",
      "Internal-use software costs are expensed during the preliminary project stage.",
      "Certain application development costs for internal-use software are capitalized.",
      "Training and maintenance costs after implementation are generally expensed.",
    ],
    example: `A company spends $30,000 evaluating vendors, $180,000 coding internal-use software after authorization, and $20,000 training employees. The evaluation and training are expensed; qualifying application development coding costs are capitalized.`,
    commonPitfalls: [
      "Capitalizing all software costs once management likes the project.",
      "Expensing qualifying application development costs for internal-use software.",
      "Capitalizing training costs because they relate to new software.",
      "Applying internal-use software rules to software to be sold without checking the fact pattern.",
    ],
  },
  {
    topicId: "subsequent-events",
    explanation: `Subsequent events occur after the balance sheet date but before financial statements are issued or available to be issued. Recognized subsequent events provide evidence about conditions that existed at the balance sheet date; nonrecognized events relate to conditions that arose after that date.

FAR questions often test lawsuits, bankrupt customers, casualty losses, debt issuances, stock sales, and the required disclosure of the evaluation date.`,
    keyRules: [
      "Recognized subsequent events adjust the financial statements because they confirm conditions existing at the balance sheet date.",
      "Nonrecognized subsequent events are disclosed if necessary to keep statements from being misleading.",
      "Entities disclose the date through which subsequent events were evaluated and whether that date is issuance or availability date when required.",
      "Reissued statements are generally not updated for events after original issuance unless revision is needed.",
    ],
    example: `A customer files for bankruptcy on January 20 because of financial problems that existed at December 31. If the receivable was outstanding at year-end, the bankruptcy provides evidence about collectibility at the balance sheet date and may require adjustment.`,
    commonPitfalls: [
      "Adjusting year-end statements for a casualty that occurred after year-end.",
      "Ignoring customer bankruptcy facts that reveal year-end impairment.",
      "Treating all subsequent events as disclosures only.",
      "Omitting the subsequent-event evaluation date disclosure.",
    ],
  },
  {
    topicId: "compensation-benefits-pensions",
    explanation: `Compensation and benefits include wages, bonuses, compensated absences, share-based payments, pensions, and other postretirement benefits. FAR tests when an employee earns a benefit and whether the employer has a present obligation.

For defined benefit pensions, focus on funded status, pension expense components, actuarial gains and losses, prior service cost, and amounts reported in OCI. The exam usually stays at a foundational recognition and presentation level.`,
    keyRules: [
      "Compensated absences are accrued when attributable to services already rendered, vest or accumulate, payment is probable, and amount is reasonably estimable.",
      "Bonuses are accrued when earned under the plan and reasonably estimable.",
      "Defined benefit funded status equals fair value of plan assets minus projected benefit obligation.",
      "Certain pension gains, losses, and prior service cost are initially recorded in OCI and amortized when required.",
    ],
    example: `Employees earn vacation that carries forward and is probable of payment. If $45,000 of vacation is earned by December 31 but not used, the employer records compensation expense and a liability of $45,000.`,
    commonPitfalls: [
      "Waiting to accrue vacation until employees take time off.",
      "Confusing defined contribution expense with defined benefit pension expense.",
      "Reporting pension plan assets and PBO separately on the employer balance sheet instead of funded status.",
      "Ignoring vesting or accumulation criteria for compensated absences.",
    ],
  },
  {
    topicId: "derivatives-and-hedging",
    explanation: `Derivatives are recognized as assets or liabilities at fair value. Hedge accounting can change where gains and losses are reported, but only when strict documentation and effectiveness requirements are met.

FAR coverage is basic: know fair value hedges, cash flow hedges, and the default treatment when hedge accounting does not qualify. Most distractors try to defer derivative losses without valid hedge accounting.`,
    keyRules: [
      "Derivative instruments are reported on the balance sheet at fair value.",
      "Changes in fair value generally go to earnings unless qualifying hedge accounting applies.",
      "Fair value hedge gains and losses on both hedging instrument and hedged item are recognized in earnings.",
      "Effective portions of qualifying cash flow hedge gains and losses are reported in OCI and reclassified when the hedged item affects earnings.",
    ],
    example: `A company enters a qualifying cash flow hedge of forecasted variable-rate interest payments. The effective portion of the derivative gain is reported in OCI and later reclassified to earnings when the hedged interest payments affect income.`,
    commonPitfalls: [
      "Leaving derivatives off the balance sheet because no cash was paid at inception.",
      "Using hedge accounting without contemporaneous documentation.",
      "Putting all derivative gains and losses in OCI.",
      "Confusing fair value hedge accounting with cash flow hedge accounting.",
    ],
  },
];

export const studyGuides: StudyGuide[] = [
  ...baseStudyGuides,
  ...generatedStudyGuides,
];

export function getStudyGuide(topicId: string) {
  return studyGuides.find((guide) => guide.topicId === topicId);
}
