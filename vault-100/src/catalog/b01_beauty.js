import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B01 = "Beauty, Lash, Nail & Salon Studio";

export const B01_PRODUCTS = [
  {
    id: "DP-001",
    slug: "lash-extension-time-fill-profit-calculator",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Lash Extension Time & Fill Profit Calculator",
    summary: "Calculate net hourly profit after lash trays, adhesive, disposables, and chair overhead.",
    inputs: [
      { key: "servicePrice", label: "Fill / Full Set Price ($)", type: "number", default: 110, min: 0, step: 1 },
      { key: "minutes", label: "Appointment Time (min)", type: "number", default: 90, min: 0, step: 5 },
      { key: "supplyCost", label: "Tray & Glue Cost ($)", type: "number", default: 11, min: 0, step: 0.5 },
      { key: "overheadPct", label: "Studio Overhead (%)", type: "number", default: 15, min: 0, step: 1 },
    ],
    compute(v) {
      const price = num(v.servicePrice);
      const hrs = safeDiv(num(v.minutes), 60);
      const supply = num(v.supplyCost);
      const overhead = price * (num(v.overheadPct) / 100);
      const net = price - supply - overhead;
      const hourly = safeDiv(net, hrs);
      return makeResult(
        `${usd(hourly)}/hr net`,
        [
          { label: "Net Profit / Set", value: usd(net) },
          { label: "Effective Hourly", value: `${usd(hourly)}/hr` },
          { label: "Margin", value: pct(safeDiv(net, price) * 100) },
        ],
        `Set Price: ${usd(price)} | Net Profit: ${usd(net)} | Effective Hourly: ${usd(hourly)}/hr`
      );
    },
    checklist: [
      "Time your last 5 fills from greet to checkout",
      "Include microbrushes, pads, and lash bath in supply cost",
      "Raise prices if net hourly falls below target",
      "Offer 2-week vs 3-week fill tiers clearly",
    ],
    hook: "Stop underpricing 90-minute lash fills — see your real hourly take-home.",
  },
  {
    id: "DP-002",
    slug: "nail-tech-gel-acrylic-cost-per-set",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Nail Tech Gel & Acrylic Cost-Per-Set Estimator",
    summary: "Price structured gel, acrylic, and nail-art tiers without eating supply and soak-off costs.",
    inputs: [
      { key: "setPrice", label: "Menu Set Price ($)", type: "number", default: 85, min: 0, step: 1 },
      { key: "artAddon", label: "Nail Art Add-On ($)", type: "number", default: 20, min: 0, step: 1 },
      { key: "productCost", label: "Gel/Tips/Files Cost ($)", type: "number", default: 9.5, min: 0, step: 0.5 },
      { key: "minutes", label: "Chair Time (min)", type: "number", default: 80, min: 0, step: 5 },
    ],
    compute(v) {
      const rev = num(v.setPrice) + num(v.artAddon);
      const cost = num(v.productCost);
      const net = rev - cost;
      const hourly = safeDiv(net, safeDiv(num(v.minutes), 60));
      return makeResult(
        `${usd(net)} net (${usd(hourly)}/hr)`,
        [
          { label: "Total Ticket", value: usd(rev) },
          { label: "Net After Supplies", value: usd(net) },
          { label: "Hourly Rate", value: `${usd(hourly)}/hr` },
        ],
        `Ticket: ${usd(rev)} | Supplies: ${usd(cost)} | Net: ${usd(net)} (${usd(hourly)}/hr)`
      );
    },
    checklist: [
      "Price nail art by tier (Tier 1–3) instead of guessing",
      "Charge separately for foreign acrylic/gel removal",
      "Track chrome, charms, and builder gel usage",
      "Set minimum deposit for 90+ minute art sets",
    ],
    hook: "Turn intricate nail art into predictable profit per minute.",
  },
  {
    id: "DP-003",
    slug: "hair-colorist-bowl-gram-margin-tracker",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Hair Colorist Bowl & Gram Formula Margin Tracker",
    summary: "Measure exact color grams, developer, bond-builder, and foil cost per balayage or gloss.",
    inputs: [
      { key: "ticketPrice", label: "Color Service Price ($)", type: "number", default: 220, min: 0, step: 5 },
      { key: "gramsUsed", label: "Color + Lightener (g)", type: "number", default: 95, min: 0, step: 5 },
      { key: "costPerGram", label: "Avg Cost per Gram ($)", type: "number", default: 0.32, min: 0, step: 0.01 },
      { key: "extraBowls", label: "Extra Bowls Billed ($)", type: "number", default: 25, min: 0, step: 5 },
    ],
    compute(v) {
      const rev = num(v.ticketPrice) + num(v.extraBowls);
      const mat = num(v.gramsUsed) * num(v.costPerGram);
      const net = rev - mat;
      return makeResult(
        `${usd(net)} net after color`,
        [
          { label: "Total Billed", value: usd(rev) },
          { label: "Bowl Cost", value: usd(mat) },
          { label: "Gross Margin", value: pct(safeDiv(net, rev) * 100) },
        ],
        `Billed: ${usd(rev)} | Color Cost (${num(v.gramsUsed)}g): ${usd(mat)} | Net: ${usd(net)}`
      );
    },
    checklist: [
      "Weigh every bowl on a digital salon scale",
      "Separate product-charge from service-labor on receipts",
      "Bill extra bowls for high-density or long hair",
      "Audit bond-builder shots per appointment",
    ],
    hook: "Stop giving away $30 of extra color bowls on thick-hair balayage.",
  },
  {
    id: "DP-004",
    slug: "medspa-facial-package-tier-builder",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 19,
    priceLabel: "$19",
    title: "MedSpa & Facial Package Tier Builder",
    summary: "Bundle 3-pack and 6-pack facials with upfront cashflow modeling and discount guardrails.",
    inputs: [
      { key: "singlePrice", label: "Single Facial Price ($)", type: "number", default: 165, min: 0, step: 5 },
      { key: "sessions", label: "Sessions in Package", type: "number", default: 4, min: 0, step: 1 },
      { key: "discountPct", label: "Package Discount (%)", type: "number", default: 12, min: 0, step: 1 },
      { key: "backbarPerVisit", label: "Backbar Cost / Visit ($)", type: "number", default: 22, min: 0, step: 1 },
    ],
    compute(v) {
      const single = num(v.singlePrice);
      const count = num(v.sessions);
      const disc = num(v.discountPct) / 100;
      const pkgPrice = single * count * (1 - disc);
      const totalBackbar = num(v.backbarPerVisit) * count;
      const net = pkgPrice - totalBackbar;
      return makeResult(
        `${usd(pkgPrice)} upfront (${usd(net)} net)`,
        [
          { label: "Package Price", value: usd(pkgPrice) },
          { label: "Per-Visit Rate", value: usd(safeDiv(pkgPrice, count)) },
          { label: "Net After Backbar", value: usd(net) },
        ],
        `Package (${count}x): ${usd(pkgPrice)} | Client Saves: ${usd(single * count - pkgPrice)} | Net: ${usd(net)}`
      );
    },
    checklist: [
      "Set 6-month expiration window on prepaid series",
      "Include 1 travel-size SPF or serum to boost perceived value",
      "Collect full payment or 2-split at consultation",
      "Book all series dates before client leaves",
    ],
    hook: "Lock in 4-to-6 visits upfront without slashing your treatment margin.",
  },
  {
    id: "DP-005",
    slug: "salon-chair-rental-vs-commission-split",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Salon Chair Rental vs Commission Split Analyzer",
    summary: "Compare weekly booth rent against salon commission splits at your exact monthly revenue.",
    inputs: [
      { key: "monthlyRev", label: "Monthly Service Revenue ($)", type: "number", default: 6500, min: 0, step: 100 },
      { key: "commissionPct", label: "Commission Split (%)", type: "number", default: 50, min: 0, step: 1 },
      { key: "weeklyRent", label: "Weekly Booth Rent ($)", type: "number", default: 275, min: 0, step: 10 },
      { key: "monthlySupplies", label: "Booth Supplies/Mo ($)", type: "number", default: 450, min: 0, step: 25 },
    ],
    compute(v) {
      const rev = num(v.monthlyRev);
      const commTake = rev * (num(v.commissionPct) / 100);
      const rentCost = num(v.weeklyRent) * 4.33 + num(v.monthlySupplies);
      const boothTake = rev - rentCost;
      const diff = boothTake - commTake;
      const winner = diff >= 0 ? `Booth Rent (+${usd(diff)}/mo)` : `Commission (+${usd(-diff)}/mo)`;
      return makeResult(
        winner,
        [
          { label: "Commission Take-Home", value: usd(commTake) },
          { label: "Booth Rent Take-Home", value: usd(boothTake) },
          { label: "Monthly Difference", value: usd(diff) },
        ],
        `Winner: ${winner} | Commission: ${usd(commTake)} vs Booth: ${usd(boothTake)}`
      );
    },
    checklist: [
      "Verify whether booking software & card fees are included",
      "Factor 2 weeks of unpaid vacation into annual booth rent",
      "Check if retail commission differs from service split",
      "Review non-compete and client-list ownership terms",
    ],
    hook: "Know the exact monthly revenue where booth rent beats a 50/50 split.",
  },
  {
    id: "DP-006",
    slug: "bridal-hair-makeup-trial-travel-quote",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Bridal Hair & Makeup Trial + Travel Quote Builder",
    summary: "Generate transparent bridal party quotes with trial fees, assistant rates, and mileage.",
    inputs: [
      { key: "brideRate", label: "Bride Hair + Makeup ($)", type: "number", default: 420, min: 0, step: 10 },
      { key: "bridesmaids", label: "Bridesmaids / Moms (#)", type: "number", default: 5, min: 0, step: 1 },
      { key: "partyRate", label: "Per-Person Rate ($)", type: "number", default: 160, min: 0, step: 5 },
      { key: "travelMiles", label: "Round-Trip Miles", type: "number", default: 45, min: 0, step: 5 },
    ],
    compute(v) {
      const partyTotal = num(v.bridesmaids) * num(v.partyRate);
      const travelFee = num(v.travelMiles) * 0.75;
      const total = num(v.brideRate) + partyTotal + travelFee;
      const deposit = total * 0.5;
      return makeResult(
        `${usd(total)} quote (${usd(deposit)} retainer)`,
        [
          { label: "Total Quote", value: usd(total) },
          { label: "50% Retainer", value: usd(deposit) },
          { label: "Travel Fee", value: usd(travelFee) },
        ],
        `Bridal Quote: ${usd(total)} | 50% Retainer: ${usd(deposit)} | Balance Due 14 Days Prior: ${usd(total - deposit)}`
      );
    },
    checklist: [
      "Require non-refundable 50% retainer to hold date",
      "Add early-morning start fee before 6:30 AM",
      "Include parking/valet reimbursement clause",
      "Lock final headcount 30 days before wedding",
    ],
    hook: "Send polished bridal quotes in 30 seconds without forgetting travel fees.",
  },
  {
    id: "DP-007",
    slug: "waxing-sugaring-speed-slot-revenue-planner",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Waxing & Sugaring Speed-Slot Revenue Planner",
    summary: "Model daily revenue capacity from 15-minute and 30-minute speed-waxing appointment blocks.",
    inputs: [
      { key: "avgTicket", label: "Avg Wax Ticket ($)", type: "number", default: 62, min: 0, step: 1 },
      { key: "slotsPerDay", label: "Booked Slots / Day", type: "number", default: 11, min: 0, step: 1 },
      { key: "daysPerWeek", label: "Work Days / Week", type: "number", default: 4, min: 0, step: 1 },
      { key: "waxCostPct", label: "Wax & Strips (%)", type: "number", default: 7, min: 0, step: 1 },
    ],
    compute(v) {
      const daily = num(v.avgTicket) * num(v.slotsPerDay);
      const weekly = daily * num(v.daysPerWeek);
      const netWeekly = weekly * (1 - num(v.waxCostPct) / 100);
      return makeResult(
        `${usd(netWeekly)}/wk net`,
        [
          { label: "Daily Gross", value: usd(daily) },
          { label: "Weekly Gross", value: usd(weekly) },
          { label: "Weekly Net", value: usd(netWeekly) },
        ],
        `Daily: ${usd(daily)} | Weekly Gross: ${usd(weekly)} | Weekly Net: ${usd(netWeekly)}`
      );
    },
    checklist: [
      "Group 15-min brow/lip add-ons between Brazilian slots",
      "Pre-book 4-week maintenance before client exits",
      "Offer ingrown-serum retail add-on at checkout",
      "Keep 2-minute room turnover kit ready",
    ],
    hook: "Turn 15-minute speed slots into a predictable $3k+/week waxing schedule.",
  },
  {
    id: "DP-008",
    slug: "salon-no-show-deposit-cancellation-calc",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Salon No-Show Deposit & Cancellation Fee Calculator",
    summary: "Quantify annual lost revenue from no-shows and set the exact deposit percentage to protect your chair.",
    inputs: [
      { key: "avgTicket", label: "Avg Appointment ($)", type: "number", default: 95, min: 0, step: 5 },
      { key: "noShowsMonth", label: "No-Shows / Month", type: "number", default: 4, min: 0, step: 1 },
      { key: "depositPct", label: "Proposed Deposit (%)", type: "number", default: 30, min: 0, step: 5 },
    ],
    compute(v) {
      const monthlyLoss = num(v.avgTicket) * num(v.noShowsMonth);
      const annualLoss = monthlyLoss * 12;
      const depositAmt = num(v.avgTicket) * (num(v.depositPct) / 100);
      return makeResult(
        `${usd(annualLoss)}/yr at risk`,
        [
          { label: "Monthly Loss", value: usd(monthlyLoss) },
          { label: "Annual Loss", value: usd(annualLoss) },
          { label: "Deposit Per Booking", value: usd(depositAmt) },
        ],
        `No-Shows Risk: ${usd(annualLoss)}/yr | Recommended Deposit (${num(v.depositPct)}%): ${usd(depositAmt)}`
      );
    },
    checklist: [
      "Require card-on-file or 30% deposit for new clients",
      "Send automated 48h & 24h SMS/WhatsApp confirmations",
      "Enforce 24-hour reschedule cutoff consistently",
      "Keep a same-day waitlist broadcast list",
    ],
    hook: "See how much 4 missed appointments a month actually cost you every year.",
  },
  {
    id: "DP-009",
    slug: "backbar-retail-homecare-upsell-tracker",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Backbar Retail Homecare Upsell Commission Tracker",
    summary: "Calculate extra monthly income from recommending cleansers, lash serums, and cuticle oils.",
    inputs: [
      { key: "clientsMonth", label: "Clients / Month", type: "number", default: 85, min: 0, step: 5 },
      { key: "attachRatePct", label: "Retail Attach Rate (%)", type: "number", default: 25, min: 0, step: 5 },
      { key: "avgRetail", label: "Avg Retail Basket ($)", type: "number", default: 42, min: 0, step: 2 },
      { key: "marginPct", label: "Your Retail Margin (%)", type: "number", default: 45, min: 0, step: 5 },
    ],
    compute(v) {
      const buyers = num(v.clientsMonth) * (num(v.attachRatePct) / 100);
      const grossRetail = buyers * num(v.avgRetail);
      const profit = grossRetail * (num(v.marginPct) / 100);
      return makeResult(
        `${usd(profit)}/mo extra profit`,
        [
          { label: "Retail Buyers", value: buyers.toFixed(0) },
          { label: "Gross Retail", value: usd(grossRetail) },
          { label: "Net Retail Profit", value: usd(profit) },
        ],
        `Retail Sales: ${usd(grossRetail)}/mo (${buyers.toFixed(0)} clients) | Your Profit: ${usd(profit)}/mo`
      );
    },
    checklist: [
      "Place top 3 hero products at eye level by checkout",
      "Hand client the product during consultation",
      "Bundle 2-step homecare at $5 off",
      "Track top-selling SKU each month",
    ],
    hook: "Add $400–$800/month in retail profit without adding a single hour to your week.",
  },
  {
    id: "DP-010",
    slug: "beauty-studio-vip-membership-mrr-modeler",
    bundleId: "SL-100-B01",
    category: CATEGORY_B01,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Beauty Studio VIP Membership & Monthly MRR Modeler",
    summary: "Design a recurring monthly facial, blowout, or brow membership with predictable cashflow.",
    inputs: [
      { key: "tierPrice", label: "Monthly Membership ($)", type: "number", default: 89, min: 0, step: 5 },
      { key: "members", label: "Active VIP Members", type: "number", default: 35, min: 0, step: 5 },
      { key: "churnPct", label: "Monthly Churn (%)", type: "number", default: 5, min: 0, step: 1 },
      { key: "addonPerVisit", label: "Avg Member Add-On ($)", type: "number", default: 18, min: 0, step: 2 },
    ],
    compute(v) {
      const mrr = num(v.tierPrice) * num(v.members);
      const addons = num(v.members) * num(v.addonPerVisit);
      const totalMonthly = mrr + addons;
      const annual = totalMonthly * 12;
      return makeResult(
        `${usd(totalMonthly)}/mo recurring`,
        [
          { label: "Base MRR", value: usd(mrr) },
          { label: "With Add-Ons", value: usd(totalMonthly) },
          { label: "Annual Run-Rate", value: usd(annual) },
        ],
        `Base MRR: ${usd(mrr)} | With Add-Ons: ${usd(totalMonthly)}/mo | Annualized: ${usd(annual)}`
      );
    },
    checklist: [
      "Include 10% off retail + priority weekend booking",
      "Allow 1 rollover credit up to 60 days",
      "Set 3-month minimum commitment",
      "Pitch VIP tier right after a great transformation",
    ],
    hook: "Build recurring studio cashflow that pays rent before the 1st of the month.",
  },
];
