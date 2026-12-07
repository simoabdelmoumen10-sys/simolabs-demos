import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B10 = "E-Commerce, Airbnb & Local Micro-Ops";

export const B10_PRODUCTS = [
  {
    id: "DP-091",
    slug: "ecommerce-break-even-roas-cpa-margin-calc",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 19,
    priceLabel: "$19",
    title: "E-Commerce Break-Even ROAS, CPA & Margin Calculator",
    summary: "Know your exact break-even ROAS and max allowable CPA before scaling Meta or TikTok ads.",
    inputs: [
      { key: "aov", label: "Average Order Value ($)", type: "number", default: 68, min: 0, step: 2 },
      { key: "cogsShip", label: "COGS + Shipping + Pick ($)", type: "number", default: 24, min: 0, step: 1 },
      { key: "procPct", label: "Payment Fee (%)", type: "number", default: 3.2, min: 0, step: 0.1 },
    ],
    compute(v) {
      const aov = num(v.aov);
      const fees = aov * (num(v.procPct) / 100) + 0.3;
      const contrib = Math.max(0, aov - num(v.cogsShip) - fees);
      const marginPct = safeDiv(contrib, aov) * 100;
      const beRoas = safeDiv(aov, contrib);
      return makeResult(
        `Break-Even ROAS: ${beRoas.toFixed(2)}x (Max CPA ${usd(contrib)})`,
        [
          { label: "Gross Profit / Order", value: usd(contrib) },
          { label: "Pre-Ad Margin", value: pct(marginPct) },
          { label: "Break-Even ROAS", value: `${beRoas.toFixed(2)}x` },
        ],
        `AOV ${usd(aov)} | Pre-Ad Profit: ${usd(contrib)} (${pct(marginPct)}) | Break-Even ROAS: ${beRoas.toFixed(2)}x`
      );
    },
    checklist: [
      "Kill ad sets above Max CPA after 2x AOV spend",
      "Raise AOV with 2-pack bundles to lower BE-ROAS",
      "Track blended MER alongside platform ROAS",
      "Include returns % in COGS",
    ],
    hook: "Scale paid ads with math — never burn cash below your break-even ROAS.",
  },
  {
    id: "DP-092",
    slug: "payment-fee-visa-vamp-dispute-ratio-monitor",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Payment Fee + Visa VAMP Dispute Ratio Safety Monitor",
    summary: "Monitor your monthly dispute ratio against Visa's 0.75% VAMP watchlist threshold.",
    inputs: [
      { key: "monthlyTx", label: "Monthly Card Transactions (#)", type: "number", default: 1200, min: 0, step: 50 },
      { key: "disputes", label: "Monthly Disputes (#)", type: "number", default: 5, min: 0, step: 1 },
      { key: "avgOrder", label: "Avg Transaction ($)", type: "number", default: 55, min: 0, step: 5 },
    ],
    compute(v) {
      const ratio = safeDiv(num(v.disputes), num(v.monthlyTx)) * 100;
      const status = num(v.monthlyTx) <= 0 ? "Enter >0 tx" : ratio >= 0.75 ? "WATCHLIST RISK" : "SAFE (<0.75%)";
      const feeExposure = num(v.disputes) * 15;
      return makeResult(
        `${ratio.toFixed(2)}% — ${status}`,
        [
          { label: "Dispute Ratio", value: `${ratio.toFixed(2)}%` },
          { label: "VAMP Status", value: status },
          { label: "Dispute Fees ($15)", value: usd(feeExposure) },
        ],
        `VAMP Monitor: ${num(v.disputes)}/${num(v.monthlyTx)} = ${ratio.toFixed(2)}% (${status})`
      );
    },
    checklist: [
      "Use clear billing descriptor matching brand name",
      "Enable Stripe Radar / 3DS on high-risk orders",
      "Respond to every inquiry within 24h before chargeback",
      "Save delivery tracking & IP logs for evidence",
    ],
    hook: "Stay safely under Visa's 0.75% VAMP threshold before penalties hit.",
  },
  {
    id: "DP-093",
    slug: "inventory-reorder-point-safety-stock-calc",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Inventory Reorder Point, Safety Stock & Lead-Time Calc",
    summary: "Prevent stockouts on hero SKUs using daily velocity, supplier lead time, and safety buffer.",
    inputs: [
      { key: "dailyUnits", label: "Avg Units Sold / Day", type: "number", default: 14, min: 0, step: 1 },
      { key: "leadDays", label: "Supplier Lead Time (days)", type: "number", default: 21, min: 0, step: 1 },
      { key: "safetyDays", label: "Safety Buffer (days)", type: "number", default: 10, min: 0, step: 1 },
    ],
    compute(v) {
      const safetyStock = Math.ceil(num(v.dailyUnits) * num(v.safetyDays));
      const reorderPoint = Math.ceil(num(v.dailyUnits) * num(v.leadDays) + safetyStock);
      return makeResult(
        `Reorder at ${reorderPoint} units (${safetyStock} safety)`,
        [
          { label: "Reorder Point", value: `${reorderPoint} units` },
          { label: "Safety Stock", value: `${safetyStock} units` },
          { label: "30-Day Velocity", value: `${num(v.dailyUnits) * 30} units` },
        ],
        `Inventory: Reorder when stock hits ${reorderPoint} units (includes ${safetyStock} safety buffer)`
      );
    },
    checklist: [
      "Set low-stock alerts at Reorder Point + 10%",
      "Add 14 extra days buffer before Q4 / CNY",
      "Audit dead stock quarterly to free cash",
      "Negotiate 30-day payment terms on repeat POs",
    ],
    hook: "Never stock out your #1 bestseller right when ads start working.",
  },
  {
    id: "DP-094",
    slug: "tiered-aov-bundle-free-shipping-threshold-optimizer",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Tiered AOV Bundle & Free-Shipping Threshold Optimizer",
    summary: "Set your free-shipping threshold 20% above current AOV to lift cart size profitably.",
    inputs: [
      { key: "currentAov", label: "Current AOV ($)", type: "number", default: 46, min: 0, step: 2 },
      { key: "grossMarginPct", label: "Gross Margin (%)", type: "number", default: 65, min: 0, step: 5 },
      { key: "shipCost", label: "Avg Shipping Cost ($)", type: "number", default: 6.5, min: 0, step: 0.5 },
    ],
    compute(v) {
      const suggestedThreshold = Math.ceil((num(v.currentAov) * 1.22) / 5) * 5;
      const netAtThreshold = suggestedThreshold * (num(v.grossMarginPct) / 100) - num(v.shipCost);
      return makeResult(
        `Set Free Shipping at ${usd(suggestedThreshold)}`,
        [
          { label: "Suggested Threshold", value: usd(suggestedThreshold) },
          { label: "Net Profit @ Threshold", value: usd(netAtThreshold) },
          { label: "AOV Lift Target", value: "+22%" },
        ],
        `Threshold: ${usd(suggestedThreshold)} -> Net Profit ${usd(netAtThreshold)} after ${usd(num(v.shipCost))} shipping`
      );
    },
    checklist: [
      "Add dynamic progress bar in slide-out cart",
      "Offer $12–$18 impulse add-ons inside cart drawer",
      "Exclude oversized/heavy SKUs if needed",
      "Test threshold for 14 days and compare profit/order",
    ],
    hook: "Lift average order value by 18%–25% with a smart free-shipping bar.",
  },
  {
    id: "DP-095",
    slug: "airbnb-short-term-rental-occupancy-net-yield-calc",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 29,
    priceLabel: "$29",
    title: "Airbnb & Short-Term Rental Occupancy & Net Yield Calc",
    summary: "Model monthly STR cashflow from ADR, occupancy %, cleaning, mortgage, and platform fees.",
    inputs: [
      { key: "adr", label: "Avg Nightly Rate ($)", type: "number", default: 175, min: 0, step: 5 },
      { key: "occupancyPct", label: "Occupancy (%)", type: "number", default: 68, min: 0, step: 2 },
      { key: "fixedCosts", label: "Rent/Mortgage + Utils ($/mo)", type: "number", default: 2100, min: 0, step: 50 },
    ],
    compute(v) {
      const nights = Math.round(30 * (num(v.occupancyPct) / 100));
      const gross = nights * num(v.adr);
      const hostFee = gross * 0.03;
      const net = gross - hostFee - num(v.fixedCosts);
      return makeResult(
        `${usd(net)}/mo net (${nights} nights)`,
        [
          { label: "Booked Nights", value: `${nights}/mo` },
          { label: "Gross Booking", value: usd(gross) },
          { label: "Net Cashflow", value: usd(net) },
        ],
        `STR (${nights} nights @ ${usd(num(v.adr))}): ${usd(gross)} gross -> ${usd(net)}/mo net`
      );
    },
    checklist: [
      "Verify city STR permit & HOA rules first",
      "Use dynamic pricing for weekends & local events",
      "Pass cleaning fee directly to turnover crew",
      "Keep 2 months of fixed costs in reserve",
    ],
    hook: "Stress-test any Airbnb deal at 55%–70% occupancy before signing.",
  },
  {
    id: "DP-096",
    slug: "coffee-cart-food-popup-per-serving-margin-estimator",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Coffee Cart & Food Pop-Up Per-Serving Margin Estimator",
    summary: "Calculate beverage/food COGS, cup/lid cost, and event net profit for mobile pop-ups.",
    inputs: [
      { key: "drinkPrice", label: "Avg Drink / Item Price ($)", type: "number", default: 6.5, min: 0, step: 0.25 },
      { key: "cogsPerDrink", label: "Ingredients + Cup/Lid ($)", type: "number", default: 1.45, min: 0, step: 0.05 },
      { key: "servings", label: "Event Servings Sold (#)", type: "number", default: 160, min: 0, step: 10 },
      { key: "eventFee", label: "Event Space / Generator ($)", type: "number", default: 150, min: 0, step: 25 },
    ],
    compute(v) {
      const gross = num(v.servings) * num(v.drinkPrice);
      const mat = num(v.servings) * num(v.cogsPerDrink);
      const net = gross - mat - num(v.eventFee);
      return makeResult(
        `${usd(net)} event net`,
        [
          { label: "Gross Sales", value: usd(gross) },
          { label: "Drink COGS", value: usd(mat) },
          { label: "Net Profit", value: usd(net) },
        ],
        `Pop-Up (${num(v.servings)} drinks): ${usd(gross)} gross - ${usd(mat + num(v.eventFee))} costs = ${usd(net)} net`
      );
    },
    checklist: [
      "Limit menu to 5 fast-pour drinks to keep line moving",
      "Charge +$1 for oat/almond milk & cold foam",
      "Bring 20% extra ice & cups",
      "Pitch private wedding coffee-cart packages ($900+)",
    ],
    hook: "Price mobile coffee & matcha pop-ups for 75%+ gross drink margins.",
  },
  {
    id: "DP-097",
    slug: "residential-cleaning-sqft-deep-clean-crew-pricer",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Residential Cleaning Sq-Ft & Deep-Clean Crew Pricer",
    summary: "Quote standard, deep-clean, and move-out cleanings by square footage and crew hours.",
    inputs: [
      { key: "sqFt", label: "Home Square Footage", type: "number", default: 2000, min: 0, step: 100 },
      { key: "ratePerSqFt", label: "Base Rate ($/sq ft)", type: "number", default: 0.12, min: 0, step: 0.01 },
      { key: "deepCleanMult", label: "Deep-Clean Multiplier", type: "number", default: 1.5, min: 1, step: 0.1 },
    ],
    compute(v) {
      const standard = num(v.sqFt) * num(v.ratePerSqFt);
      const deep = standard * num(v.deepCleanMult);
      return makeResult(
        `Standard ${usd(standard)} · Deep ${usd(deep)}`,
        [
          { label: "Standard Clean", value: usd(standard) },
          { label: "Deep / Move-Out", value: usd(deep) },
          { label: "Biweekly Discount", value: usd(standard * 0.9) },
        ],
        `Cleaning (${num(v.sqFt)} sq ft): Standard ${usd(standard)} | Deep Clean ${usd(deep)}`
      );
    },
    checklist: [
      "Require initial deep clean before recurring biweekly",
      "Add flat fees for inside oven, fridge & pet hair",
      "Confirm parking & entry instructions 24h prior",
      "Send before/after photo checklist",
    ],
    hook: "Quote residential cleanings consistently in 15 seconds.",
  },
  {
    id: "DP-098",
    slug: "pet-grooming-dog-walking-daily-route-optimizer",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Pet Grooming & Dog-Walking Daily Route Optimizer",
    summary: "Calculate daily net earnings from dog walks or mobile grooming stops after mileage.",
    inputs: [
      { key: "stopsDay", label: "Walks / Grooms Per Day", type: "number", default: 7, min: 0, step: 1 },
      { key: "avgFee", label: "Avg Fee / Visit ($)", type: "number", default: 32, min: 0, step: 2 },
      { key: "dailyMiles", label: "Daily Route Miles", type: "number", default: 24, min: 0, step: 2 },
    ],
    compute(v) {
      const gross = num(v.stopsDay) * num(v.avgFee);
      const milesCost = num(v.dailyMiles) * 0.67;
      const net = gross - milesCost;
      return makeResult(
        `${usd(net)}/day net (${usd(net * 20)}/mo)`,
        [
          { label: "Daily Gross", value: usd(gross) },
          { label: "Mileage Cost", value: usd(milesCost) },
          { label: "Daily Net", value: usd(net) },
        ],
        `Pet Route (${num(v.stopsDay)} stops, ${num(v.dailyMiles)} mi): ${usd(net)}/day net`
      );
    },
    checklist: [
      "Cluster clients within a 5-mile radius",
      "Charge +$12 per additional dog in same household",
      "Carry pet first-aid kit & spare leashes",
      "Send cute photo update after every visit",
    ],
    hook: "Maximize daily route density and cut windshield time.",
  },
  {
    id: "DP-099",
    slug: "tutoring-center-seat-utilization-tuition-forecaster",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Tutoring Center Seat Utilization & Tuition Forecaster",
    summary: "Forecast monthly tutoring MRR from enrolled students, monthly tuition, and tutor payroll.",
    inputs: [
      { key: "students", label: "Active Enrolled Students", type: "number", default: 42, min: 0, step: 2 },
      { key: "monthlyTuition", label: "Monthly Tuition ($)", type: "number", default: 240, min: 0, step: 10 },
      { key: "payrollPct", label: "Tutor Payroll (%)", type: "number", default: 35, min: 0, step: 5 },
    ],
    compute(v) {
      const gross = num(v.students) * num(v.monthlyTuition);
      const payroll = gross * (num(v.payrollPct) / 100);
      const grossProfit = gross - payroll;
      return makeResult(
        `${usd(grossProfit)}/mo gross profit`,
        [
          { label: "Monthly Tuition", value: usd(gross) },
          { label: "Tutor Payroll", value: usd(payroll) },
          { label: "Gross Profit", value: usd(grossProfit) },
        ],
        `Tutoring (${num(v.students)} students): ${usd(gross)} MRR - ${usd(payroll)} payroll = ${usd(grossProfit)} gross profit`
      );
    },
    checklist: [
      "Use 3:1 small-group pods to double margin",
      "Bill monthly recurring tuition on the 1st",
      "Send parent progress report every 4 weeks",
      "Offer summer math/reading bridge camps",
    ],
    hook: "Model your tutoring center's monthly profit at 40, 60, or 80 students.",
  },
  {
    id: "DP-100",
    slug: "rental-property-cash-on-cash-return-capex-analyzer",
    bundleId: "SL-100-B10",
    category: CATEGORY_B10,
    priceUsd: 29,
    priceLabel: "$29",
    title: "Rental Property Cash-on-Cash Return & CapEx Analyzer",
    summary: "Evaluate long-term rental cashflow, CapEx reserves, and annual Cash-on-Cash return %.",
    inputs: [
      { key: "cashInvested", label: "Total Cash Invested ($)", type: "number", default: 55000, min: 1, step: 2500 },
      { key: "monthlyRent", label: "Monthly Rent ($)", type: "number", default: 2250, min: 0, step: 50 },
      { key: "piti", label: "Mortgage + Tax + Ins ($/mo)", type: "number", default: 1550, min: 0, step: 50 },
      { key: "capexMaintPct", label: "CapEx + Maint Reserve (%)", type: "number", default: 12, min: 0, step: 1 },
    ],
    compute(v) {
      const reserve = num(v.monthlyRent) * (num(v.capexMaintPct) / 100);
      const monthlyCf = num(v.monthlyRent) - num(v.piti) - reserve;
      const annualCf = monthlyCf * 12;
      const coc = safeDiv(annualCf, num(v.cashInvested, 1)) * 100;
      return makeResult(
        `${pct(coc)} Cash-on-Cash (${usd(monthlyCf)}/mo)`,
        [
          { label: "Monthly Cashflow", value: usd(monthlyCf) },
          { label: "Annual Cashflow", value: usd(annualCf) },
          { label: "Cash-on-Cash", value: pct(coc) },
        ],
        `Rental Deal: ${usd(monthlyCf)}/mo (${usd(annualCf)}/yr) on ${usd(num(v.cashInvested))} = ${pct(coc)} CoC`
      );
    },
    checklist: [
      "Always include 10%–15% CapEx/vacancy reserve",
      "Verify property taxes post-sale reassessment",
      "Get 2 insurance quotes before closing",
      "Screen tenants with 3x rent-to-income check",
    ],
    hook: "Underwrite rental properties honestly with built-in CapEx reserves.",
  },
];
