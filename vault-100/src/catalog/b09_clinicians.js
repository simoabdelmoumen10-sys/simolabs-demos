import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B09 = "Therapists, Coaches & Wellness Practitioners";

export const B09_PRODUCTS = [
  {
    id: "DP-081",
    slug: "private-practice-caseload-sliding-scale-balancer",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Private Practice Caseload & Sliding-Scale Balancer",
    summary: "Balance full-fee and sliding-scale therapy slots to hit monthly income without burnout.",
    inputs: [
      { key: "fullFeeSlots", label: "Full-Fee Sessions / Wk", type: "number", default: 16, min: 0, step: 1 },
      { key: "fullRate", label: "Full Session Fee ($)", type: "number", default: 165, min: 0, step: 5 },
      { key: "slidingSlots", label: "Sliding-Scale Slots / Wk", type: "number", default: 4, min: 0, step: 1 },
      { key: "slidingRate", label: "Sliding-Scale Fee ($)", type: "number", default: 95, min: 0, step: 5 },
    ],
    compute(v) {
      const weekly = num(v.fullFeeSlots) * num(v.fullRate) + num(v.slidingSlots) * num(v.slidingRate);
      const monthly = weekly * 4.2;
      const totalSessions = num(v.fullFeeSlots) + num(v.slidingSlots);
      return makeResult(
        `${usd(monthly)}/mo (${totalSessions} sessions/wk)`,
        [
          { label: "Weekly Gross", value: usd(weekly) },
          { label: "Monthly Gross", value: usd(monthly) },
          { label: "Blended / Session", value: usd(safeDiv(weekly, totalSessions)) },
        ],
        `Caseload (${totalSessions}/wk): ${usd(weekly)}/wk | ${usd(monthly)}/mo | Blended ${usd(safeDiv(weekly, totalSessions))}/hr`
      );
    },
    checklist: [
      "Cap sliding-scale slots at 20% of total caseload",
      "Review sliding-scale eligibility every 6 months",
      "Keep 20–24 clinical hours/wk ceiling to prevent burnout",
      "Enforce 24h–48h late-cancel policy consistently",
    ],
    hook: "Offer accessible sliding-scale care while protecting your practice's sustainability.",
  },
  {
    id: "DP-082",
    slug: "out-of-network-superbill-client-reimbursement-estimator",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Out-of-Network Superbill Client Reimbursement Estimator",
    summary: "Show private-pay clients their estimated net out-of-pocket cost after OON insurance reimbursement.",
    inputs: [
      { key: "sessionFee", label: "Session Fee ($)", type: "number", default: 175, min: 0, step: 5 },
      { key: "reimbursePct", label: "Plan OON Coverage (%)", type: "number", default: 70, min: 0, step: 5 },
      { key: "sessionsMonth", label: "Sessions / Month", type: "number", default: 4, min: 0, step: 1 },
    ],
    compute(v) {
      const reimbursed = num(v.sessionFee) * (num(v.reimbursePct) / 100);
      const clientNet = Math.max(0, num(v.sessionFee) - reimbursed);
      return makeResult(
        `${usd(clientNet)}/session net to client`,
        [
          { label: "Est. Reimbursement", value: usd(reimbursed) },
          { label: "Client Net / Visit", value: usd(clientNet) },
          { label: "Monthly Client Net", value: usd(clientNet * num(v.sessionsMonth)) },
        ],
        `OON Estimate: ${usd(num(v.sessionFee))} fee - ${usd(reimbursed)} reimbursed = ${usd(clientNet)}/session net`
      );
    },
    checklist: [
      "Remind clients to verify their OON deductible first",
      "Issue monthly Superbills on the 1st",
      "Include CPT code, ICD-10, NPI & Tax ID",
      "Explain HSA/FSA card eligibility",
    ],
    hook: "Help private-pay clients say yes by clarifying their real OON cost.",
  },
  {
    id: "DP-083",
    slug: "group-coaching-cohort-break-even-vip-modeler",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Group Coaching Cohort Break-Even & VIP Modeler",
    summary: "Model 8-to-12 week group coaching cohorts with Standard and 1-on-1 VIP upgrade tiers.",
    inputs: [
      { key: "stdSeats", label: "Standard Seats (#)", type: "number", default: 12, min: 0, step: 1 },
      { key: "stdPrice", label: "Standard Price ($)", type: "number", default: 497, min: 0, step: 25 },
      { key: "vipSeats", label: "VIP Upgrade Seats (#)", type: "number", default: 3, min: 0, step: 1 },
      { key: "vipPrice", label: "VIP Price ($)", type: "number", default: 997, min: 0, step: 50 },
    ],
    compute(v) {
      const total = num(v.stdSeats) * num(v.stdPrice) + num(v.vipSeats) * num(v.vipPrice);
      return makeResult(
        `${usd(total)} cohort launch`,
        [
          { label: "Standard Rev", value: usd(num(v.stdSeats) * num(v.stdPrice)) },
          { label: "VIP Rev", value: usd(num(v.vipSeats) * num(v.vipPrice)) },
          { label: "Total Cohort", value: usd(total) },
        ],
        `Cohort Launch: ${num(v.stdSeats)} Standard + ${num(v.vipSeats)} VIP = ${usd(total)}`
      );
    },
    checklist: [
      "Cap cohort at 15–20 people for high completion",
      "Offer 48-hour early-bird bonus for waitlist",
      "Schedule weekly 60-min live Q&A call",
      "Collect Week-4 & Week-8 testimonials",
    ],
    hook: "Scale beyond 1-on-1 hours with a profitable group cohort + VIP tier.",
  },
  {
    id: "DP-084",
    slug: "personal-trainer-1on1-vs-semi-private-profit-calc",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Personal Trainer 1-on-1 vs Semi-Private Profit Calc",
    summary: "Compare 1-on-1 training hourly revenue against 3-person semi-private small-group sessions.",
    inputs: [
      { key: "oneOnOneRate", label: "1-on-1 Session ($)", type: "number", default: 95, min: 0, step: 5 },
      { key: "semiRate", label: "Semi-Private / Person ($)", type: "number", default: 48, min: 0, step: 2 },
      { key: "semiSize", label: "Clients in Semi-Private", type: "number", default: 3, min: 1, step: 1 },
    ],
    compute(v) {
      const semiHour = num(v.semiRate) * num(v.semiSize);
      const lift = semiHour - num(v.oneOnOneRate);
      return makeResult(
        `Semi-Private: ${usd(semiHour)}/hr (+${usd(lift)}/hr)`,
        [
          { label: "1-on-1 / Hr", value: usd(num(v.oneOnOneRate)) },
          { label: "Semi-Private / Hr", value: usd(semiHour) },
          { label: "Hourly Lift", value: usd(lift) },
        ],
        `1-on-1: ${usd(num(v.oneOnOneRate))}/hr vs Semi-Private (${num(v.semiSize)}x): ${usd(semiHour)}/hr (+${usd(lift)}/hr)`
      );
    },
    checklist: [
      "Cap semi-private at 3–4 clients for form safety",
      "Use individualized workout cards per client",
      "Sell 12-week transformation blocks",
      "Reclaim 10+ hours/week by converting 1-on-1s",
    ],
    hook: "Earn 50% more per hour while charging clients half as much.",
  },
  {
    id: "DP-085",
    slug: "yoga-wellness-retreat-per-attendee-margin-pricer",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 29,
    priceLabel: "$29",
    title: "Yoga & Wellness Retreat Per-Attendee Margin Pricer",
    summary: "Price 3-to-5 day retreats cleanly after villa/venue, private chef, excursions, and host profit.",
    inputs: [
      { key: "attendees", label: "Paying Guests (#)", type: "number", default: 14, min: 1, step: 1 },
      { key: "ticketPrice", label: "Retreat Ticket ($)", type: "number", default: 1850, min: 0, step: 50 },
      { key: "villaChefTotal", label: "Villa + Chef + Ops ($)", type: "number", default: 14500, min: 0, step: 250 },
    ],
    compute(v) {
      const gross = num(v.attendees) * num(v.ticketPrice);
      const net = gross - num(v.villaChefTotal);
      return makeResult(
        `${usd(net)} host profit (${pct(safeDiv(net, gross) * 100)} margin)`,
        [
          { label: "Gross Revenue", value: usd(gross) },
          { label: "Hard Costs", value: usd(num(v.villaChefTotal)) },
          { label: "Net Host Profit", value: usd(net) },
        ],
        `Retreat (${num(v.attendees)} guests): ${usd(gross)} gross - ${usd(num(v.villaChefTotal))} costs = ${usd(net)} profit`
      );
    },
    checklist: [
      "Require 30% non-refundable deposit at booking",
      "Verify minimum break-even guest count before signing villa",
      "Require attendees to carry travel insurance",
      "Include 15% contingency buffer in hard costs",
    ],
    hook: "Never lose money hosting a wellness retreat — lock in your 35%+ margin first.",
  },
  {
    id: "DP-086",
    slug: "nutritionist-check-in-time-renewal-ltv-tracker",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Nutritionist Check-In Time & Renewal LTV Tracker",
    summary: "Calculate client lifetime value (LTV) and effective hourly rate including async check-ins.",
    inputs: [
      { key: "monthlyFee", label: "Monthly Coaching Fee ($)", type: "number", default: 250, min: 0, step: 10 },
      { key: "avgMonths", label: "Avg Retention (months)", type: "number", default: 5.5, min: 0, step: 0.5 },
      { key: "hrsPerMonth", label: "Coach Hours / Client / Mo", type: "number", default: 2.5, min: 0.25, step: 0.25 },
    ],
    compute(v) {
      const ltv = num(v.monthlyFee) * num(v.avgMonths);
      const effHr = safeDiv(num(v.monthlyFee), num(v.hrsPerMonth, 1));
      return makeResult(
        `${usd(ltv)} LTV · ${usd(effHr)}/hr`,
        [
          { label: "Client LTV", value: usd(ltv) },
          { label: "Effective Hourly", value: `${usd(effHr)}/hr` },
          { label: "Avg Tenure", value: `${num(v.avgMonths)} mo` },
        ],
        `Nutrition LTV: ${usd(ltv)} over ${num(v.avgMonths)} mo | Effective Rate: ${usd(effHr)}/hr`
      );
    },
    checklist: [
      "Batch async Loom/voice check-ins twice weekly",
      "Use 3-month minimum initial commitment",
      "Offer alumni maintenance tier at $99/mo",
      "Track client wins for renewal conversations",
    ],
    hook: "Keep async coaching profitable by measuring your real hourly rate.",
  },
  {
    id: "DP-087",
    slug: "corporate-wellness-workshop-per-seat-flat-fee-calc",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Corporate Wellness Workshop Per-Seat & Flat-Fee Calc",
    summary: "Price corporate mindfulness, ergonomics, or burnout workshops with prep & workbook licensing.",
    inputs: [
      { key: "baseFee", label: "60-Min Workshop Base ($)", type: "number", default: 1500, min: 0, step: 100 },
      { key: "seats", label: "Team Attendees (#)", type: "number", default: 30, min: 0, step: 5 },
      { key: "workbookPerSeat", label: "Digital Workbook / Seat ($)", type: "number", default: 15, min: 0, step: 5 },
    ],
    compute(v) {
      const total = num(v.baseFee) + num(v.seats) * num(v.workbookPerSeat);
      return makeResult(
        `${usd(total)} corporate quote`,
        [
          { label: "Workshop Fee", value: usd(num(v.baseFee)) },
          { label: "Workbook License", value: usd(num(v.seats) * num(v.workbookPerSeat)) },
          { label: "Total Quote", value: usd(total) },
        ],
        `Corporate Workshop (${num(v.seats)} seats): ${usd(total)}`
      );
    },
    checklist: [
      "Pitch HR & People Ops before Q4 budget freeze",
      "Offer 3-session quarterly series discount",
      "Include post-workshop 1-page action guide",
      "Ask for Net-30 invoice or corporate card",
    ],
    hook: "Turn a 60-minute wellness workshop into a $1,950+ corporate contract.",
  },
  {
    id: "DP-088",
    slug: "practice-cancellation-window-missed-visit-impact-calc",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Practice Cancellation Window & Missed-Visit Impact Calc",
    summary: "Measure annual revenue lost to late cancellations and set a fair missed-visit fee.",
    inputs: [
      { key: "sessionFee", label: "Session Fee ($)", type: "number", default: 150, min: 0, step: 5 },
      { key: "missedMonth", label: "Unbilled Late Cancels / Mo", type: "number", default: 5, min: 0, step: 1 },
    ],
    compute(v) {
      const monthly = num(v.sessionFee) * num(v.missedMonth);
      const annual = monthly * 12;
      return makeResult(
        `${usd(annual)}/yr unbilled`,
        [
          { label: "Monthly Loss", value: usd(monthly) },
          { label: "Annual Loss", value: usd(annual) },
          { label: "1-Visit Grace", value: "Optional" },
        ],
        `Late Cancels: ${num(v.missedMonth)}/mo x ${usd(num(v.sessionFee))} = ${usd(annual)}/yr lost`
      );
    },
    checklist: [
      "Keep card on file at intake",
      "Grant 1 annual emergency waiver, then enforce",
      "Offer same-week telehealth swap when possible",
      "Send 48h automated reminders",
    ],
    hook: "See what waiving 5 late cancellations a month costs your practice annually.",
  },
  {
    id: "DP-089",
    slug: "care-plan-multi-visit-package-compliance-estimator",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Care-Plan Multi-Visit Package & Compliance Estimator",
    summary: "Structure 6-visit or 12-visit wellness care plans with clear milestones and upfront savings.",
    inputs: [
      { key: "singleVisit", label: "Single Visit Fee ($)", type: "number", default: 120, min: 0, step: 5 },
      { key: "visits", label: "Care-Plan Visits (#)", type: "number", default: 8, min: 1, step: 1 },
      { key: "discountPct", label: "Plan Discount (%)", type: "number", default: 10, min: 0, step: 5 },
    ],
    compute(v) {
      const full = num(v.singleVisit) * num(v.visits);
      const planPrice = full * (1 - num(v.discountPct) / 100);
      return makeResult(
        `${usd(planPrice)} care plan (saves ${usd(full - planPrice)})`,
        [
          { label: "Plan Total", value: usd(planPrice) },
          { label: "Per Visit", value: usd(safeDiv(planPrice, num(v.visits, 1))) },
          { label: "Client Savings", value: usd(full - planPrice) },
        ],
        `Care Plan (${num(v.visits)} visits): ${usd(planPrice)} (${usd(safeDiv(planPrice, num(v.visits, 1)))}/visit)`
      );
    },
    checklist: [
      "Schedule all 8 visits on Day 1",
      "Do a formal progress re-eval at Visit 4",
      "Clearly state refund/proration policy in agreement",
      "Celebrate outcome milestones",
    ],
    hook: "Improve client outcomes and practice retention with structured care plans.",
  },
  {
    id: "DP-090",
    slug: "clinician-annual-ceu-licensure-renewal-pto-planner",
    bundleId: "SL-100-B09",
    category: CATEGORY_B09,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Clinician Annual CEU, Licensure Renewal & PTO Planner",
    summary: "Budget annual CEU credits, malpractice insurance, license renewals, and paid time off.",
    inputs: [
      { key: "ceuRequired", label: "CEU Hours Required", type: "number", default: 30, min: 0, step: 2 },
      { key: "ceuCompleted", label: "CEUs Completed", type: "number", default: 12, min: 0, step: 2 },
      { key: "annualAdminCost", label: "CEU + License + Insurance ($)", type: "number", default: 1150, min: 0, step: 50 },
    ],
    compute(v) {
      const remaining = Math.max(0, num(v.ceuRequired) - num(v.ceuCompleted));
      const monthlyReserve = safeDiv(num(v.annualAdminCost), 12);
      return makeResult(
        `${remaining} CEUs left · ${usd(monthlyReserve)}/mo reserve`,
        [
          { label: "CEUs Remaining", value: `${remaining} hrs` },
          { label: "Annual Admin", value: usd(num(v.annualAdminCost)) },
          { label: "Monthly Reserve", value: usd(monthlyReserve) },
        ],
        `Licensure Prep: ${remaining} CEUs remaining | Reserve ${usd(monthlyReserve)}/mo for renewals & insurance`
      );
    },
    checklist: [
      "Verify ethics & supervision CEU sub-requirements",
      "Save every CEU certificate PDF in one cloud folder",
      "Renew malpractice 30 days before expiry",
      "Block 2–3 weeks of guilt-free PTO on calendar",
    ],
    hook: "Never scramble for 18 CEU hours the week before license renewal.",
  },
];
