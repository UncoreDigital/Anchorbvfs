// GENERATED FILE — DO NOT EDIT.
// Copy of src/lib/clientForm/forms/general.ts, regenerated with:
//   npm run sync:client-form-schema

// ============================================================================
// Company Informational Questionnaire (General Sector) — form definition.
// ----------------------------------------------------------------------------
// Transcribed from:
//   docs/Anchor BVFS_General Sector_Questionnaire_WITH COVID 19 Related
//   Questions.pdf
// Section letters (A–J) and question numbers match that document so answers can
// be read side by side with the original.
//
// Shared with the Edge Function — see the header of ../schema.ts. `key` values
// are the storage keys inside `client_form_submissions.data`: renaming a key
// orphans the answers already saved under the old name, so add a new field and
// bump `schemaVersion` instead of silently reusing a key.
// ============================================================================

import {
  YES_NO,
  defineForm,
  question,
  shortField,
  type SectionDef,
} from "../schema.ts";

const SECTIONS: SectionDef[] = [
  {
    letter: "A",
    id: "personal",
    title: "Personal Information",
    fields: [
      shortField("a_name", "Name of person completing the Questionnaire", {
        required: true,
      }),
      {
        key: "a_email",
        label: "Email address",
        type: "email",
        required: true,
        maxLength: 200,
        colSpan: 1,
      },
      {
        key: "a_phone",
        label: "Phone",
        type: "tel",
        required: true,
        maxLength: 40,
        colSpan: 1,
      },
      shortField("a_relationship", "Relationship with the Company", {
        required: true,
      }),
    ],
  },

  {
    letter: "B",
    id: "company",
    title: "Company Background",
    fields: [
      shortField("b_legal_name", "Company's legal name"),
      shortField(
        "b_entity_type",
        "Type of entity (corporation, partnership, proprietorship)",
      ),
      shortField("b_date_formed", "Date of incorporation or formation", {
        placeholder: "e.g. 14 March 1998",
      }),
      shortField(
        "b_state_incorporated",
        "State incorporated (Corporations only)",
      ),
      shortField("b_shares_authorized", "Number of common shares authorized"),
      shortField("b_par_value", "Par value"),
      shortField(
        "b_shares_outstanding",
        "Number of shares issued and outstanding",
      ),
      shortField("b_treasury_shares", "Number of treasury shares"),
      question(
        "b1_other_stock",
        "1. If there are other types of stock, please briefly describe them below.",
      ),
      {
        key: "b2_owners",
        label:
          "2. List the major stockholders, partners, or owners of the company and their percentage of ownership or number of shares owned.",
        type: "table",
        colSpan: 2,
        initialRows: 3,
        columns: [
          { key: "name", label: "Name", width: 2 },
          { key: "ownership_pct", label: "% Ownership", width: 1 },
          { key: "shares", label: "Number of Shares Owned", width: 1 },
        ],
      },
      {
        key: "b3_related_parties",
        label:
          "3. List all known related parties (subsidiaries, affiliates, or relatives) that the company does business with.",
        type: "table",
        colSpan: 2,
        initialRows: 3,
        columns: [
          { key: "name", label: "Name", width: 1 },
          { key: "relationship", label: "Relationship", width: 1 },
        ],
      },
      {
        key: "b4_locations",
        label:
          "4. List each location maintained by the company and the primary activity at each location such as executive office, plant, sales office, etc.",
        type: "table",
        colSpan: 2,
        initialRows: 3,
        columns: [
          { key: "location", label: "Location", width: 1 },
          { key: "activity", label: "Activity", width: 1 },
        ],
      },
      question(
        "b5_evolution",
        "5. As applicable, discuss the evolution of (a) product lines, (b) customer base, (c) locations, (d) marketing activities, (e) distribution methods, (f) employees, (g) acquisitions, and (h) ownership.",
        { rows: 6 },
      ),
      question(
        "b6_key_dates",
        "6. Please list other key dates or events in the company's history.",
      ),
    ],
  },

  {
    letter: "C",
    id: "products",
    title: "Products or Services",
    fields: [
      question(
        "c1_description",
        "1. Provide a description of the company's primary line of business as well as other products and/or services.",
        { rows: 5 },
      ),
      question("c2_how_used", "2. How are the products or services used?"),
      question("c3_customer_base", "3. Describe the company's customer base."),
      {
        key: "c4_sales_breakdown",
        label: "4. Breakdown of sales and gross profit by product line:",
        type: "table",
        colSpan: 2,
        initialRows: 4,
        columns: [
          { key: "product", label: "Product", width: 2 },
          { key: "pct_of_sales", label: "% of Sales", width: 1 },
          {
            key: "gross_profit",
            label: "Gross Profit (exclude domestic shipping)",
            width: 1,
          },
        ],
      },
      question(
        "c5_cyclical",
        "5. Are sales cyclical? Do they exhibit seasonality? What economic factors (inflation, interest rates, etc.) affect sales?",
      ),
      question(
        "c6_technology_trends",
        "6. Discuss any industry technology trends. What trends may affect sales?",
      ),
    ],
  },

  {
    letter: "D",
    id: "marketing",
    title: "Marketing and Distribution",
    fields: [
      question(
        "d1_market_share",
        "1. What is the company's market share? How fragmented is the market? Is the market growing or shrinking?",
      ),
      question(
        "d2_distribution_channels",
        "2. What distribution channels does the company use (direct sales, distributors, retailers, Internet, etc.)? How successful are they?",
      ),
      question(
        "d3_sales_force_compensation",
        "3. How are members of your sales force compensated?",
      ),
      question(
        "d4_market_area",
        "4. What is the market area and what determines its size? How important are freight costs?",
      ),
      question(
        "d5_customer_concentration",
        "5. Are sales concentrated in a few customers? What percentage of total sales are made to the five largest customers?",
      ),
      question(
        "d6_customer_loyalty",
        "6. How loyal are customers, that is, do they tend to buy from the same company or switch? How does pricing affect customer loyalty?",
      ),
      question(
        "d7_bids",
        "7. If applicable, what percent of sales are obtained from bids? Is price the only factor considered by the potential customer in awarding the job? If not, what other factors are considered?",
      ),
      question(
        "d8_government_sales",
        "8. Does the company sell to the federal, state, or local government or government agencies? Are those sales likely to increase or decrease?",
      ),
      question(
        "d9_key_selling_feature",
        "9. What is the key selling feature — product, price, service, brand name, packaging, etc.?",
      ),
      question(
        "d10_promotion",
        "10. What type of promotion and advertising methods does the company use?",
      ),
    ],
  },

  {
    letter: "E",
    id: "competition",
    title: "Competition",
    fields: [
      question(
        "e1_major_competitors",
        "1. Who are the company's major competitors? Where are they located? How big are they? What is their market share? How diversified are they? (Identify those competitors, if any, that are publicly held.)",
        { rows: 5 },
      ),
      question(
        "e2_comparison",
        "2. How does the company compare in size and market share to its competitors?",
      ),
      question(
        "e3_barriers_to_entry",
        "3. How easy is it to enter the industry? What are the barriers to entry?",
      ),
      question(
        "e4_strengths_weaknesses",
        "4. What are the company's competitive strengths and weaknesses?",
      ),
    ],
  },

  {
    letter: "F",
    id: "operations",
    title: "Operations",
    fields: [
      question(
        "f1_organization_structure",
        "1. Describe the company's organization structure. (Attach organization chart, if available.)",
      ),
      question(
        "f2_facilities",
        "2. How old are the company's facilities? Where are they located relative to the primary markets?",
      ),
      question(
        "f3_process",
        "3. Describe the manufacturing or service process. Are any of the methods or equipment proprietary?",
      ),
      question(
        "f4_capacity",
        "4. What is plant capacity relative to current operating levels? How many shifts and days per week does the company operate? Might sales be constrained by inadequate capacity? Is there excess capacity or excessive fixed overhead costs?",
        { rows: 5 },
      ),
      question(
        "f5_owned_or_leased",
        "5. Are buildings and machinery owned or leased? If leased, are the leases renewable and on what terms?",
      ),
      question(
        "f6_equipment_condition",
        "6. What is the overall condition of the company's equipment, including its business information systems? Is there any inefficient or obsolete equipment? When is the machinery likely to be replaced? What is the likelihood of major repairs?",
        { rows: 5 },
      ),
      question(
        "f7_capital_labor_intensity",
        "7. How capital-intensive is the company? How labor-intensive?",
      ),
      question(
        "f8_employee_relations",
        "8. Briefly describe past and current employee relations (that is, contentious, harmonious, strikes, etc.). Also discuss employee turnover and indicate whether any of the employees are unionized.",
        { rows: 5 },
      ),
      question(
        "f9_labor_market",
        "9. Discuss the current labor market. How easy is it to attract qualified employees?",
      ),
      question(
        "f10_contractors",
        "10. How extensively are independent contractors used?",
      ),
      question(
        "f11_suppliers",
        "11. Discuss key suppliers. Are any suppliers the sole source? Have there been any major problems in getting raw materials or inventories? Are there long lead times to get the purchased goods?",
        { rows: 5 },
      ),
      question(
        "f12_regulation",
        "12. Discuss the effects of any federal or state regulation or subsidies on the company's operations.",
      ),
    ],
  },

  {
    letter: "G",
    id: "management",
    title: "Management",
    fields: [
      {
        key: "g1_key_management",
        label: "1. Please list key members of company management below.",
        type: "table",
        colSpan: 2,
        initialRows: 4,
        columns: [
          { key: "name", label: "Name", width: 1 },
          { key: "title", label: "Title", width: 1 },
        ],
      },
      question(
        "g2_officers",
        "2. Discuss the company's officers (age, health, education, experience, and current duties).",
        { rows: 5 },
      ),
      question(
        "g3_management_turnover",
        "3. Discuss any turnover in key members of management over the last 5 years.",
      ),
      question(
        "g4_compensation_basis",
        "4. Discuss basis of compensation. Also, describe employee benefits (insurance, stock options, profit sharing, etc.).",
      ),
      question(
        "g5_employment_contracts",
        "5. Discuss any employment contracts and, if applicable, non-compete agreements that will expire in the next five years.",
      ),
      question(
        "g6_officer_replacement",
        "6. How easily can officers be replaced (i.e., is there one or a few key officers on which the success of the company depends that cannot be easily replaced)?",
      ),
      question(
        "g7_board",
        "7. Who is on the board of directors and how active is the board in governing company activities?",
      ),
      {
        key: "g8_favored_employees",
        label:
          "8. Does the Company employ any relatives or favored people who receive compensation from the business without working, or who are at a level of compensation greater than what you would pay an unrelated/unfavored worker?",
        type: "radio",
        options: YES_NO,
        colSpan: 2,
      },
      question(
        "g8_favored_employees_detail",
        "If yes, please state the name, date hired, earnings, fringe benefits, number of hours typically worked per week, and an estimate of the amount they are paid in excess of the amount you would pay an arm's length employee to do the same job.",
        { rows: 5, showWhen: { key: "g8_favored_employees", in: ["yes"] } },
      ),
      {
        key: "g9_owner_benefits",
        label:
          "9. An important step in valuing a closely held entity is to normalize the stream of historical Income Statement by adding back all the expenses which are personal in nature or not related to the operations of the firm. What benefits (company car, company health insurance, your share of 401k, conventions, etc.) and the dollar value of them have you, your partners or family members been taking?",
        type: "table",
        colSpan: 2,
        initialRows: 4,
        columns: [
          { key: "benefit", label: "Benefit (descriptor)", width: 2 },
          { key: "current_year", label: "Current Year", width: 1 },
          { key: "last_year", label: "Last Year", width: 1 },
          { key: "prior_year_1", label: "Prior Year", width: 1 },
          { key: "prior_year_2", label: "Prior Year", width: 1 },
        ],
      },
    ],
  },

  {
    letter: "H",
    id: "financial",
    title: "Financial",
    fields: [
      question(
        "h1_unusual_matters",
        "1. Briefly describe any unusual matters that may require special consideration during the valuation.",
      ),
      question(
        "h2_accounting_changes",
        "2. Has there been any change in accounting principles during the past five years (cash to accrual, FIFO to LIFO, etc.) or similar changes that might affect the comparability of the financial statements?",
      ),
      question(
        "h3_nonrecurring_items",
        "3. Have there been any nonrecurring or extraordinary income or expenses during the last five years?",
      ),
      question(
        "h4_short_term_credit",
        "4. Describe short-term sources of credit and how they were used during the last five years.",
      ),
      question(
        "h5_long_term_credit",
        "5. Describe long-term sources of credit and how they were used during the last five years.",
      ),
      question(
        "h6_capital_expenditures",
        "6. Does the Company anticipate any significant capital expenditures in the coming year or two?",
      ),
      question(
        "h7_operating_cash",
        "7. On average, how much cash is kept within the business to meet operating cash flow requirements?",
      ),
      question(
        "h8_stock_rights",
        "8. Discuss any special stock rights, warrants, options, etc.",
      ),
      question("h9_dividends", "9. Discuss the company's dividend history."),
      question(
        "h10_interest_transactions",
        "10. Have there been any transactions involving interests in the company in the last five years? Provide details.",
      ),
      question(
        "h11_offers",
        "11. Describe any written or oral offers received for the company in the last five years.",
      ),
      question(
        "h12_sale_plans",
        "12. Discuss any plans to sell all or part of the company.",
      ),
      question(
        "h13_prior_appraisal",
        "13. Has the business previously been appraised? If so, when, for what purpose, and what was the valuation?",
      ),
      question(
        "h14_capex_plans",
        "14. Discuss plans for major capital expenditures, how they will be financed, and how much represents expansion versus replacement of existing assets.",
      ),
      question(
        "h15_contingent_liabilities",
        "15. Discuss any contingent liabilities, including lawsuits and pending or threatened litigation.",
      ),
      question(
        "h16_non_operating_assets",
        "16. Describe any non-operating assets, such as aircraft, boats, and real estate investments, and any intangible assets of the business that are not reflected in the company's balance sheet.",
        { rows: 5 },
      ),
    ],
  },

  {
    letter: "I",
    id: "expectations",
    title: "Company Expectations",
    fields: [
      question(
        "i1_trends",
        "1. Describe relevant past and expected future trends for the company, such as growth patterns, expansion or cutbacks of business segments, possible spin-offs, mergers or acquisitions.",
        { rows: 5 },
      ),
      question(
        "i2_long_range_plans",
        "2. Describe the company's future expectations, goals, objectives, and long-range plans.",
        { rows: 5 },
      ),
      question(
        "i3_growth_prospects",
        "3. What are the Company's growth prospects for the coming year(s)?",
      ),
      question(
        "i4_projected_income_statement",
        "4. Please provide a projected Income Statement (for 3–5 years, preferably).",
        {
          rows: 5,
          help: "Summarise it here, and send the spreadsheet through our secure upload page.",
        },
      ),
    ],
  },

  {
    letter: "J",
    id: "covid",
    title: "COVID-19 Related Questions",
    fields: [
      question(
        "j1_ppp_loans",
        "1. Did the Company receive PPP loans? (Most companies received two. Please treat them separately, date of receipt and amount $.)",
        { rows: 5 },
      ),
      question(
        "j2_loan_forgiveness",
        "2. Please provide the loan amount and if it is forgiven.",
      ),
      question(
        "j3_loan_date",
        "3. Please specify the approximate date you received the loan.",
      ),
      question(
        "j4_loan_on_financials",
        "4. How did you show the loan on your internal financial statements (did you put it in revenue, other income, on the balance sheet as a liability, etc.)?",
      ),
      question(
        "j5_loan_on_tax_return",
        "5. How did your tax accountant treat the loan on your tax return for 2020 (did they put it in other income, remove it, etc.)?",
      ),
      question(
        "j6_eidl",
        "6. Did you receive any EIDL loans, grants from state and local sources, etc.? How did you treat them on your financial statements?",
      ),
      question(
        "j7_shutdown_order",
        "7. Was your business subject to a shut-down order? If so, please provide dates and explain your response.",
      ),
      question(
        "j8_stay_home_order",
        "8. Geographical area subject to a stay-home order? Did that affect your business? If so, please explain how and provide the dates of the order.",
      ),
      question(
        "j9_other_impacts",
        "9. Has COVID-19 impacted your revenues or expenses in other ways than described above (i.e. personal protective equipment, salary increase or reduction, etc.)?",
      ),
      question(
        "j10_recovery",
        "10. On a monthly basis have you fully recovered? If not, what is your view of your trend?",
      ),
      question(
        "j11_supply_issues",
        "11. Are you having supply issues? Issues finding employees? Other related issues?",
      ),
      question(
        "j12_other_outcomes",
        "12. Are there any other favorable or unfavorable outcomes of the effects of COVID-19 that are impacting or may impact your business?",
      ),
    ],
  },
];

export const GENERAL_FORM = defineForm(
  {
    type: "general",
    title: "Company Informational Questionnaire",
    shortTitle: "Client Questionnaire",
    path: "/questionnaire",
    intro:
      "This questionnaire gathers the background our analysts need to value your business. It's detailed by design — you can save your progress and return to it as often as you like.",
    schemaVersion: 1,
    requiredHint:
      "Only your contact details in section A are required — answer what you can and leave the rest blank if it doesn't apply.",
    emailFieldKey: "a_email",
    subjectFieldKey: "b_legal_name",
    subjectLabel: "Company",
  },
  SECTIONS,
);
