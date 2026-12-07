import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B08 = "Freelancers, Consultants & Solo Studios";

export const B08_PRODUCTS = [
  {
    id: "DP-071",
    slug: "freelance-minimum-effective-hourly-day-rate-calc",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Freelance Minimum Effective Hourly & Day-Rate Calc",
    summary: "Calculate your true minimum hourly and day rate after non-billable admin time, PTO, and taxes.",
    inputs: [
      { key: "targetNetAnnual", label: "Target Annual Take-Home ($)", type: "number", default: 85000, min: 0, step: 2500 },
      { key: "billableHrsWk", label: "Billable Hours / Week", type: "number", default: 25, min: 1, step: 1 },
      { key: "workWeeks", label: "Working Weeks / Year", type: "number", default: 48, min: 1, step: 1 },
      { key: "taxOverheadPct", label: "Tax + Overhead (%)", type: "number", default: 30, min: 0, step: 2 },
    ],
    compute(v) {
      const grossNeeded = safeDiv(num(v.targetNetAnnual), Math.max(0.1, 1 - num(v.taxOverheadPct) / 100));
      const billableHrs = num(v.billableHrsWk) * num(v.workWeeks);
      const minHourly = safeDiv(grossNeeded, billableHrs);
      return makeResult(
        `${usd(minHourly)}/hr minimum (${usd(minHourly * 8)}/day)`,
        [
          { label: "Gross Needed", value: usd(grossNeeded) },
          { label: "Min Hourly Rate", value: `${usd(minHourly)}/hr` },
          { label: "Day Rate (8h)", value: usd(minHourly * 8) },
        ],
        `Target ${usd(num(v.targetNetAnnual))} net -> ${usd(grossNeeded)} gross / ${billableHrs} hrs = ${usd(minHourly)}/hr`
      );
    },
    checklist: [
      "Never price on 40 billable hrs/week — 25h is realistic",
      "Quote fixed-fee or day-rates instead of open hourly",
      "Review rates upward every 6 months",
      "Build 4 weeks of PTO into your annual denominator",
    ],
    hook: "Stop pricing like a W-2 employee when you pay solo taxes and admin time.",
  },
  {
    id: "DP-072",
    slug: "fixed-bid-scope-buffer-revision-overage-estimator",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Fixed-Bid Scope Buffer & Revision Overage Estimator",
    summary: "Protect fixed-bid proposals with a 20% scope-creep buffer and clear out-of-scope change rates.",
    inputs: [
      { key: "estHours", label: "Estimated Core Hours", type: "number", default: 24, min: 1, step: 2 },
      { key: "hourlyRate", label: "Target Hourly ($)", type: "number", default: 110, min: 0, step: 5 },
      { key: "bufferPct", label: "Scope Buffer (%)", type: "number", default: 20, min: 0, step: 5 },
    ],
    compute(v) {
      const base = num(v.estHours) * num(v.hourlyRate);
      const buffered = base * (1 + num(v.bufferPct) / 100);
      return makeResult(
        `${usd(buffered)} fixed-bid quote`,
        [
          { label: "Base Estimate", value: usd(base) },
          { label: "Buffered Quote", value: usd(buffered) },
          { label: "Change-Order Rate", value: `${usd(num(v.hourlyRate) * 1.25)}/hr` },
        ],
        `Fixed Bid: ${usd(buffered)} (includes ${num(v.bufferPct)}% buffer) | Extra revisions: ${usd(num(v.hourlyRate) * 1.25)}/hr`
      );
    },
    checklist: [
      "Cap included revisions at 2 consolidated rounds",
      "Define exact deliverables & exclusions in writing",
      "Require 50% deposit before kickoff",
      "Send change-order quote before doing extra work",
    ],
    hook: "Eliminate unpaid scope creep on every fixed-price client project.",
  },
  {
    id: "DP-073",
    slug: "monthly-retainer-capacity-utilization-planner",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Monthly Retainer Capacity & Utilization Ceiling Planner",
    summary: "Model how many monthly retainers you can serve cleanly without burning out.",
    inputs: [
      { key: "retainerFee", label: "Monthly Retainer ($)", type: "number", default: 1800, min: 0, step: 100 },
      { key: "hoursPerClient", label: "Hours / Client / Mo", type: "number", default: 14, min: 1, step: 1 },
      { key: "maxClients", label: "Active Retainer Clients", type: "number", default: 5, min: 0, step: 1 },
    ],
    compute(v) {
      const mrr = num(v.retainerFee) * num(v.maxClients);
      const totalHrs = num(v.hoursPerClient) * num(v.maxClients);
      const effRate = safeDiv(num(v.retainerFee), num(v.hoursPerClient, 1));
      return makeResult(
        `${usd(mrr)}/mo (${totalHrs}h/mo · ${usd(effRate)}/hr)`,
        [
          { label: "Retainer MRR", value: usd(mrr) },
          { label: "Monthly Hours", value: `${totalHrs}h` },
          { label: "Effective Rate", value: `${usd(effRate)}/hr` },
        ],
        `Retainers: ${num(v.maxClients)} clients = ${usd(mrr)}/mo for ${totalHrs}h (${usd(effRate)}/hr)`
      );
    },
    checklist: [
      "Set use-it-or-lose-it monthly hour caps",
      "Bill retainers automatically on the 1st",
      "Require 30-day written cancellation notice",
      "Keep 20% calendar buffer for deep work",
    ],
    hook: "Design a calm 5-client retainer roster that hits $9,000/month.",
  },
  {
    id: "DP-074",
    slug: "late-invoice-interest-fee-escalation-builder",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Late-Invoice Interest Fee & Polite Escalation Builder",
    summary: "Calculate contractual late fees and generate firm, polite overdue-invoice follow-ups.",
    inputs: [
      { key: "invoiceAmt", label: "Invoice Amount ($)", type: "number", default: 1500, min: 0, step: 50 },
      { key: "daysLate", label: "Days Past Due", type: "number", default: 14, min: 0, step: 1 },
      { key: "monthlyFeePct", label: "Monthly Late Fee (%)", type: "number", default: 2, min: 0, step: 0.5 },
    ],
    compute(v) {
      const fee = num(v.invoiceAmt) * (num(v.monthlyFeePct) / 100) * safeDiv(num(v.daysLate), 30);
      const totalDue = num(v.invoiceAmt) + fee;
      return makeResult(
        `${usd(totalDue)} total due (+${usd(fee)} fee)`,
        [
          { label: "Original Invoice", value: usd(num(v.invoiceAmt)) },
          { label: "Accrued Late Fee", value: usd(fee) },
          { label: "Updated Total", value: usd(totalDue) },
        ],
        `Overdue ${num(v.daysLate)}d: Original ${usd(num(v.invoiceAmt))} + Late Fee ${usd(fee)} = ${usd(totalDue)}`
      );
    },
    checklist: [
      "Pause active deliverables at 15 days past due",
      "Include ACH/card payment link in every reminder",
      "CC accounts payable on Day 7+",
      "Require 100% upfront for repeat late payers",
    ],
    hook: "Get overdue invoices paid faster with exact late-fee math.",
  },
  {
    id: "DP-075",
    slug: "solo-quarterly-tax-profit-first-splitter",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Solo Quarterly Tax & Profit-First Bucket Splitter",
    summary: "Split every client deposit into Owner Pay, Tax Reserve, OpEx, and Profit-First buckets.",
    inputs: [
      { key: "monthlyRev", label: "Monthly Collected Revenue ($)", type: "number", default: 7500, min: 0, step: 250 },
      { key: "ownerPct", label: "Owner Pay (%)", type: "number", default: 50, min: 0, step: 5 },
      { key: "taxPct", label: "Tax Reserve (%)", type: "number", default: 25, min: 0, step: 1 },
      { key: "profitPct", label: "Profit / Buffer (%)", type: "number", default: 10, min: 0, step: 1 },
    ],
    compute(v) {
      const rev = num(v.monthlyRev);
      const owner = rev * (num(v.ownerPct) / 100);
      const tax = rev * (num(v.taxPct) / 100);
      const profit = rev * (num(v.profitPct) / 100);
      const opex = Math.max(0, rev - owner - tax - profit);
      return makeResult(
        `Pay ${usd(owner)} · Tax ${usd(tax)} · Profit ${usd(profit)}`,
        [
          { label: "Owner Pay", value: usd(owner) },
          { label: "Tax Reserve", value: usd(tax) },
          { label: "OpEx Budget", value: usd(opex) },
        ],
        `Profit-First (${usd(rev)}): Owner ${usd(owner)} | Tax ${usd(tax)} | Profit ${usd(profit)} | OpEx ${usd(opex)}`
      );
    },
    checklist: [
      "Transfer buckets on the 10th and 25th of each month",
      "Keep Tax & Profit in separate HYSA accounts",
      "Audit recurring SaaS OpEx every quarter",
      "Take 50% of Profit bucket as quarterly bonus",
    ],
    hook: "Never wonder how much of your business checking account you can actually pay yourself.",
  },
  {
    id: "DP-076",
    slug: "client-milestone-payment-schedule-generator",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Client Milestone Payment Schedule Generator",
    summary: "Generate clean 50/25/25 or 40/30/30 milestone invoice schedules for larger projects.",
    inputs: [
      { key: "projectTotal", label: "Total Project Fee ($)", type: "number", default: 4800, min: 0, step: 100 },
      { key: "depositPct", label: "Kickoff Deposit (%)", type: "number", default: 50, min: 0, step: 5 },
      { key: "midPct", label: "Mid-Point Milestone (%)", type: "number", default: 25, min: 0, step: 5 },
    ],
    compute(v) {
      const total = num(v.projectTotal);
      const m1 = total * (num(v.depositPct) / 100);
      const m2 = total * (num(v.midPct) / 100);
      const m3 = Math.max(0, total - m1 - m2);
      return makeResult(
        `${usd(m1)} / ${usd(m2)} / ${usd(m3)}`,
        [
          { label: "1. Kickoff", value: usd(m1) },
          { label: "2. Mid-Point", value: usd(m2) },
          { label: "3. Final Delivery", value: usd(m3) },
        ],
        `Milestones (${usd(total)}): Kickoff ${usd(m1)} | Mid-Point ${usd(m2)} | Final ${usd(m3)}`
      );
    },
    checklist: [
      "Tie milestones to your delivery dates, not client delays",
      "Collect kickoff invoice before reserving calendar",
      "Release final source files after final payment clears",
      "Automate calendar reminders for each invoice",
    ],
    hook: "Eliminate cashflow dry spells on multi-week client projects.",
  },
  {
    id: "DP-077",
    slug: "virtual-assistant-hourly-package-rollover-tracker",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Virtual Assistant Hourly Package & Rollover Tracker",
    summary: "Track monthly VA package utilization, rollover caps, and overage billing.",
    inputs: [
      { key: "pkgHours", label: "Package Hours / Mo", type: "number", default: 20, min: 1, step: 2 },
      { key: "usedHours", label: "Hours Logged This Mo", type: "number", default: 23.5, min: 0, step: 0.5 },
      { key: "hourlyRate", label: "Package Rate ($/hr)", type: "number", default: 45, min: 0, step: 5 },
    ],
    compute(v) {
      const over = Math.max(0, num(v.usedHours) - num(v.pkgHours));
      const base = num(v.pkgHours) * num(v.hourlyRate);
      const overFee = over * num(v.hourlyRate) * 1.15;
      return makeResult(
        `${usd(base + overFee)} total (${over.toFixed(1)}h overage)`,
        [
          { label: "Base Package", value: usd(base) },
          { label: "Overage (1.15x)", value: usd(overFee) },
          { label: "Remaining Hrs", value: `${Math.max(0, num(v.pkgHours) - num(v.usedHours)).toFixed(1)}h` },
        ],
        `VA Billing: ${usd(base)} base + ${usd(overFee)} overage (${over.toFixed(1)}h) = ${usd(base + overFee)}`
      );
    },
    checklist: [
      "Send weekly Friday hour-balance update",
      "Alert client at 80% package utilization",
      "Cap rollover at 25% for 30 days max",
      "Use Toggl/Clockify for transparent logs",
    ],
    hook: "Never work unbilled overage hours on monthly VA retainers.",
  },
  {
    id: "DP-078",
    slug: "photography-mini-session-slot-gallery-upsell-calc",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Photography Mini-Session Slot & Gallery Upsell Calc",
    summary: "Calculate total revenue from back-to-back 20-minute mini-sessions plus full-gallery upsells.",
    inputs: [
      { key: "slots", label: "Booked Mini Slots (#)", type: "number", default: 10, min: 0, step: 1 },
      { key: "slotPrice", label: "Base Mini-Session ($)", type: "number", default: 225, min: 0, step: 15 },
      { key: "upsellPct", label: "Full-Gallery Upsell (%)", type: "number", default: 40, min: 0, step: 5 },
      { key: "upsellPrice", label: "Gallery Upgrade ($)", type: "number", default: 120, min: 0, step: 10 },
    ],
    compute(v) {
      const base = num(v.slots) * num(v.slotPrice);
      const upsells = Math.round(num(v.slots) * (num(v.upsellPct) / 100)) * num(v.upsellPrice);
      const total = base + upsells;
      return makeResult(
        `${usd(total)} mini-day total`,
        [
          { label: "Base Bookings", value: usd(base) },
          { label: "Gallery Upsells", value: usd(upsells) },
          { label: "Day Total", value: usd(total) },
        ],
        `Mini-Sessions (${num(v.slots)} slots): ${usd(base)} base + ${usd(upsells)} gallery upgrades = ${usd(total)}`
      );
    },
    checklist: [
      "Include 5–8 digital images in base, upsell full gallery",
      "Schedule 5-min buffer between 20-min slots",
      "Collect 100% upfront to prevent no-shows",
      "Deliver sneak peek within 48 hours",
    ],
    hook: "Turn a single Saturday of mini-sessions into a $2,700+ payday.",
  },
  {
    id: "DP-079",
    slug: "value-based-roi-fee-anchor-proposal-calc",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Value-Based ROI Fee Anchor Proposal Calculator",
    summary: "Anchor consulting fees at 10%–15% of projected client revenue gain or cost savings.",
    inputs: [
      { key: "clientValue", label: "Projected 12-Mo Client Gain ($)", type: "number", default: 60000, min: 0, step: 2500 },
      { key: "anchorPct", label: "Fee Anchor (% of Value)", type: "number", default: 12, min: 1, step: 1 },
    ],
    compute(v) {
      const fee = num(v.clientValue) * (num(v.anchorPct) / 100);
      const roi = safeDiv(num(v.clientValue), fee);
      return makeResult(
        `${usd(fee)} fee (${roi.toFixed(1)}x client ROI)`,
        [
          { label: "Recommended Fee", value: usd(fee) },
          { label: "Client Net Gain", value: usd(num(v.clientValue) - fee) },
          { label: "Client ROI", value: `${roi.toFixed(1)}x` },
        ],
        `Value Anchor: ${usd(fee)} fee on ${usd(num(v.clientValue))} impact = ${roi.toFixed(1)}x client ROI`
      );
    },
    checklist: [
      "Quantify the client's cost of inaction on discovery call",
      "Present 3 tiers (Good / Better / Best)",
      "Lead with business outcome, not deliverables list",
      "Guarantee process/milestones, not external market",
    ],
    hook: "Price your consulting on client ROI instead of trading hours for dollars.",
  },
  {
    id: "DP-080",
    slug: "discovery-call-qualification-scope-red-flag-scorer",
    bundleId: "SL-100-B08",
    category: CATEGORY_B08,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Discovery Call Qualification & Scope Red-Flag Scorer",
    summary: "Score prospective clients on budget fit, timeline realism, and decision authority before quoting.",
    inputs: [
      { key: "budgetFit", label: "Budget Fit (1-10)", type: "number", default: 8, min: 0, step: 1 },
      { key: "clarity", label: "Scope Clarity (1-10)", type: "number", default: 7, min: 0, step: 1 },
      { key: "respect", label: "Respect & Urgency (1-10)", type: "number", default: 9, min: 0, step: 1 },
    ],
    compute(v) {
      const score = num(v.budgetFit) + num(v.clarity) + num(v.respect);
      const verdict = score >= 22 ? "Green Light — Send Proposal" : score >= 15 ? "Yellow — Clarify Scope" : "Red Flag — Decline Politely";
      return makeResult(
        `${score}/30 — ${verdict}`,
        [
          { label: "Fit Score", value: `${score}/30` },
          { label: "Decision", value: verdict },
          { label: "Next Step", value: score >= 22 ? "24h Proposal" : "Paid Audit" },
        ],
        `Client Fit: ${score}/30 -> ${verdict}`
      );
    },
    checklist: [
      "Ask budget range before writing custom proposals",
      "Confirm who signs the contract & pays",
      "Watch for 'quick favor' or 'exposure' language",
      "Offer a paid discovery audit for vague scopes",
    ],
    hook: "Spot nightmare clients in 15 minutes before you send a proposal.",
  },
];
