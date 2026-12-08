// GENERATED FILE — DO NOT EDIT.
// Copy of src/lib/clientForm/forms/healthcare.ts, regenerated with:
//   npm run sync:client-form-schema

// ============================================================================
// Practice Questionnaire (Healthcare) — form definition.
// ----------------------------------------------------------------------------
// Transcribed from the firm's "ABVFS Practice Questionnaire" (healthcare
// fillable PDF). Question numbers match that document where it numbers them.
//
// YEARS ARE NEVER HARD-CODED. The paper form prints "2021 … 2025" and
// "Projected 2026", which goes stale every January. Here every per-year table
// has a "Year" column the client fills in, and single-year questions say
// "current year" / "last year", so the form never needs a yearly update.
//
// The per-doctor tables are rows-per-doctor (any number of doctors) rather than
// the paper's fixed Doctor #1–#5 columns. The year-by-doctor tables keep five
// doctor columns, numbered in the order of the Providers table.
//
// Shared with the Edge Function — see the header of ../schema.ts. `key` values
// are storage keys: never rename one; add a new field and bump `schemaVersion`.
// ============================================================================

import {
  YES_NO,
  checkboxField,
  defineForm,
  question,
  radioField,
  shortField,
  tableField,
  type SectionDef,
  type TableColumn,
} from "../schema.ts";

const DOCTOR_COLUMN: TableColumn = { key: "doctor", label: "Doctor", width: 2 };

/** Year + Doctor #1–#5, for the "per doctor, per year" grids. */
const YEAR_BY_DOCTOR: TableColumn[] = [
  { key: "year", label: "Year", width: 1 },
  { key: "dr1", label: "Doctor #1", width: 1 },
  { key: "dr2", label: "Doctor #2", width: 1 },
  { key: "dr3", label: "Doctor #3", width: 1 },
  { key: "dr4", label: "Doctor #4", width: 1 },
  { key: "dr5", label: "Doctor #5", width: 1 },
];

const DOCTOR_ORDER_HELP =
  "Doctor numbers follow the order you listed providers in section F.";

