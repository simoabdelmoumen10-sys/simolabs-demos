import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B05 = "Kids, Parents, Homeschool & Family Command";

export const B05_PRODUCTS = [
  {
    id: "DP-041",
    slug: "kids-allowance-save-spend-give-chore-calc",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Kids Allowance, Save-Spend-Give & Chore Star Calc",
    summary: "Teach kids money habits by splitting weekly allowance into Save, Spend, and Give jars.",
    inputs: [
      { key: "weeklyAllowance", label: "Weekly Allowance ($)", type: "number", default: 12, min: 0, step: 1 },
      { key: "savePct", label: "Save Jar (%)", type: "number", default: 40, min: 0, step: 5 },
      { key: "givePct", label: "Give Jar (%)", type: "number", default: 10, min: 0, step: 5 },
    ],
    compute(v) {
      const total = num(v.weeklyAllowance);
      const save = total * (num(v.savePct) / 100);
      const give = total * (num(v.givePct) / 100);
      const spend = Math.max(0, total - save - give);
      return makeResult(
        `Save ${usd(save)} · Spend ${usd(spend)} · Give ${usd(give)}`,
        [
          { label: "Save / Wk", value: usd(save) },
          { label: "Spend / Wk", value: usd(spend) },
          { label: "Annual Saved", value: usd(save * 52) },
        ],
        `Weekly Split (${usd(total)}): Save ${usd(save)} | Spend ${usd(spend)} | Give ${usd(give)}`
      );
    },
    checklist: [
      "Use 3 clear mason jars for visual learning",
      "Pay allowance in small bills for easy splitting",
      "Track a 4-week toy or bike savings goal",
      "Review jars together every Sunday",
    ],
    hook: "Build lifelong money habits with a simple 3-jar allowance system.",
  },
  {
    id: "DP-042",
    slug: "back-to-school-uniform-supplies-tech-budgeter",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Back-to-School Uniform, Supplies & Tech Budgeter",
    summary: "Budget school clothes, backpacks, classroom lists, and tech fees across multiple kids.",
    inputs: [
      { key: "kidsCount", label: "School-Age Kids (#)", type: "number", default: 2, min: 1, step: 1 },
      { key: "clothesPerKid", label: "Clothes & Shoes / Kid ($)", type: "number", default: 160, min: 0, step: 10 },
      { key: "suppliesPerKid", label: "Supplies & Bag / Kid ($)", type: "number", default: 75, min: 0, step: 5 },
      { key: "techFees", label: "Tech / Activity Fees ($)", type: "number", default: 90, min: 0, step: 10 },
    ],
    compute(v) {
      const perKid = num(v.clothesPerKid) + num(v.suppliesPerKid);
      const total = perKid * num(v.kidsCount) + num(v.techFees);
      return makeResult(
        `${usd(total)} total back-to-school`,
        [
          { label: "Per-Kid Cost", value: usd(perKid) },
          { label: "Tech / Fees", value: usd(num(v.techFees)) },
          { label: "Grand Total", value: usd(total) },
        ],
        `Back-to-School (${num(v.kidsCount)} kids): ${usd(total)} total`
      );
    },
    checklist: [
      "Shop your own closets before buying new",
      "Check state tax-free weekend dates",
      "Buy bulk crayons/notebooks during July loss-leaders",
      "Label lunchboxes, jackets & water bottles",
    ],
    hook: "Conquer back-to-school shopping in one trip without blowing August's budget.",
  },
  {
    id: "DP-043",
    slug: "family-weekly-meal-prep-cost-per-serving",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Family Weekly Meal-Prep & Cost-Per-Serving Planner",
    summary: "Compare home-cooked family meal cost per serving against takeout to save $400+/month.",
    inputs: [
      { key: "weeklyGrocery", label: "Weekly Grocery Spend ($)", type: "number", default: 195, min: 0, step: 10 },
      { key: "familySize", label: "People Fed (#)", type: "number", default: 4, min: 1, step: 1 },
      { key: "homeMealsWeek", label: "Home Dinners / Week", type: "number", default: 6, min: 1, step: 1 },
    ],
    compute(v) {
      const servings = num(v.familySize) * num(v.homeMealsWeek) * 2;
      const perServing = safeDiv(num(v.weeklyGrocery), servings);
      return makeResult(
        `${usd(perServing)}/serving`,
        [
          { label: "Weekly Servings", value: `${servings}` },
          { label: "Cost / Serving", value: usd(perServing) },
          { label: "Monthly Grocery", value: usd(num(v.weeklyGrocery) * 4.33) },
        ],
        `Meal Math: ${usd(perServing)}/serving across ${servings} weekly portions`
      );
    },
    checklist: [
      "Plan 1 'clean-out-the-fridge' soup or bowl night",
      "Shop pantry & freezer before writing grocery list",
      "Double 1 casserole weekly to freeze half",
      "Keep 2 emergency 15-min pantry dinners",
    ],
    hook: "See your exact cost per serving and cut food waste by 30%.",
  },
  {
    id: "DP-044",
    slug: "newborn-feeding-diaper-stockpile-nursery-estimator",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Newborn Feeding, Diaper Stockpile & Nursery Estimator",
    summary: "Estimate monthly diapers, wipes, formula/nursing supplies, and nursery setup costs.",
    inputs: [
      { key: "diapersPerDay", label: "Diapers / Day", type: "number", default: 9, min: 0, step: 1 },
      { key: "costPerDiaper", label: "Cost / Diaper ($)", type: "number", default: 0.28, min: 0, step: 0.02 },
      { key: "feedingMonthly", label: "Formula / Supplies / Mo ($)", type: "number", default: 140, min: 0, step: 10 },
    ],
    compute(v) {
      const monthlyDiapers = num(v.diapersPerDay) * 30;
      const diaperSpend = monthlyDiapers * num(v.costPerDiaper);
      const total = diaperSpend + num(v.feedingMonthly);
      return makeResult(
        `${usd(total)}/mo (${monthlyDiapers} diapers)`,
        [
          { label: "Diapers / Month", value: `${monthlyDiapers}` },
          { label: "Diaper Spend", value: usd(diaperSpend) },
          { label: "Monthly Total", value: usd(total) },
        ],
        `Newborn Monthly: ${monthlyDiapers} diapers (${usd(diaperSpend)}) + ${usd(num(v.feedingMonthly))} feeding = ${usd(total)}/mo`
      );
    },
    checklist: [
      "Use Target/Costco bulk boxes for Size 1–3",
      "Keep receipts for unopened Newborn packs to exchange",
      "Set up upstairs & downstairs diaper caddies",
      "Check FSA/HSA eligibility for breast pumps & pads",
    ],
    hook: "Budget newborn essentials accurately before baby arrives.",
  },
  {
    id: "DP-045",
    slug: "homeschool-annual-hours-attendance-tracker",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Homeschool Annual Hours & Attendance Compliance Tracker",
    summary: "Track required instructional days, weekly hours, and curriculum budget per student.",
    inputs: [
      { key: "requiredDays", label: "State Required Days", type: "number", default: 180, min: 1, step: 5 },
      { key: "daysLogged", label: "Days Completed", type: "number", default: 72, min: 0, step: 5 },
      { key: "hoursPerDay", label: "Avg Hours / Day", type: "number", default: 4.5, min: 0, step: 0.5 },
    ],
    compute(v) {
      const loggedHrs = num(v.daysLogged) * num(v.hoursPerDay);
      const remaining = Math.max(0, num(v.requiredDays) - num(v.daysLogged));
      const progress = pct(safeDiv(num(v.daysLogged), num(v.requiredDays, 180)) * 100);
      return makeResult(
        `${progress} complete · ${loggedHrs.toFixed(0)} hrs logged`,
        [
          { label: "Completion", value: progress },
          { label: "Hours Logged", value: `${loggedHrs.toFixed(0)}h` },
          { label: "Days Remaining", value: `${remaining}` },
        ],
        `Homeschool Log: ${num(v.daysLogged)}/${num(v.requiredDays)} days (${progress}) | ${loggedHrs.toFixed(0)} instructional hours`
      );
    },
    checklist: [
      "Log field trips & co-op days as instructional hours",
      "Save 3 writing/math work samples per quarter",
      "Schedule 1 catch-up buffer week every 6 weeks",
      "Export attendance summary at year-end",
    ],
    hook: "Stay 100% compliant with state homeschool logs in 2 minutes a week.",
  },
  {
    id: "DP-046",
    slug: "after-school-sports-music-tutoring-budgeter",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 12,
    priceLabel: "$12",
    title: "After-School Sports, Music & Tutoring Budgeter",
    summary: "Calculate true annual cost of kids' activities including gear, recitals, and tournament travel.",
    inputs: [
      { key: "monthlyTuition", label: "Monthly Lessons / Club ($)", type: "number", default: 165, min: 0, step: 5 },
      { key: "gearUniforms", label: "Annual Gear & Uniforms ($)", type: "number", default: 280, min: 0, step: 20 },
      { key: "eventsTravel", label: "Recitals / Tournaments ($)", type: "number", default: 350, min: 0, step: 25 },
    ],
    compute(v) {
      const annual = num(v.monthlyTuition) * 12 + num(v.gearUniforms) + num(v.eventsTravel);
      const monthlyTrue = safeDiv(annual, 12);
      return makeResult(
        `${usd(annual)}/yr (${usd(monthlyTrue)}/mo true cost)`,
        [
          { label: "Annual Total", value: usd(annual) },
          { label: "True Monthly", value: usd(monthlyTrue) },
          { label: "Gear + Travel", value: usd(num(v.gearUniforms) + num(v.eventsTravel)) },
        ],
        `Activity True Cost: ${usd(annual)}/yr (${usd(monthlyTrue)}/mo including gear & events)`
      );
    },
    checklist: [
      "Cap active commitments at 1–2 per child per season",
      "Check parks-and-rec leagues before private clubs",
      "Buy gently-used cleats & instruments",
      "Carpool with 1 neighbor family",
    ],
    hook: "See the real annual price tag before signing up for travel sports.",
  },
  {
    id: "DP-047",
    slug: "screen-time-earned-minutes-reading-token-converter",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Screen-Time Earned Minutes & Reading Token Converter",
    summary: "Convert reading minutes, outdoor play, and completed chores into earned screen-time minutes.",
    inputs: [
      { key: "readingMin", label: "Reading Minutes", type: "number", default: 30, min: 0, step: 5 },
      { key: "outdoorMin", label: "Outdoor / Active Minutes", type: "number", default: 45, min: 0, step: 5 },
      { key: "choresDone", label: "Chores Completed (#)", type: "number", default: 2, min: 0, step: 1 },
    ],
    compute(v) {
      const earned = Math.round(num(v.readingMin) * 1 + num(v.outdoorMin) * 0.5 + num(v.choresDone) * 10);
      return makeResult(
        `${earned} screen minutes earned`,
        [
          { label: "Earned Screen Time", value: `${earned} min` },
          { label: "Reading Bonus", value: `${num(v.readingMin)} min` },
          { label: "Chore Bonus", value: `${num(v.choresDone) * 10} min` },
        ],
        `Earned Screen Time: ${earned} min (${num(v.readingMin)}m reading + ${num(v.outdoorMin)}m play + ${num(v.choresDone)} chores)`
      );
    },
    checklist: [
      "No screens 1 hour before bedtime",
      "Verify chores before unlocking tablet",
      "Use a visual kitchen timer for screen blocks",
      "Keep weekends flexible for family movie night",
    ],
    hook: "End daily screen-time negotiations with a clear earn-before-play rule.",
  },
  {
    id: "DP-048",
    slug: "family-road-trip-fuel-snack-hotel-split-calc",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Family Road-Trip Fuel, Snack Stop & Hotel Split Calc",
    summary: "Estimate round-trip gas, hotel nights, and road-trip snacks before hitting the highway.",
    inputs: [
      { key: "roundTripMiles", label: "Round-Trip Miles", type: "number", default: 640, min: 0, step: 20 },
      { key: "mpg", label: "Vehicle MPG", type: "number", default: 28, min: 1, step: 1 },
      { key: "gasPrice", label: "Gas Price ($/gal)", type: "number", default: 3.45, min: 0, step: 0.1 },
      { key: "hotelsFood", label: "Hotels & Food ($)", type: "number", default: 420, min: 0, step: 20 },
    ],
    compute(v) {
      const gallons = safeDiv(num(v.roundTripMiles), num(v.mpg, 28));
      const gasCost = gallons * num(v.gasPrice);
      const total = gasCost + num(v.hotelsFood);
      return makeResult(
        `${usd(total)} trip total (${usd(gasCost)} gas)`,
        [
          { label: "Fuel Cost", value: usd(gasCost) },
          { label: "Hotels & Food", value: usd(num(v.hotelsFood)) },
          { label: "Trip Total", value: usd(total) },
        ],
        `Road Trip (${num(v.roundTripMiles)} mi): ${usd(gasCost)} fuel + ${usd(num(v.hotelsFood))} stay/food = ${usd(total)}`
      );
    },
    checklist: [
      "Pack cooler with fruit, sandwiches & water",
      "Download offline Google Maps & kids audiobooks",
      "Check tire pressure & spare before departure",
      "Book hotel with free breakfast included",
    ],
    hook: "Budget your family road trip down to the gallon and snack cooler.",
  },
  {
    id: "DP-049",
    slug: "summer-camp-week-by-week-coverage-planner",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Summer Camp Week-by-Week Coverage & Sibling Planner",
    summary: "Map 10 weeks of summer camps, sibling discounts, and dependent-care FSA savings.",
    inputs: [
      { key: "weeks", label: "Camp Weeks Needed", type: "number", default: 8, min: 0, step: 1 },
      { key: "weeklyRate", label: "Avg Weekly Camp ($)", type: "number", default: 265, min: 0, step: 10 },
      { key: "kids", label: "Number of Kids", type: "number", default: 2, min: 1, step: 1 },
      { key: "siblingDiscPct", label: "Sibling Discount (%)", type: "number", default: 10, min: 0, step: 5 },
    ],
    compute(v) {
      const firstKid = num(v.weeks) * num(v.weeklyRate);
      const extraKids = Math.max(0, num(v.kids) - 1) * firstKid * (1 - num(v.siblingDiscPct) / 100);
      const total = firstKid + extraKids;
      return makeResult(
        `${usd(total)} summer camp total`,
        [
          { label: "Total Camp Cost", value: usd(total) },
          { label: "Avg / Week", value: usd(safeDiv(total, num(v.weeks))) },
          { label: "Kids Covered", value: `${num(v.kids)}` },
        ],
        `Summer Camp (${num(v.weeks)} wks, ${num(v.kids)} kids): ${usd(total)}`
      );
    },
    checklist: [
      "Register in Feb/March for early-bird rates",
      "Save camp tax ID for Dependent Care FSA",
      "Confirm extended-care (after-3pm) fees",
      "Reserve 1–2 weeks for family vacation",
    ],
    hook: "Solve the 10-week summer childcare puzzle without sticker shock.",
  },
  {
    id: "DP-050",
    slug: "teen-first-job-paycheck-savings-goal-tracker",
    bundleId: "SL-100-B05",
    category: CATEGORY_B05,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Teen First-Job Paycheck Savings & Goal Tracker",
    summary: "Help teens split first-job paychecks toward a car, college, Roth IRA, and fun money.",
    inputs: [
      { key: "biweeklyPay", label: "Biweekly Take-Home ($)", type: "number", default: 420, min: 0, step: 10 },
      { key: "savePct", label: "Auto-Save (%)", type: "number", default: 50, min: 0, step: 5 },
      { key: "goalPrice", label: "Big Goal (Car/Laptop $)", type: "number", default: 3000, min: 0, step: 100 },
    ],
    compute(v) {
      const savedPerCheck = num(v.biweeklyPay) * (num(v.savePct) / 100);
      const spendPerCheck = num(v.biweeklyPay) - savedPerCheck;
      const checksNeeded = Math.ceil(safeDiv(num(v.goalPrice), savedPerCheck));
      return makeResult(
        `${usd(savedPerCheck)}/check · ${checksNeeded} paychecks to goal`,
        [
          { label: "Saved / Paycheck", value: usd(savedPerCheck) },
          { label: "Fun Money", value: usd(spendPerCheck) },
          { label: "Paychecks to Goal", value: `${checksNeeded}` },
        ],
        `Paycheck Split: Save ${usd(savedPerCheck)} + Spend ${usd(spendPerCheck)} | Goal (${usd(num(v.goalPrice))}) in ${checksNeeded} paychecks`
      );
    },
    checklist: [
      "Open a teen checking + high-yield savings account",
      "Automate 50% transfer on every Friday payday",
      "Consider a custodial Roth IRA for earned income",
      "Track hours & paystubs every 2 weeks",
    ],
    hook: "Turn a teen's first summer job into real savings momentum.",
  },
];
