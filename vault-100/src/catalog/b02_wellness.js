import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B02 = "Women's Glow-Up, Cycle Wellness & Soft-Life";

export const B02_PRODUCTS = [
  {
    id: "DP-011",
    slug: "cycle-synced-workout-work-intensity-planner",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Cycle-Synced Workout & Work Intensity Planner",
    summary: "Align training load, deep work, and rest days across your 28-day menstrual cycle.",
    inputs: [
      { key: "cycleDay", label: "Current Cycle Day (1-28)", type: "number", default: 12, min: 1, step: 1 },
      { key: "weeklyWorkouts", label: "Target Workouts / Week", type: "number", default: 4, min: 0, step: 1 },
      { key: "deepWorkHrs", label: "Daily Focus Hours", type: "number", default: 4, min: 0, step: 0.5 },
    ],
    compute(v) {
      const day = Math.max(1, Math.min(28, Math.round(num(v.cycleDay, 1))));
      let phase = "Follicular (Build)";
      let training = "Strength + Moderate Cardio";
      if (day <= 5) { phase = "Menstrual (Restore)"; training = "Walks, Yin Yoga, Mobility"; }
      else if (day >= 13 && day <= 16) { phase = "Ovulatory (Peak)"; training = "HIIT, PR Lifts, Social"; }
      else if (day > 16) { phase = "Luteal (Sustain)"; training = "Pilates, Zone-2, Taper"; }
      return makeResult(
        phase,
        [
          { label: "Cycle Phase", value: phase },
          { label: "Training Focus", value: training },
          { label: "Weekly Focus", value: `${(num(v.deepWorkHrs) * 5).toFixed(1)}h` },
        ],
        `Day ${day}: ${phase} | Movement: ${training} | Deep Work: ${num(v.deepWorkHrs)}h/day`
      );
    },
    checklist: [
      "Log energy & sleep quality for 2 cycles",
      "Schedule heavy pitches during Follicular/Ovulatory",
      "Prep magnesium & iron-rich meals pre-period",
      "Swap HIIT for Pilates in late Luteal",
    ],
    hook: "Work with your hormones instead of forcing 100% intensity every day.",
  },
  {
    id: "DP-012",
    slug: "pilates-barre-class-pack-cost-optimizer",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Pilates, Barre & Class Pack Cost-Per-Drop-In Optimizer",
    summary: "Compare unlimited studio memberships against 10-packs based on your real weekly attendance.",
    inputs: [
      { key: "unlimitedPrice", label: "Unlimited Monthly ($)", type: "number", default: 219, min: 0, step: 5 },
      { key: "packPrice", label: "10-Class Pack ($)", type: "number", default: 280, min: 0, step: 5 },
      { key: "classesMonth", label: "Realistic Classes / Mo", type: "number", default: 9, min: 0, step: 1 },
    ],
    compute(v) {
      const classes = num(v.classesMonth);
      const unlimPerClass = safeDiv(num(v.unlimitedPrice), classes);
      const packPerClass = safeDiv(num(v.packPrice), 10);
      const winner = unlimPerClass > 0 && unlimPerClass < packPerClass ? "Unlimited Wins" : "10-Pack Wins";
      return makeResult(
        `${winner} (${usd(Math.min(unlimPerClass || packPerClass, packPerClass || unlimPerClass))}/class)`,
        [
          { label: "Unlimited / Class", value: usd(unlimPerClass) },
          { label: "10-Pack / Class", value: usd(packPerClass) },
          { label: "Recommendation", value: winner },
        ],
        `${winner} | Unlimited: ${usd(unlimPerClass)}/class vs 10-Pack: ${usd(packPerClass)}/class`
      );
    },
    checklist: [
      "Count actual attended classes over last 60 days",
      "Check late-cancel fee policy ($15–$25)",
      "Check 10-pack expiration window",
      "Pair 2 studio classes with 2 home mat sessions",
    ],
    hook: "Never overpay for an unlimited reformer membership you only use twice a week.",
  },
  {
    id: "DP-013",
    slug: "high-protein-daily-macro-grocery-prep-calc",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 0,
    priceLabel: "Free",
    title: "High-Protein Daily Macro & Grocery Prep Calculator",
    summary: "Calculate daily protein, fiber, and meal-split targets for toned energy without crash dieting.",
    inputs: [
      { key: "weightLbs", label: "Current Weight (lbs)", type: "number", default: 140, min: 0, step: 2 },
      { key: "proteinFactor", label: "Protein (g per lb)", type: "number", default: 0.85, min: 0, step: 0.05 },
      { key: "mealsDay", label: "Meals / Day", type: "number", default: 3, min: 1, step: 1 },
    ],
    compute(v) {
      const protein = Math.round(num(v.weightLbs) * num(v.proteinFactor));
      const perMeal = Math.round(safeDiv(protein, num(v.mealsDay, 1)));
      return makeResult(
        `${protein}g protein/day (${perMeal}g/meal)`,
        [
          { label: "Daily Protein", value: `${protein}g` },
          { label: "Per Meal Target", value: `${perMeal}g` },
          { label: "Fiber Target", value: "28g" },
        ],
        `Daily Target: ${protein}g protein (~${perMeal}g per meal) + 28g fiber`
      );
    },
    checklist: [
      "Anchor breakfast with 30g+ protein",
      "Keep Greek yogurt, eggs, & edamame stocked",
      "Prep 2 protein bases every Sunday",
      "Drink 2.5L water daily",
    ],
    hook: "Hit 110g+ protein effortlessly with simple per-meal anchors.",
  },
  {
    id: "DP-014",
    slug: "skincare-active-rotation-pao-tracker",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Skincare Active Rotation & Shelf-Life PAO Tracker",
    summary: "Balance retinoids, exfoliating acids, and barrier-repair nights without over-stripping your skin.",
    inputs: [
      { key: "retinolNights", label: "Retinoid Nights / Wk", type: "number", default: 2, min: 0, step: 1 },
      { key: "acidNights", label: "Exfoliant Nights / Wk", type: "number", default: 1, min: 0, step: 1 },
      { key: "routineCost", label: "Total Routine Cost ($)", type: "number", default: 180, min: 0, step: 10 },
      { key: "monthsSupply", label: "Avg Months Lasted", type: "number", default: 4, min: 0, step: 0.5 },
    ],
    compute(v) {
      const activeNights = num(v.retinolNights) + num(v.acidNights);
      const recoveryNights = Math.max(0, 7 - activeNights);
      const monthlyCost = safeDiv(num(v.routineCost), num(v.monthsSupply));
      return makeResult(
        `${recoveryNights} barrier nights/wk · ${usd(monthlyCost)}/mo`,
        [
          { label: "Active Nights", value: `${activeNights}/wk` },
          { label: "Recovery Nights", value: `${recoveryNights}/wk` },
          { label: "Monthly Spend", value: usd(monthlyCost) },
        ],
        `Skin Cycling: ${activeNights} active nights + ${recoveryNights} barrier-repair nights | Cost: ${usd(monthlyCost)}/mo`
      );
    },
    checklist: [
      "Write open-date on Vitamin C & Retinol bottles",
      "Never layer AHA/BHA on the same night as Retinol",
      "Apply SPF 30+ every morning",
      "Finish open serums before buying backups",
    ],
    hook: "Protect your skin barrier and stop wasting half-used serums past PAO.",
  },
  {
    id: "DP-015",
    slug: "capsule-wardrobe-cost-per-wear-calc",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Capsule Wardrobe Cost-Per-Wear & Closet Detox Calc",
    summary: "Evaluate investment pieces vs impulse fast-fashion using true cost-per-wear math.",
    inputs: [
      { key: "itemPrice", label: "Item Price ($)", type: "number", default: 185, min: 0, step: 5 },
      { key: "wearsPerMonth", label: "Wears / Month", type: "number", default: 4, min: 0, step: 1 },
      { key: "yearsKept", label: "Years You'll Wear It", type: "number", default: 3, min: 0, step: 0.5 },
    ],
    compute(v) {
      const totalWears = num(v.wearsPerMonth) * 12 * num(v.yearsKept);
      const cpw = safeDiv(num(v.itemPrice), totalWears);
      const verdict = cpw > 0 && cpw <= 3 ? "Smart Capsule Buy" : "High Cost-Per-Wear";
      return makeResult(
        `${usd(cpw)}/wear (${verdict})`,
        [
          { label: "Total Wears", value: totalWears.toFixed(0) },
          { label: "Cost Per Wear", value: usd(cpw) },
          { label: "Verdict", value: verdict },
        ],
        `${verdict}: ${usd(num(v.itemPrice))} over ${totalWears.toFixed(0)} wears = ${usd(cpw)} per wear`
      );
    },
    checklist: [
      "Pair every new piece with 3 existing outfits",
      "Check fabric tag (wool, cotton, linen, silk)",
      "Sell unworn items on Poshmark/Depop quarterly",
      "Wait 72 hours before non-essential cart checkout",
    ],
    hook: "Build an effortless capsule closet where every piece earns its hanger.",
  },
  {
    id: "DP-016",
    slug: "hydration-steps-sleep-debt-recovery-planner",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Hydration, Steps & Sleep Debt Recovery Planner",
    summary: "Calculate your weekly sleep debt and daily hydration target in liters and ounces.",
    inputs: [
      { key: "targetSleep", label: "Target Sleep (hrs/night)", type: "number", default: 8, min: 0, step: 0.5 },
      { key: "actualSleep", label: "Actual Avg Sleep (hrs)", type: "number", default: 6.75, min: 0, step: 0.25 },
      { key: "weightLbs", label: "Weight (lbs)", type: "number", default: 138, min: 0, step: 2 },
    ],
    compute(v) {
      const debt = Math.max(0, (num(v.targetSleep) - num(v.actualSleep)) * 7);
      const oz = Math.round(num(v.weightLbs) * 0.55);
      const liters = (oz * 0.02957).toFixed(1);
      return makeResult(
        `${debt.toFixed(1)}h sleep debt · ${liters}L water/day`,
        [
          { label: "Weekly Sleep Debt", value: `${debt.toFixed(1)}h` },
          { label: "Daily Water (oz)", value: `${oz} oz` },
          { label: "Daily Water (L)", value: `${liters} L` },
        ],
        `Sleep Debt: ${debt.toFixed(1)} hrs/wk | Daily Hydration: ${oz} oz (${liters} L)`
      );
    },
    checklist: [
      "Set phone bedtime mode 45 min before sleep",
      "Drink 16 oz water before morning coffee",
      "Take a 15-min post-lunch sunlight walk",
      "Keep bedroom cool (65–68°F)",
    ],
    hook: "Fix brain fog and afternoon slumps with simple sleep + hydration math.",
  },
  {
    id: "DP-017",
    slug: "soft-life-sinking-funds-treat-yourself-budgeter",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Soft-Life Sinking Funds & Treat-Yourself Budgeter",
    summary: "Fund travel, facials, Pilates, and emergency savings guilt-free from every paycheck.",
    inputs: [
      { key: "monthlyIncome", label: "Monthly Net Income ($)", type: "number", default: 4500, min: 0, step: 100 },
      { key: "investPct", label: "Savings / Invest (%)", type: "number", default: 20, min: 0, step: 1 },
      { key: "softLifePct", label: "Glow-Up & Travel (%)", type: "number", default: 12, min: 0, step: 1 },
    ],
    compute(v) {
      const inc = num(v.monthlyIncome);
      const invest = inc * (num(v.investPct) / 100);
      const soft = inc * (num(v.softLifePct) / 100);
      const essentials = Math.max(0, inc - invest - soft);
      return makeResult(
        `${usd(soft)}/mo guilt-free fun · ${usd(invest)}/mo saved`,
        [
          { label: "Savings / Invest", value: usd(invest) },
          { label: "Soft-Life Fund", value: usd(soft) },
          { label: "Essentials Budget", value: usd(essentials) },
        ],
        `Monthly Split: ${usd(invest)} Savings | ${usd(soft)} Soft-Life | ${usd(essentials)} Essentials`
      );
    },
    checklist: [
      "Automate high-yield savings transfer on payday",
      "Create separate Travel & Beauty sinking buckets",
      "Cancel 2 unused subscriptions this week",
      "Review net worth on the 1st of each month",
    ],
    hook: "Enjoy luxury self-care guilt-free because your savings are already automated.",
  },
  {
    id: "DP-018",
    slug: "sunday-reset-time-block-chore-sprint",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Sunday Reset Time-Block & Chore Sprint Generator",
    summary: "Compress laundry, meal prep, skincare, and weekly planning into a calm 2-hour Sunday reset.",
    inputs: [
      { key: "tidyMin", label: "Tidy & Sheets (min)", type: "number", default: 30, min: 0, step: 5 },
      { key: "prepMin", label: "Grocery & Meal Prep (min)", type: "number", default: 55, min: 0, step: 5 },
      { key: "planMin", label: "Calendar & Goals (min)", type: "number", default: 25, min: 0, step: 5 },
    ],
    compute(v) {
      const totalMin = num(v.tidyMin) + num(v.prepMin) + num(v.planMin);
      const hrs = safeDiv(totalMin, 60);
      return makeResult(
        `${totalMin} min (${hrs.toFixed(1)}h) total reset`,
        [
          { label: "Total Reset Time", value: `${totalMin} min` },
          { label: "Hours", value: `${hrs.toFixed(1)}h` },
          { label: "Weekly Calm", value: "100%" },
        ],
        `Sunday Reset: ${num(v.tidyMin)}m Tidy + ${num(v.prepMin)}m Prep + ${num(v.planMin)}m Plan = ${totalMin} min`
      );
    },
    checklist: [
      "Put on a favorite playlist or podcast first",
      "Start laundry before grocery prep",
      "Lay out Monday outfit & gym bag",
      "Pick top 3 priorities for Monday morning",
    ],
    hook: "Start Monday feeling organized in under 2 hours on Sunday.",
  },
  {
    id: "DP-019",
    slug: "hair-growth-oiling-trim-wash-cadence",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Hair Growth Oiling, Trim & Wash-Day Cadence Planner",
    summary: "Plan scalp oiling, clarifying washes, silk bonnet care, and micro-trims for length retention.",
    inputs: [
      { key: "washesWeek", label: "Wash Days / Week", type: "number", default: 2, min: 0, step: 1 },
      { key: "trimWeeks", label: "Weeks Between Trims", type: "number", default: 12, min: 1, step: 1 },
      { key: "currentInches", label: "Current Length (in)", type: "number", default: 16, min: 0, step: 0.5 },
    ],
    compute(v) {
      const trimsYr = Math.round(safeDiv(52, num(v.trimWeeks, 12)));
      const projected = num(v.currentInches) + 6 - trimsYr * 0.35;
      return makeResult(
        `~${projected.toFixed(1)} in in 12 months`,
        [
          { label: "Washes / Year", value: `${num(v.washesWeek) * 52}` },
          { label: "Trims / Year", value: `${trimsYr}` },
          { label: "12-Mo Length", value: `${projected.toFixed(1)} in` },
        ],
        `Cadence: ${num(v.washesWeek)}x/wk wash | ${trimsYr} micro-trims/yr | Projected 12-mo length: ${projected.toFixed(1)} in`
      );
    },
    checklist: [
      "Massage rosemary/pumpkin-seed oil 2x/week",
      "Sleep on silk pillowcase or satin bonnet",
      "Use heat protectant above 300°F",
      "Clarify scalp every 4th wash",
    ],
    hook: "Retain every inch of hair growth with a simple wash and trim schedule.",
  },
  {
    id: "DP-020",
    slug: "90-day-glow-up-habit-streak-scorecard",
    bundleId: "SL-100-B02",
    category: CATEGORY_B02,
    priceUsd: 15,
    priceLabel: "$15",
    title: "90-Day Glow-Up Habit Streak & Milestone Scorecard",
    summary: "Score daily consistency across movement, skincare, reading, and finances over 90 days.",
    inputs: [
      { key: "dailyHabits", label: "Core Daily Habits (#)", type: "number", default: 5, min: 1, step: 1 },
      { key: "hitRatePct", label: "Target Consistency (%)", type: "number", default: 85, min: 0, step: 5 },
      { key: "daysDone", label: "Days Completed So Far", type: "number", default: 21, min: 0, step: 1 },
    ],
    compute(v) {
      const totalChecks = num(v.dailyHabits) * 90;
      const targetChecks = Math.round(totalChecks * (num(v.hitRatePct) / 100));
      const pctDone = pct(safeDiv(num(v.daysDone), 90) * 100);
      return makeResult(
        `${pctDone} complete · ${targetChecks} habit wins target`,
        [
          { label: "Progress", value: pctDone },
          { label: "90-Day Target", value: `${targetChecks} checks` },
          { label: "Days Left", value: `${Math.max(0, 90 - num(v.daysDone))}` },
        ],
        `90-Day Glow-Up: ${num(v.daysDone)}/90 days (${pctDone}) | Target: ${targetChecks} habit completions`
      );
    },
    checklist: [
      "Never miss twice in a row",
      "Keep habits small enough for low-energy days",
      "Take Day 1, Day 30, Day 60, Day 90 check-in photos",
      "Celebrate Day 30 milestone without breaking streak",
    ],
    hook: "85% consistency for 90 days beats 100% perfection for 5 days.",
  },
];