const SECTIONS: SectionDef[] = [
  {
    letter: "A",
    id: "contact",
    title: "Contact Information",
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
      shortField("a_role", "Your role in the practice", { required: true }),
      shortField("a_practice_name", "Practice name", { colSpan: 2 }),
    ],
  },

  {
    letter: "B",
    id: "ownership",
    title: "Practice Type & Ownership",
    fields: [
      shortField(
        "b_practice_type",
        "Practice type (Internal Medicine, Podiatry, Chiropractic, OB/GYN, etc.)",
        { colSpan: 2 },
      ),
      radioField(
        "b_ownership",
        "Ownership type — which best fits your current situation?",
        [
          { value: "solo_alone", label: "1. Solo owner — practicing alone" },
          {
            value: "solo_associate",
            label: "2. Solo owner — practicing with an associate",
          },
          {
            value: "solo_sharing",
            label: "3. Solo owner — sharing space with other non-associate doctor(s)",
          },
          {
            value: "group",
            label:
              "4. Multi-owner or group practice (each doctor owns part of the entire practice)",
          },
        ],
      ),
      radioField(
        "b_associate_type",
        "The associate is…",
        [
          { value: "employee", label: "An employee" },
          { value: "ic", label: "An independent contractor (I.C.)" },
        ],
        { showWhen: { key: "b_ownership", in: ["solo_associate"] } },
      ),
      radioField(
        "b_ic_arrangement",
        "Independent contractor arrangement",
        [
          {
            value: "practice_pays",
            label:
              "The practice pays the I.C. a percentage (or salary) of the I.C.'s collections",
          },
          {
            value: "ic_pays",
            label:
              "The I.C. pays the practice a percentage (or flat amount) for expenses",
          },
        ],
        { showWhen: { key: "b_associate_type", in: ["ic"] } },
      ),
      checkboxField(
        "b_shared_items",
        "What is specifically being shared?",
        [
          { value: "office_space", label: "Office space only" },
          { value: "office_staff", label: "Office space & staff" },
          {
            value: "equipment",
            label:
              "Common equipment only (compressor, vacuum, radiographic equipment, etc.)",
          },
          {
            value: "reception",
            label: "Reception area and/or business area only",
          },
        ],
        { showWhen: { key: "b_ownership", in: ["solo_sharing"] } },
      ),
      radioField("b_transition", "Owner's desired transition plans", [
        { value: "sell_part", label: "A) Sell part of the practice" },
        {
          value: "sell_stay",
          label: "B) Sell all of the practice now, stay and work with the buyer",
        },
        { value: "sell_retire", label: "C) Sell all of the practice now & retire" },
        { value: "flexible", label: "D) Flexible on sale (any combination)" },
        { value: "valuation_only", label: "E) None — just get a valuation" },
      ]),
      shortField("b_transition_pct", "Percentage of the practice to sell (%)", {
        showWhen: { key: "b_transition", in: ["sell_part"] },
      }),
    ],
  },

  {
    letter: "C",
    id: "basics",
    title: "Basic Characteristics",
    fields: [
      shortField("c_pct_appointments", "Patients who make appointments (%)"),
      shortField("c_pct_walk_in", "Walk-in patients (%)"),
      shortField("c_combination", "Combination of the two", { colSpan: 2 }),
      shortField("c_emergencies_referred", "Emergencies are referred out to"),
      shortField("c_emergencies_in_house", "Emergencies taken in-house"),
      shortField(
        "c_competitors_5min",
        "Number of competing practices within 5 minutes",
      ),
      shortField(
        "c_competitors_20min",
        "Number of competing practices within 20 minutes",
      ),
      radioField("c_appointment_length", "Average appointment length", [
        { value: "15", label: "15 min" },
        { value: "20", label: "20 min" },
        { value: "30", label: "30 min" },
        { value: "60", label: "60 min" },
        { value: "other", label: "Other" },
      ]),
      shortField(
        "c_appointment_length_other",
        "Other appointment length (minutes)",
        { showWhen: { key: "c_appointment_length", in: ["other"] } },
      ),
      ...(
        [
          ["mon", "Monday"],
          ["tue", "Tuesday"],
          ["wed", "Wednesday"],
          ["thu", "Thursday"],
          ["fri", "Friday"],
          ["sat", "Saturday"],
          ["sun", "Sunday"],
        ] as const
      ).map(([key, day]) =>
        shortField(`c_hours_${key}`, `Office hours — ${day}`, {
          placeholder: "e.g. 8:00am – 5:00pm, or Closed",
        }),
      ),
    ],
  },

  {
    letter: "D",
    id: "facility",
    title: "Facility Summary",
    fields: [
      radioField("d_location", "Location", [
        { value: "city", label: "City — downtown" },
        { value: "suburb", label: "Suburb" },
        { value: "rural", label: "Rural — country" },
      ]),
      shortField("d_miles_hospital", "Miles to the nearest hospital"),
      shortField("d_years_location", "Years at this location"),
      radioField("d_facility_type", "Facility type", [
        { value: "medical_center", label: "Medical center / hospital" },
        { value: "office_bldg", label: "Professional / office building" },
        { value: "stand_alone", label: "Stand-alone building" },
        { value: "shopping_center", label: "Shopping center" },
        { value: "strip_mall", label: "Strip mall" },
      ]),
      radioField("d_signage", "Good street signage?", YES_NO, { colSpan: 1 }),
      radioField(
        "d_leased_owned",
        "Leased or owned?",
        [
          { value: "leased", label: "Leased" },
          { value: "owned", label: "Owned" },
        ],
        { colSpan: 1 },
      ),
      shortField("d_square_feet", "Square feet"),
      shortField("d_lease_years_left", "Years left on the lease"),
      shortField("d_year_built", "Year the facility was built"),
      shortField("d_parking_spots", "Number of parking spots"),
      shortField("d_exam_rooms", "Patient care — examination rooms"),
      shortField("d_treatment_rooms", "Patient care — treatment / minor surgery rooms"),
      shortField("d_consultation_rooms", "Patient care — consultation rooms"),
      shortField("d_nurses_stations", "Support — nurses' stations"),
      shortField("d_lab_areas", "Support — lab areas"),
      checkboxField("d_specialty_areas", "Specialty areas on site (tick all that apply)", [
        { value: "xray", label: "X-ray" },
        { value: "xray_extremities", label: "X-ray — extremities" },
        { value: "xray_chest", label: "X-ray — chest" },
        { value: "xray_back", label: "X-ray — back" },
        { value: "xray_full", label: "X-ray — full" },
        { value: "pharmacy", label: "Pharmacy" },
        { value: "laboratory", label: "Laboratory" },
      ]),
      shortField("d_specialty_other", "Other specialty areas", { colSpan: 2 }),
      shortField("d_waiting_room_seats", "Waiting room — number of people / chairs"),
      shortField("d_private_offices", "Private doctor offices"),
      checkboxField("d_admin_areas", "Administrative areas on site (tick all that apply)", [
        { value: "records", label: "Medical records / filing area" },
        { value: "management", label: "Management" },
        { value: "bookkeeping", label: "Bookkeeping / credit" },
        { value: "staff_lounge", label: "Staff lounge" },
        { value: "storage", label: "Storage / records" },
      ]),
      shortField("d_lavatories_staff", "Lavatories (staff)"),
      shortField("d_lavatories_patient", "Lavatories (patient)"),
      checkboxField("d_neighborhood", "Neighborhood", [
        { value: "commercial", label: "Commercial" },
        { value: "residential", label: "Residential" },
        { value: "professional", label: "Professional" },
        { value: "mix", label: "Mix" },
      ]),
      shortField("d_neighborhood_other", "Neighborhood — other", { colSpan: 2 }),
      shortField("d_last_remodel", "Year of last major remodel"),
      shortField("d_last_repaint", "Year of last repainting"),
      radioField(
        "d_facility_rating",
        "How would you rate the facility? Consider location, appearance, floor plan, parking, décor, etc.",
        [
          {
            value: "excellent",
            label:
              "Very nice, modern, appealing, well-designed facility, excellent condition",
          },
          {
            value: "serviceable",
            label:
              "Serviceable building in good condition, some cosmetic repair needed, dated design/layout/décor",
          },
          {
            value: "poor",
            label:
              "Old, poorly designed, or in need of significant deferred maintenance",
          },
        ],
      ),
    ],
  },

  {
    letter: "E",
    id: "patients",
    title: "Patient Base",
    fields: [
      shortField("e_total_patients", "Total patients on file"),
      shortField("e_active_patients", "Total active patients (seen within the last 2 years)"),
      shortField("e_patients_per_week", "Average patients seen per week"),
      shortField("e_new_patients_per_week", "Average new patients per week"),
      shortField("e_pct_new_advertising", "% of new patients from Yellow Pages / advertising"),
      shortField("e_pct_new_patient_referral", "% of new patients from direct patient referral"),
      shortField(
        "e_pct_new_colleague_referral",
        "% of new patients from professional colleague referral",
      ),
      shortField("e_pct_new_payer_referral", "% of new patients from provider / PPO / HMO referral"),
      shortField("e_travel_miles", "90% of patients travel less than (miles)"),
      shortField("e_attrition_per_month", "Average patient attrition per month"),
    ],
  },

  {
    letter: "F",
    id: "doctors",
    title: "Doctor Information",
    fields: [
      tableField(
        "f_providers",
        "Providers — one row per doctor (include mid-level providers where appropriate).",
        [
          { key: "name", label: "Name", width: 2 },
          { key: "role", label: "Owner / Associate", width: 1 },
          { key: "certifications", label: "Board certifications & specialties", width: 2 },
          { key: "schedule", label: "Usual schedule (days & hours)", width: 2 },
          { key: "hrs_normal", label: "Hrs/wk practicing (normal)", width: 1 },
          { key: "hrs_after", label: "Hrs/wk emergency after-hours", width: 1 },
          { key: "hrs_admin", label: "Hrs/wk admin / management", width: 1 },
        ],
        {
          initialRows: 2,
          help: "The order you list doctors here is used for Doctor #1, #2… in the tables that follow.",
        },
      ),
    ],
  },

  {
    letter: "G",
    id: "compensation",
    title: "Doctor Compensation & Production",
    fields: [
      tableField(
        "g_comp_pay",
        "Current year compensation, per doctor — pay.",
        [
          DOCTOR_COLUMN,
          { key: "base_salary", label: "Base salary", width: 1 },
          {
            key: "salary_pl_category",
            label: "P&L expense category the salary is in",
            width: 2,
          },
          { key: "rent_income", label: "Rent income", width: 1 },
          { key: "distributions", label: "Dividends / distributions", width: 1 },
          { key: "bonuses", label: "Bonuses", width: 1 },
        ],
        { initialRows: 2 },
      ),
      tableField(
        "g_comp_benefits",
        "Current year compensation, per doctor — benefits and total.",
        [
          DOCTOR_COLUMN,
          { key: "pension", label: "Pension / retirement", width: 1 },
          { key: "health_ins", label: "Medical & dental insurance", width: 1 },
          { key: "life_ins", label: "Life insurance", width: 1 },
          { key: "ce", label: "Continuing ed", width: 1 },
          { key: "other", label: "Other (describe & amount)", width: 2 },
          { key: "total", label: "Total $", width: 1 },
        ],
        { initialRows: 2 },
      ),
      tableField(
        "g_prior_comp",
        "Total compensation in previous years, per doctor.",
        YEAR_BY_DOCTOR,
        {
          initialRows: 5,
          help: `Enter the year in the first column — one row per year, ideally the last five. ${DOCTOR_ORDER_HELP}`,
        },
      ),
      tableField(
        "g_noncompete",
        "Non-compete & restrictive covenants.",
        [
          DOCTOR_COLUMN,
          { key: "signed", label: "Signed agreement in place? (Yes / No)", width: 1 },
          { key: "miles", label: "Radius (miles)", width: 1 },
          { key: "years", label: "Term (years)", width: 1 },
        ],
        { initialRows: 2 },
      ),
      tableField(
        "g_production",
        "Individual gross production (i.e. revenue, NOT doctor compensation).",
        [
          DOCTOR_COLUMN,
          { key: "projected", label: "Projected production — current year", width: 1 },
          { key: "last_year", label: "Last year's production", width: 1 },
          { key: "pct_revenue", label: "% of total practice revenue", width: 1 },
        ],
        { initialRows: 2 },
      ),
      tableField(
        "g_time_off",
        "Time off per doctor — include vacation + holidays + other.",
        YEAR_BY_DOCTOR,
        {
          initialRows: 4,
          help: `Enter the year in the first column. Include a projected figure for the current year and actuals for the last three. ${DOCTOR_ORDER_HELP}`,
        },
      ),
      radioField(
        "g_relief_doctors",
        "Do you use relief doctors or locum tenens during a doctor's absence?",
        YES_NO,
      ),
      tableField(
        "g_patients_per_week",
        "Patients seen by each doctor.",
        [
          DOCTOR_COLUMN,
          {
            key: "per_week",
            label: "Avg. patients seen per week (weekly patient encounters)",
            width: 2,
          },
        ],
        { initialRows: 2 },
      ),
    ],
  },

  {
    letter: "H",
    id: "income",
    title: "Practice Income",
    fields: [
      shortField("h1_last_fee_raise", "1. When did you last raise fees?"),
      shortField("h1_fee_frequency", "How often do you adjust fees?"),
      shortField("h2_medicare_multiplier", "2. What is your Medicare pricing multiplier? (%)"),
      radioField(
        "h3_fee_level",
        "3. With respect to your competition, do you consider your fees to be…",
        [
          { value: "low", label: "Low" },
          { value: "average", label: "Average" },
          { value: "high", label: "High" },
        ],
        { colSpan: 1 },
      ),
      shortField(
        "h4_ar_value",
        "4. Approximate current value of your accounts receivable (to the nearest $1,000)",
        {
          help: "If over $10,000, please send an aged A/R report (preferably organised by payer and provider) through our secure upload page.",
        },
      ),
      shortField("h4_collection_rate", "Collection rate (%)"),
      radioField(
        "h_multi_location",
        "Office locations: do your practice income & expense figures from the last three years represent more than one office location that you have had or still have?",
        YES_NO,
      ),
      question(
        "h_multi_location_detail",
        "Please give details of the previous or current office locations.",
        {
          showWhen: { key: "h_multi_location", in: ["yes"] },
          help: "If possible, also send separate financial information for each location through our secure upload page.",
        },
      ),
      radioField(
        "h_outside_income",
        "Outside income: do any of the fees on your tax returns or profit & loss statements come from sources other than clinical services to your patients? (e.g. rental or space-sharing income, consulting or legal work, royalties)",
        YES_NO,
      ),
      tableField(
        "h_outside_income_detail",
        "Approximate outside income for the last 2 years.",
        [
          { key: "year", label: "Year", width: 1 },
          { key: "description", label: "Description", width: 3 },
          { key: "amount", label: "Amount $", width: 1 },
        ],
        {
          initialRows: 2,
          showWhen: { key: "h_outside_income", in: ["yes"] },
        },
      ),
      question(
        "h5_owner_hours",
        "5. Has the owner significantly altered the number of hours worked in the last 3 years? Does the owner have any plans to change hours worked, office hours, or staffing? If so, please describe.",
      ),
      question(
        "h6_offsite_services",
        "6. Describe services typically performed at hospitals or other off-site locations.",
      ),
      question(
        "h7_increase_income",
        "7. In what ways do you feel a new owner could increase the practice income significantly?",
      ),
      question(
        "h8_significant_events",
        "8. Have any events occurred that significantly altered income or expenses in the last three years (e.g. staff augmentation or reduction, satellite clinic, equipment purchases, competition, demographics)?",
      ),
      question(
        "h9_history",
        "9. Please write a narrative about the practice's history. Include when, and by whom, the practice was founded; the number of FTE doctors in the practice by year; and doctors that have joined or left the practice. Are there previous stock purchase agreements?",
        { rows: 8 },
      ),
      question(
        "h10_philosophy",
        "10. Please describe your philosophy, and concept of the quality of medicine you provide.",
      ),
      question(
        "h11_specialists",
        "11. Describe the availability and your use of specialists (board-certified or otherwise). How do you handle special cases? To whom do you refer cases? Will specialists come to your facility to perform surgeries or procedures, or do you send patients to the specialists' facility?",
        { rows: 5 },
      ),
      question(
        "h12_marketing",
        "12. Please describe the things you do to advertise, market, and promote your practice.",
      ),
    ],
  },

  {
    letter: "I",
    id: "assets",
    title: "Practice Assets",
    fields: [
      shortField(
        "i13_furniture_value",
        "13. Estimated current value of business furniture, fixtures and furnishings (non-technical)",
        { colSpan: 2 },
      ),
      shortField(
        "i14_equipment_value",
        "14. Estimated current value of business medical equipment & appliances",
        { colSpan: 2 },
      ),
      shortField(
        "i15_leasehold_value",
        "15. Estimated total money spent on leasehold improvements / facility buildout",
        { colSpan: 2 },
      ),
      ...(
        [
          ["drugs", "a", "Drugs"],
          ["medical", "b", "Medical"],
          ["lab", "c", "Lab"],
          ["office", "d", "Office"],
          ["retail", "e", "Retail"],
        ] as const
      ).flatMap(([key, letter, label]) => [
        shortField(
          `i16_${key}_value`,
          `16${letter}. ${label} supplies — current value ($)`,
        ),
        shortField(`i16_${key}_days`, `${label} supplies — days on hand`),
      ]),
    ],
  },

  {
    letter: "J",
    id: "debt",
    title: "Practice Debt & Lease Expense",
    fields: [
      tableField(
        "j17_equipment_leases",
        "17. Outstanding equipment lease information.",
        [
          { key: "item", label: "Equipment item(s)", width: 2 },
          { key: "monthly", label: "Monthly payment", width: 1 },
          { key: "payoff_date", label: "Scheduled payoff date", width: 1 },
          { key: "prepay_penalty", label: "Prepayment penalty? (Y/N)", width: 1 },
          { key: "residual", label: "Residual value — buy-out amt", width: 1 },
          {
            key: "seller_pays",
            label: "Seller will pay off at closing? (Y/N)",
            width: 1,
          },
        ],
        { initialRows: 3 },
      ),
      tableField(
        "j18_loans",
        "18. Outstanding loan information.",
        [
          { key: "type", label: "Loan", width: 2 },
          { key: "payoff", label: "Pay-off amount", width: 1 },
          { key: "monthly", label: "Monthly payment", width: 1 },
          { key: "years_left", label: "Years left", width: 1 },
          { key: "rate", label: "Interest rate", width: 1 },
        ],
        {
          initialRows: 3,
          help: "e.g. 1st mortgage, 2nd mortgage, practice acquisition loan, business line of credit, other.",
        },
      ),
    ],
  },

  {
    letter: "K",
    id: "staffing",
    title: "Staffing",
    fields: [
      tableField(
        "k_staff",
        "List all staff — including yourself, and any spouse or children who work in the practice.",
        [
          { key: "position", label: "Position", width: 2 },
          { key: "name", label: "Employee name / title", width: 2 },
          { key: "hours", label: "Avg. hrs/week", width: 1 },
          { key: "current_pay", label: "Current total salary or pay", width: 1 },
          { key: "last_year_pay", label: "Last year's salary or pay", width: 1 },
          { key: "years", label: "Years with practice", width: 1 },
          { key: "stay_on", label: "Stay on with transition?", width: 1 },
          {
            key: "benefits",
            label: "Benefits (vacation, holiday, CE, insurance, other)",
            width: 2,
          },
        ],
        {
          initialRows: 6,
          help: "e.g. doctors, mid-level providers, office manager, reception staff.",
        },
      ),
      radioField("k19_staff_quality", "19. How would you rate the quality of staff?", [
        {
          value: "high",
          label:
            "a. High level of competency, positive attitude, high level of ongoing professional training, 2+ yrs tenure",
        },
        {
          value: "sufficient",
          label:
            "b. Sufficient competency, complacent attitude, on-the-job training by practice personnel",
        },
        {
          value: "lacking",
          label:
            "c. Lack of competency, poor or negative attitude, no staff training programs in place, high staff turnover",
        },
      ]),
      question(
        "k20_staff_leaving",
        "20. Is any staff considering leaving at this time? Who? Why?",
      ),
    ],
  },

  {
    letter: "L",
    id: "competition-marketing",
    title: "Competition & Marketing",
    fields: [
      question(
        "l1_distinguishes",
        "1. How do you feel the practice distinguishes itself from the competition?",
      ),
      question(
        "l2_competition_analysis",
        "2. Please describe your analysis of the competition. Discuss hospital programs impacting the practice, association with other doctors, competitive strengths and threats.",
        { rows: 5 },
      ),
      question(
        "l3_managed_care",
        "3. Please describe the managed care environment. What are the terms and conditions of managed care contracts? What is the impact on referral patterns? What are the practice's managed care reporting capabilities?",
        { rows: 5 },
      ),
      question(
        "l4_hospital_privileges",
        "4. Please describe hospital privileges and facilities: list all hospital privileges held, the requirements for acquiring privileges, and the ease / probability of a new doctor being granted privileges at the same hospital(s).",
        { rows: 5 },
      ),
      question(
        "l5_privileges_impact",
        "5. What would the financial impact be to the practice if a new buyer did not receive hospital privileges? What is the last 12 months' revenue derived from having hospital privileges, in absolute $ or as a % of income?",
      ),
      question(
        "l6_underserved",
        "6. Is the area designated as an underserved area? Is it approved for J1 waivers?",
        { rows: 3 },
      ),
      question(
        "l7_advantages",
        "7. What are the 3 biggest advantages or potential benefits of continuing practice in the present environment?",
      ),
      question(
        "l8_past_growth",
        "8. Past practice growth: please give your best explanation for the practice / income growth, decline, or stability over the last few years. Also explain any aberrations to the growth trend.",
        { rows: 5 },
      ),
      question(
        "l9_growth_12_months",
        "9. Future growth for the next 12 months: your best guess at the practice growth rate over the next 12 months ($ amount or % rate)? Why?",
      ),
      question(
        "l10_growth_2_5_years",
        "10. Future growth for 2–5 years out: your best guess at the practice growth rate over the next 2–5 years ($ amount or % rate)? Why?",
      ),
      question(
        "l11_reimbursement",
        "11. What do you think the Medicare / insurance reimbursement increase or decline will be for your practice in the next 12 months, based on your procedure mix? By what % amount?",
      ),
      question(
        "l12_other_payors",
        "12. Do you expect other payors / insurance companies to trend with Medicare reimbursements? Will they be about the same, higher, or lower in your area? What has their trend been in the past?",
      ),
      question(
        "l13_concerns",
        "13. What are the 3 biggest concerns, issues or frustrations about the present practice environment (internal / external)?",
      ),
      question(
        "l14_hospital_programs",
        "14. Are there programs being developed in hospitals (or elsewhere) that have an effect on the practice?",
      ),
      question("l15_threats", "15. What do you perceive as threats to the practice?"),
    ],
  },

  {
    letter: "M",
    id: "competitors",
    title: "Competitors",
    fields: [
      tableField(
        "m_competitors",
        "Your main competitors — one row each.",
        [
          { key: "name", label: "Name", width: 2 },
          { key: "practice_type", label: "Practice type", width: 1 },
          { key: "doctors", label: "# Doctors", width: 1 },
          { key: "drive_time", label: "Drive time from your practice", width: 1 },
          { key: "reputation", label: "Reputation", width: 1 },
          { key: "fees", label: "Their fees (lower / same / higher)", width: 1 },
          { key: "how", label: "How is this practice a competitor?", width: 2 },
          { key: "relationship", label: "Your relationship with them", width: 2 },
        ],
        { initialRows: 3 },
      ),
    ],
  },

  {
    letter: "N",
    id: "real-estate",
    title: "Building & Real Estate",
    fields: [
      question(
        "n16_real_estate_sale",
        "16. Is the real estate for sale? Who owns the real estate?",
        { rows: 3 },
      ),
      question(
        "n17_appraisal",
        "17. Has an appraisal been done on the real estate within the last 3 years? When? What was the appraised value?",
        { rows: 3 },
      ),
      shortField(
        "n18_current_value",
        "18. What do you estimate the current value of the real estate to be?",
        { colSpan: 2 },
      ),
      question(
        "n19_leaseback",
        "19. Would you consider a leaseback to the practice buyer? At what lease rate (e.g. rent / month)?",
        { rows: 3 },
      ),
      question(
        "n20_neighborhood",
        "20. What is your assessment of the neighborhood? In decline, growing, stable, nice, high-crime area, new, etc.?",
        { rows: 3 },
      ),
    ],
  },

  {
    letter: "O",
    id: "computers",
    title: "Computer Systems",
    fields: [
      shortField("o_total_stations", "Total number of stations"),
      shortField("o_pcs", "# PC (Windows) computers"),
      shortField("o_macs", "# Macs"),
      shortField("o_printers", "# Printers"),
      shortField("o_oldest_age", "Age of the oldest computer station"),
      shortField("o_newest_age", "Age of the newest computer station"),
      radioField("o_backups", "Regular system backups performed?", YES_NO, {
        colSpan: 1,
      }),
      shortField("o_backup_frequency", "How frequently?", {
        showWhen: { key: "o_backups", in: ["yes"] },
      }),
      shortField(
        "o_pm_software_usage",
        "How fully do you employ the capabilities of the practice management software?",
        { colSpan: 2 },
      ),
      radioField("o_electronic_claims", "Do you submit claims electronically?", [
        { value: "all", label: "Yes (all claims)" },
        { value: "some", label: "Yes (some claims)" },
        { value: "no", label: "No" },
      ]),
      question(
        "o_emr",
        "Have you implemented an EMR system? When? How much did you spend?",
        { rows: 3 },
      ),
      tableField(
        "o_software",
        "Key practice management or other software systems used.",
        [
          { key: "name", label: "Software system", width: 3 },
          { key: "version", label: "Version", width: 1 },
        ],
      ),
    ],
  },

  {
    letter: "P",
    id: "expenses",
    title: "Misc. Expenses",
    fields: [
      question(
        "p21_malpractice",
        "21. Are malpractice premiums unusually high or low for any particular doctor?",
        { rows: 3 },
      ),
      question(
        "p22_reducible_expenses",
        "22. Are there any practice expenses that a new buyer could reduce or eliminate without hurting the business?",
      ),
      tableField(
        "p23_nonrecurring",
        "23. Detail on non-recurring, discretionary, and non-operating expenses per year for the past three years (preferably divided by account).",
        [
          { key: "year", label: "Year", width: 1 },
          { key: "account", label: "Account name", width: 2 },
          { key: "amount", label: "$", width: 1 },
          { key: "notes", label: "Notes", width: 2 },
        ],
        { initialRows: 5 },
      ),
      radioField("p24_website", "24. Do you have a website?", YES_NO, {
        colSpan: 1,
      }),
      shortField("p24_website_url", "Website address", {
        placeholder: "www.",
        showWhen: { key: "p24_website", in: ["yes"] },
      }),
    ],
  },
];

export const HEALTHCARE_FORM = defineForm(
  {
    type: "healthcare",
    title: "Healthcare Practice Questionnaire",
    shortTitle: "Healthcare Questionnaire",
    path: "/questionnaire/healthcare",
    intro:
      "This questionnaire gathers the background our analysts need to value your medical practice — ownership, facility, providers, patients, income and staffing. It's detailed by design — you can save your progress and return to it as often as you like.",
    schemaVersion: 1,
    requiredHint:
      "Only your contact details in section A are required — answer what you can and leave the rest blank if it doesn't apply.",
    emailFieldKey: "a_email",
    subjectFieldKey: "a_practice_name",
    subjectLabel: "Practice",
  },
  SECTIONS,
);
