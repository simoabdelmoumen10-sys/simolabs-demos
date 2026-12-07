export const CATEGORIES = [
  "All",
  "Beauty & Salon Pro",
  "Women & Girls Glow-Up & Wellness",
  "Fashion, Creators & Female Boutiques",
  "Kids, Teens & Family",
  "Weddings, Parties & All-Year Holidays"
];

export const PRODUCTS = [
  // 1. Beauty & Salon Pro (5)
  {
    id: "BF-01",
    title: "Nail, Lash & Hair Service Pricing Calc",
    category: "Beauty & Salon Pro",
    priceLabel: "$15",
    summary: "Calculate profitable service pricing from product cost, chair time, and target hourly rate.",
    inputs: [
      { key: "supplyCost", label: "Supply Cost ($)", type: "number", default: 14 },
      { key: "minutes", label: "Service Duration (min)", type: "number", default: 75 },
      { key: "hourlyTarget", label: "Target Hourly Rate ($)", type: "number", default: 65 }
    ],
    compute: (v) => {
      const labor = (Number(v.minutes) / 60) * Number(v.hourlyTarget);
      const total = Number(v.supplyCost) + labor;
      const suggested = Math.ceil(total * 1.15);
      return `Labor: $${labor.toFixed(2)}\nBreak-Even: $${total.toFixed(2)}\nSuggested Menu Price: $${suggested}`;
    },
    checklist: [
      "Audit top 5 gel/lash/color supply costs",
      "Set minimum 15% studio overhead buffer",
      "Update booking page & printed menu"
    ],
    pinterestHook: "Stop undercharging for your chair time — 60-second salon pricing formula."
  },
  {
    id: "BF-02",
    title: "Salon Rebooking & WhatsApp Reminder Builder",
    category: "Beauty & Salon Pro",
    priceLabel: "$9",
    summary: "Generate warm, high-converting WhatsApp rebooking & 24h confirmation messages.",
    inputs: [
      { key: "clientName", label: "Client First Name", type: "text", default: "Amira" },
      { key: "service", label: "Service Name", type: "text", default: "Classic Lash Fill" },
      { key: "date", label: "Next Appointment", type: "text", default: "Thursday at 2:30 PM" }
    ],
    compute: (v) =>
      `Hi ${v.clientName}! Looking forward to your ${v.service} on ${v.date}. Reply YES to confirm or let us know if you need to reschedule.`,
    checklist: [
      "Send 48h pre-appointment reminder",
      "Offer 3-week rebooking slot at checkout",
      "Log no-show policy acknowledgement"
    ],
    pinterestHook: "Cut salon no-shows by 60% with copy-paste WhatsApp scripts."
  },
  {
    id: "BF-03",
    title: "QR Salon Menu Generator",
    category: "Beauty & Salon Pro",
    priceLabel: "$15",
    summary: "Build a clean digital service menu card with tier pricing and add-on upsells.",
    inputs: [
      { key: "studioName", label: "Studio Name", type: "text", default: "Velvet Rose Studio" },
      { key: "signature", label: "Signature Service ($)", type: "number", default: 85 },
      { key: "addon", label: "Express Add-On ($)", type: "number", default: 20 }
    ],
    compute: (v) =>
      `${v.studioName} Digital Menu\nSignature Tier: $${v.signature}\nWith Add-On Bundle: $${Number(v.signature) + Number(v.addon)}`,
    checklist: [
      "Print acrylic QR stand for reception",
      "Add 1-click booking link to menu",
      "Highlight seasonal add-on bundle"
    ],
    pinterestHook: "Aesthetic QR salon menu template that boosts add-on tickets."
  },
  {
    id: "BF-04",
    title: "Esthetician Cost-Per-Treatment Margin Calc",
    category: "Beauty & Salon Pro",
    priceLabel: "$15",
    summary: "Track serum, peel, and disposable costs per facial to protect your gross margin.",
    inputs: [
      { key: "menuPrice", label: "Facial Price ($)", type: "number", default: 135 },
      { key: "backbar", label: "Backbar & Disposables ($)", type: "number", default: 22 },
      { key: "commissionPct", label: "Commission / Tax (%)", type: "number", default: 20 }
    ],
    compute: (v) => {
      const fee = Number(v.menuPrice) * (Number(v.commissionPct) / 100);
      const net = Number(v.menuPrice) - Number(v.backbar) - fee;
      const margin = Number(v.menuPrice) > 0 ? (net / Number(v.menuPrice)) * 100 : 0;
      return `Net Profit: $${net.toFixed(2)}\nGross Margin: ${margin.toFixed(1)}%`;
    },
    checklist: [
      "Measure ml usage per facial protocol",
      "Compare retail homecare upsell margin",
      "Trim low-margin 30-min treatments"
    ],
    pinterestHook: "Know your exact facial profit margin before your next backbar order."
  },
  {
    id: "BF-05",
    title: "Salon Holiday Promo Planner",
    category: "Beauty & Salon Pro",
    priceLabel: "$9",
    summary: "Plan VIP early-access promos, gift card bonuses, and slow-day fill campaigns.",
    inputs: [
      { key: "promoName", label: "Campaign Name", type: "text", default: "Glow & Gift VIP Week" },
      { key: "giftCardAvg", label: "Avg Gift Card ($)", type: "number", default: 100 },
      { key: "targetCards", label: "Target Cards Sold", type: "number", default: 25 }
    ],
    compute: (v) =>
      `${v.promoName}\nProjected Gift Card Cashflow: $${(Number(v.giftCardAvg) * Number(v.targetCards)).toLocaleString()}`,
    checklist: [
      "Launch VIP SMS/WhatsApp 7 days early",
      "Create 3-pack blowout or nail bundle",
      "Schedule January slow-week bounce-back"
    ],
    pinterestHook: "Fill your holiday salon calendar + January slow weeks in one plan."
  },

  // 2. Women & Girls Glow-Up & Wellness (6)
  {
    id: "BF-06",
    title: "Glow-Up & Soft-Life Weekly OS",
    category: "Women & Girls Glow-Up & Wellness",
    priceLabel: "Free",
    summary: "Balance slow mornings, movement, beauty rituals, and deep-work blocks without burnout.",
    inputs: [
      { key: "wakeTime", label: "Ideal Wake Time", type: "text", default: "7:00 AM" },
      { key: "ritualCount", label: "Daily Rituals", type: "number", default: 4 },
      { key: "focusHours", label: "Deep Focus Hours/Day", type: "number", default: 3 }
    ],
    compute: (v) =>
      `Soft-Life Rhythm: Wake at ${v.wakeTime}\n${v.ritualCount} daily rituals + ${v.focusHours}h focused creation = ${Number(v.focusHours) * 5}h/week`,
    checklist: [
      "10-min morning sunlight & hydration",
      "Evening screen-off wind-down at 9:30 PM",
      "Sunday reset: fresh sheets & weekly plan"
    ],
    pinterestHook: "That Girl soft-life weekly reset routine (zero hustle-culture guilt)."
  },
  {
    id: "BF-07",
    title: "Girl Math & Smart Savings Tracker",
    category: "Women & Girls Glow-Up & Wellness",
    priceLabel: "$9",
    summary: "Turn skipped impulse buys and cost-per-wear wins into a real high-yield savings goal.",
    inputs: [
      { key: "goalAmount", label: "Savings Goal ($)", type: "number", default: 1200 },
      { key: "weeklySave", label: "Weekly Transfer ($)", type: "number", default: 60 },
      { key: "skippedCoffee", label: "Skipped Impulse Buys ($/wk)", type: "number", default: 25 }
    ],
    compute: (v) => {
      const totalWeekly = Number(v.weeklySave) + Number(v.skippedCoffee);
      const weeks = totalWeekly > 0 ? Math.ceil(Number(v.goalAmount) / totalWeekly) : 0;
      return `Total Weekly Save: $${totalWeekly}\nGoal Reached In: ${weeks} weeks`;
    },
    checklist: [
      "Automate Friday payday savings transfer",
      "Calculate cost-per-wear before any purchase",
      "Celebrate 25%, 50%, and 100% milestones"
    ],
    pinterestHook: "Real Girl Math: turn daily swaps into a $1,200 travel or bag fund."
  },
  {
    id: "BF-08",
    title: "Skincare & Haircare Cycling Tracker",
    category: "Women & Girls Glow-Up & Wellness",
    priceLabel: "$9",
    summary: "Rotate exfoliation, retinoid, and barrier-repair nights plus hair wash-day schedules.",
    inputs: [
      { key: "cycleDays", label: "Skin Cycle Length (nights)", type: "number", default: 4 },
      { key: "washDays", label: "Hair Wash Days / Week", type: "number", default: 2 },
      { key: "focus", label: "Primary Goal", type: "text", default: "Glass Skin & Scalp Health" }
    ],
    compute: (v) =>
      `${v.focus}\n${v.cycleDays}-Night Skin Cycle + ${v.washDays}x Weekly Hair Ritual`,
    checklist: [
      "Night 1: Gentle chemical exfoliant",
      "Night 2: Retinoid / active treatment",
      "Nights 3-4: Ceramide barrier recovery"
    ],
    pinterestHook: "4-night skin cycling + hair oiling schedule for effortless glow."
  },
  {
    id: "BF-09",
    title: "Self-Care & Cycle Energy Journal",
    category: "Women & Girls Glow-Up & Wellness",
    priceLabel: "$9",
    summary: "Align workouts, social plans, and rest days with your natural energy phases.",
    inputs: [
      { key: "phase", label: "Current Phase", type: "text", default: "Follicular" },
      { key: "energy", label: "Energy Score (1-10)", type: "number", default: 8 },
      { key: "waterLiters", label: "Hydration Target (L)", type: "number", default: 2.5 }
    ],
    compute: (v) =>
      `Phase: ${v.phase} (Energy ${v.energy}/10)\nRecommended: Creative sprints + ${v.waterLiters}L hydration`,
    checklist: [
      "Log morning mood & sleep quality",
      "Match workout intensity to energy score",
      "Plan 1 nourishing magnesium-rich meal"
    ],
    pinterestHook: "Cycle-syncing energy planner for calmer weeks and better workouts."
  },
  {
    id: "BF-10",
    title: "Home Pilates & Habit Matrix",
    category: "Women & Girls Glow-Up & Wellness",
    priceLabel: "$9",
    summary: "Track 20-minute mat Pilates sessions, daily steps, and posture habits.",
    inputs: [
      { key: "sessionsPerWeek", label: "Pilates Sessions / Wk", type: "number", default: 4 },
      { key: "minutesPerSession", label: "Minutes / Session", type: "number", default: 25 },
      { key: "dailySteps", label: "Daily Step Goal", type: "number", default: 8000 }
    ],
    compute: (v) =>
      `Weekly Mat Time: ${Number(v.sessionsPerWeek) * Number(v.minutesPerSession)} mins\nWeekly Steps: ${(Number(v.dailySteps) * 7).toLocaleString()}`,
    checklist: [
      "Roll out mat + ankle weights",
      "Complete 5-min neck & shoulder mobility",
      "Hit daily step walk with podcast"
    ],
    pinterestHook: "25-minute home Pilates habit matrix — consistency over intensity."
  },
  {
    id: "BF-11",
    title: "Aesthetic Meal Prep & Grocery List",
    category: "Women & Girls Glow-Up & Wellness",
    priceLabel: "$9",
    summary: "Plan high-protein aesthetic bowls, matcha/smoothie staples, and a budget grocery cap.",
    inputs: [
      { key: "budget", label: "Weekly Grocery Budget ($)", type: "number", default: 95 },
      { key: "mealsPrepped", label: "Lunches/Dinners Prepped", type: "number", default: 10 },
      { key: "proteinTarget", label: "Daily Protein Goal (g)", type: "number", default: 100 }
    ],
    compute: (v) => {
      const perMeal = Number(v.mealsPrepped) > 0 ? Number(v.budget) / Number(v.mealsPrepped) : 0;
      return `Cost Per Prepped Meal: $${perMeal.toFixed(2)}\nDaily Protein Target: ${v.proteinTarget}g`;
    },
    checklist: [
      "Wash & chop greens in glass containers",
      "Batch-cook 2 proteins + 1 grain base",
      "Prep iced matcha & berry smoothie packs"
    ],
    pinterestHook: "Sunday aesthetic meal prep under $10/meal."
  },

  // 3. Fashion, Creators & Female Boutiques (5)
  {
    id: "BF-12",
    title: "Capsule Wardrobe & Outfit Planner",
    category: "Fashion, Creators & Female Boutiques",
    priceLabel: "$15",
    summary: "Calculate outfit combinations from your core tops, bottoms, and layering pieces.",
    inputs: [
      { key: "tops", label: "Core Tops", type: "number", default: 6 },
      { key: "bottoms", label: "Bottoms / Skirts", type: "number", default: 4 },
      { key: "layers", label: "Blazers / Cardigans", type: "number", default: 3 }
    ],
    compute: (v) =>
      `Total Distinct Outfits: ${Number(v.tops) * Number(v.bottoms) * Number(v.layers)} looks from just ${Number(v.tops) + Number(v.bottoms) + Number(v.layers)} pieces`,
    checklist: [
      "Pick 3-color neutral + 1 accent palette",
      "Steam & photograph 5 go-to work/brunch looks",
      "Donate 3 unworn items for closet space"
    ],
    pinterestHook: "72 outfits from 13 capsule pieces — never say 'nothing to wear' again."
  },
  {
    id: "BF-13",
    title: "Travel & Event Packing Lookbook",
    category: "Fashion, Creators & Female Boutiques",
    priceLabel: "$9",
    summary: "Build a carry-on-only outfit & beauty checklist by trip length and weather.",
    inputs: [
      { key: "days", label: "Trip Days", type: "number", default: 5 },
      { key: "events", label: "Special Dinners/Events", type: "number", default: 2 },
      { key: "bagLimitKg", label: "Carry-On Limit (kg)", type: "number", default: 10 }
    ],
    compute: (v) =>
      `${v.days}-Day Carry-On Plan (${v.bagLimitKg}kg max)\nPack ${Number(v.days) + 1} day outfits + ${v.events} evening looks + 2 shoe pairs`,
    checklist: [
      "Decant skincare into TSA-ready 100ml bottles",
      "Pack steamer, jewelry roll & power bank",
      "Wear heaviest coat/shoes on flight"
    ],
    pinterestHook: "5-day chic carry-on packing formula (zero checked-bag fees)."
  },
  {
    id: "BF-14",
    title: "Boutique Pricing & Profit Calc",
    category: "Fashion, Creators & Female Boutiques",
    priceLabel: "$15",
    summary: "Price apparel and accessories with landed cost, packaging, and platform fees included.",
    inputs: [
      { key: "wholesale", label: "Wholesale + Shipping ($)", type: "number", default: 18 },
      { key: "packaging", label: "Mailer & Tissue ($)", type: "number", default: 2.5 },
      { key: "retailPrice", label: "Retail Price ($)", type: "number", default: 54 }
    ],
    compute: (v) => {
      const cost = Number(v.wholesale) + Number(v.packaging);
      const profit = Number(v.retailPrice) - cost;
      const margin = Number(v.retailPrice) > 0 ? (profit / Number(v.retailPrice)) * 100 : 0;
      return `Net Profit / Unit: $${profit.toFixed(2)}\nRetail Margin: ${margin.toFixed(1)}%`;
    },
    checklist: [
      "Verify 2.5x–3x keystone markup",
      "Include thank-you card & discount code",
      "Set free-shipping threshold above AOV"
    ],
    pinterestHook: "Boutique profit calculator: price your pieces for real 60%+ margins."
  },
  {
    id: "BF-15",
    title: "TikTok/Reels 30-Day Hook & Content Planner",
    category: "Fashion, Creators & Female Boutiques",
    priceLabel: "$15",
    summary: "Map 30 days of short-form hooks, filming batches, and affiliate/product CTAs.",
    inputs: [
      { key: "postsPerWeek", label: "Reels/TikToks per Week", type: "number", default: 5 },
      { key: "niche", label: "Creator Niche", type: "text", default: "Beauty & Soft-Life" },
      { key: "batchHours", label: "Weekly Filming Hours", type: "number", default: 3 }
    ],
    compute: (v) =>
      `30-Day Output: ~${Math.round(Number(v.postsPerWeek) * 4.3)} videos in ${v.niche}\nBatch Efficiency: ${(Number(v.postsPerWeek) / Math.max(1, Number(v.batchHours))).toFixed(1)} videos/hour`,
    checklist: [
      "Write 10 curiosity-gap 3-second hooks",
      "Film A-roll in natural window light",
      "Pin top-converting link-in-bio CTA"
    ],
    pinterestHook: "Batch 5 Reels in 3 hours with this 30-day creator hook matrix."
  },
  {
    id: "BF-16",
    title: "UGC & Brand Deal Rate Calculator",
    category: "Fashion, Creators & Female Boutiques",
    priceLabel: "$15",
    summary: "Quote confident UGC packages with usage rights, whitelisting, and raw footage add-ons.",
    inputs: [
      { key: "baseVideo", label: "Base Video Rate ($)", type: "number", default: 250 },
      { key: "videoCount", label: "Number of Videos", type: "number", default: 3 },
      { key: "usageMonths", label: "Paid Usage (Months)", type: "number", default: 3 }
    ],
    compute: (v) => {
      const base = Number(v.baseVideo) * Number(v.videoCount);
      const usage = base * 0.25 * Number(v.usageMonths);
      return `Base Package: $${base.toFixed(0)}\nUsage Rights: $${usage.toFixed(0)}\nTotal Quote: $${(base + usage).toFixed(0)}`;
    },
    checklist: [
      "Send 1-page media kit + 3 portfolio links",
      "Require 50% deposit before filming",
      "Define 1 round of revision in contract"
    ],
    pinterestHook: "Stop underquoting brands — instant UGC + usage rights rate card."
  },

  // 4. Kids, Teens & Family (5)
  {
    id: "BF-17",
    title: "Kids Star Chore & Reward Chart",
    category: "Kids, Teens & Family",
    priceLabel: "Free",
    summary: "Turn morning/bedtime routines and tidy-up chores into fun weekly star rewards.",
    inputs: [
      { key: "childName", label: "Child Name", type: "text", default: "Lina" },
      { key: "starsEarned", label: "Stars Earned This Week", type: "number", default: 18 },
      { key: "rewardGoal", label: "Stars Needed for Reward", type: "number", default: 20 }
    ],
    compute: (v) => {
      const left = Math.max(0, Number(v.rewardGoal) - Number(v.starsEarned));
      return `${v.childName}'s Progress: ${v.starsEarned}/${v.rewardGoal} Stars\n${left === 0 ? "Reward Unlocked!" : `${left} more stars to go!`}`;
    },
    checklist: [
      "Make bed & brush teeth before screen time",
      "Put toys & school bag in designated spot",
      "Pick Friday family movie or ice cream treat"
    ],
    pinterestHook: "Printable kids star chore chart that makes mornings calm."
  },
  {
    id: "BF-18",
    title: "Homework & Reading Quest Tracker",
    category: "Kids, Teens & Family",
    priceLabel: "$9",
    summary: "Track daily reading minutes, spelling practice, and book-quest milestones.",
    inputs: [
      { key: "dailyMinutes", label: "Reading Minutes / Day", type: "number", default: 20 },
      { key: "daysCompleted", label: "Days Completed", type: "number", default: 12 },
      { key: "booksFinished", label: "Books Finished", type: "number", default: 2 }
    ],
    compute: (v) =>
      `Total Reading Time: ${Number(v.dailyMinutes) * Number(v.daysCompleted)} minutes\nBooks Completed: ${v.booksFinished}`,
    checklist: [
      "Set cozy 20-min after-snack reading nook",
      "Log 3 new vocabulary words per chapter",
      "Celebrate every 5th book with a bookmark"
    ],
    pinterestHook: "Turn daily reading into a fun 30-day quest for kids."
  },
  {
    id: "BF-19",
    title: "Teen Study & Exam Aesthetic OS",
    category: "Kids, Teens & Family",
    priceLabel: "$9",
    summary: "Plan Pomodoro study blocks, subject priorities, and exam countdowns without stress.",
    inputs: [
      { key: "subjects", label: "Exam Subjects", type: "number", default: 5 },
      { key: "daysLeft", label: "Days Until Exams", type: "number", default: 14 },
      { key: "pomodorosPerDay", label: "25-Min Blocks / Day", type: "number", default: 4 }
    ],
    compute: (v) =>
      `Total Study Blocks Available: ${Number(v.daysLeft) * Number(v.pomodorosPerDay)}\nBlocks Per Subject: ${((Number(v.daysLeft) * Number(v.pomodorosPerDay)) / Math.max(1, Number(v.subjects))).toFixed(1)}`,
    checklist: [
      "Rank subjects from hardest to easiest",
      "Use active recall flashcards over re-reading",
      "Pack bag & outfit the night before exam"
    ],
    pinterestHook: "Aesthetic teen exam planner: ace finals without all-nighters."
  },
  {
    id: "BF-20",
    title: "Teen Allowance & Savings Goal Tracker",
    category: "Kids, Teens & Family",
    priceLabel: "$9",
    summary: "Teach teens the Save / Spend / Give split with visual goal progress.",
    inputs: [
      { key: "allowance", label: "Weekly Allowance ($)", type: "number", default: 20 },
      { key: "savePct", label: "Save Percentage (%)", type: "number", default: 40 },
      { key: "targetItem", label: "Goal Item ($)", type: "number", default: 120 }
    ],
    compute: (v) => {
      const weeklySave = Number(v.allowance) * (Number(v.savePct) / 100);
      const weeks = weeklySave > 0 ? Math.ceil(Number(v.targetItem) / weeklySave) : 0;
      return `Weekly Save: $${weeklySave.toFixed(2)}\nGoal Reached In: ${weeks} weeks`;
    },
    checklist: [
      "Split allowance into Save, Spend, Give jars",
      "Track every purchase for 14 days",
      "Compare wants vs needs before checkout"
    ],
    pinterestHook: "Simple teen money tracker: Save, Spend, Give made visual."
  },
  {
    id: "BF-21",
    title: "Family Weekly Command & Kids Party Goodie-Bag Calc",
    category: "Kids, Teens & Family",
    priceLabel: "$9",
    summary: "Coordinate family schedules and calculate exact kids party favor bag budgets.",
    inputs: [
      { key: "kidsCount", label: "Number of Kids", type: "number", default: 16 },
      { key: "costPerBag", label: "Budget Per Goodie Bag ($)", type: "number", default: 6.5 },
      { key: "activities", label: "Weekly Family Events", type: "number", default: 4 }
    ],
    compute: (v) =>
      `Total Goodie-Bag Budget: $${(Number(v.kidsCount) * Number(v.costPerBag)).toFixed(2)}\nWeekly Family Events: ${v.activities} coordinated`,
    checklist: [
      "Sync school, sports & dinner menu on Sunday",
      "Order 2 extra goodie bags for siblings",
      "Confirm allergy-safe treats with parents"
    ],
    pinterestHook: "Stress-free family command center + party favor budget calc."
  },

  // 5. Weddings, Parties & All-Year Holidays (9)
  {
    id: "BF-22",
    title: "Bridal & Wedding Master Budget/Timeline OS",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$29 Bundle",
    summary: "Allocate venue, catering, attire, and floral percentages with a 10% contingency buffer.",
    inputs: [
      { key: "totalBudget", label: "Total Wedding Budget ($)", type: "number", default: 18000 },
      { key: "guests", label: "Estimated Guests", type: "number", default: 110 },
      { key: "monthsOut", label: "Months Until Wedding", type: "number", default: 9 }
    ],
    compute: (v) => {
      const b = Number(v.totalBudget);
      return `Venue & Catering (48%): $${(b * 0.48).toLocaleString()}\nPhoto/Video & Florals (22%): $${(b * 0.22).toLocaleString()}\nContingency Buffer (10%): $${(b * 0.1).toLocaleString()}\nCost/Guest: $${(b / Math.max(1, Number(v.guests))).toFixed(0)}`;
    },
    checklist: [
      "Lock venue date & photographer first",
      "Set 10%untouchable emergency buffer",
      "Send Save-the-Dates 6–8 months out"
    ],
    pinterestHook: "Complete wedding budget breakdown + timeline in 30 seconds."
  },
  {
    id: "BF-23",
    title: "Wedding Table & Seating Planner",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$15",
    summary: "Calculate exact round/banquet tables needed and balance VIP family seating.",
    inputs: [
      { key: "guests", label: "Confirmed Guests", type: "number", default: 120 },
      { key: "seatsPerTable", label: "Seats Per Table", type: "number", default: 8 },
      { key: "vipTables", label: "VIP / Family Tables", type: "number", default: 3 }
    ],
    compute: (v) => {
      const tables = Math.ceil(Number(v.guests) / Math.max(1, Number(v.seatsPerTable)));
      return `Total Tables Needed: ${tables}\nVIP Tables: ${v.vipTables} | General Tables: ${Math.max(0, tables - Number(v.vipTables))}`;
    },
    checklist: [
      "Group guests by mutual friends/family",
      "Keep elders away from DJ speakers",
      "Print escort cards & table numbers"
    ],
    pinterestHook: "Zero-drama wedding seating calculator for 8-top & 10-top tables."
  },
  {
    id: "BF-24",
    title: "Interactive Digital Invite & WhatsApp RSVP Card Builder",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$15",
    summary: "Craft an elegant digital invitation message with date, venue, dress code, and RSVP link.",
    inputs: [
      { key: "eventTitle", label: "Event Title", type: "text", default: "Amina & Karim's Engagement" },
      { key: "dateTime", label: "Date & Time", type: "text", default: "Saturday, June 14 at 6:00 PM" },
      { key: "dressCode", label: "Dress Code", type: "text", default: "Champagne & Rose Cocktail" }
    ],
    compute: (v) =>
      `You're Invited: ${v.eventTitle}\nWhen: ${v.dateTime}\nDress Code: ${v.dressCode}\nKindly RSVP by replying with your guest count.`,
    checklist: [
      "Include Google Maps pin in WhatsApp",
      "Set RSVP cutoff 14 days before event",
      "Follow up with non-responders 48h prior"
    ],
    pinterestHook: "Send chic WhatsApp digital invites & track RSVPs in minutes."
  },
  {
    id: "BF-25",
    title: "Bridal Shower / Bachelorette Split-Cost & Games Kit",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$15",
    summary: "Split Airbnb, decor, and bride-free costs fairly across bridesmaids with zero awkwardness.",
    inputs: [
      { key: "totalCost", label: "Total Weekend Cost ($)", type: "number", default: 2400 },
      { key: "bridesmaids", label: "Paying Guests", type: "number", default: 8 },
      { key: "gamesCount", label: "Games Planned", type: "number", default: 4 }
    ],
    compute: (v) =>
      `Fair Split Per Guest: $${(Number(v.totalCost) / Math.max(1, Number(v.bridesmaids))).toFixed(2)}\nGames Kit: ${v.gamesCount} printable/group games ready`,
    checklist: [
      "Collect 50% deposit before booking stay",
      "Prep 'How Well Do You Know the Bride?'",
      "Assign 1 person for Polaroid & Reels"
    ],
    pinterestHook: "Fair bachelorette cost-splitter + 4 zero-cringe bridal games."
  },
  {
    id: "BF-26",
    title: "Baby Shower & Gift Registry Planner",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$9",
    summary: "Organize guest count, diaper raffle, and must-have registry categories.",
    inputs: [
      { key: "guests", label: "Shower Guests", type: "number", default: 35 },
      { key: "budget", label: "Decor & Brunch Budget ($)", type: "number", default: 650 },
      { key: "registryItems", label: "Registry Essentials", type: "number", default: 25 }
    ],
    compute: (v) =>
      `Budget Per Guest: $${(Number(v.budget) / Math.max(1, Number(v.guests))).toFixed(2)}\n${v.registryItems} registry essentials organized`,
    checklist: [
      "Add diaper raffle ticket to invites",
      "Mix $15–$30 gifts with group big-ticket items",
      "Assign thank-you card address tracker"
    ],
    pinterestHook: "Aesthetic baby shower checklist + smart registry starter."
  },
  {
    id: "BF-27",
    title: "Birthday & Graduation Party Planner",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$9",
    summary: "Plan cake, balloon arch, catering portions, and photo-backdrop checklists.",
    inputs: [
      { key: "guests", label: "Guest Count", type: "number", default: 30 },
      { key: "budget", label: "Party Budget ($)", type: "number", default: 500 },
      { key: "theme", label: "Party Theme", type: "text", default: "Champagne & Pearl" }
    ],
    compute: (v) =>
      `Theme: ${v.theme}\nPer-Guest Budget: $${(Number(v.budget) / Math.max(1, Number(v.guests))).toFixed(2)}\nRecommended Cake: ${Math.ceil(Number(v.guests) * 1.1)} servings`,
    checklist: [
      "Order custom cake 10 days ahead",
      "Prep playlist & golden-hour photo spot",
      "Confirm ice, cups & serving utensils"
    ],
    pinterestHook: "Effortless birthday & grad party planner with exact cake sizing."
  },
  {
    id: "BF-28",
    title: "Ramadan & Eid Master Planner + Greeting Card Builder",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$15",
    summary: "Plan Iftar hosting, charity/Zakat goals, Eid outfits, and personalized Eid Mubarak cards.",
    inputs: [
      { key: "familyName", label: "Family / Sender Name", type: "text", default: "The Mansouri Family" },
      { key: "iftarGuests", label: "Iftar Hosting Guests", type: "number", default: 14 },
      { key: "eidGifts", label: "Eid Gifts / Eidiya Envelopes", type: "number", default: 10 }
    ],
    compute: (v) =>
      `Eid Mubarak from ${v.familyName}! Wishing your home peace, barakah, and joy.\nHosting Plan: ${v.iftarGuests} Iftar guests | ${v.eidGifts} Eid gifts prepped`,
    checklist: [
      "Prep dates, soup & freezer samosas early",
      "Order Eid outfits & Eidiya envelopes",
      "Send personalized WhatsApp Eid cards"
    ],
    pinterestHook: "Calm Ramadan & Eid hosting planner + instant Eid Mubarak card."
  },
  {
    id: "BF-29",
    title: "New Year 2027 Reset & Goal Board",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$9",
    summary: "Design your 2027 word of the year, 90-day quarters, and top 3 life pillars.",
    inputs: [
      { key: "word", label: "2027 Word of the Year", type: "text", default: "Radiance" },
      { key: "pillar1", label: "Top Pillar", type: "text", default: "Health & Pilates" },
      { key: "quarterlyGoals", label: "Q1 Milestones", type: "number", default: 3 }
    ],
    compute: (v) =>
      `2027 Theme: ${v.word}\nAnchor Pillar: ${v.pillar1}\nQ1 Focus: ${v.quarterlyGoals} high-impact milestones`,
    checklist: [
      "Audit 2026 wins & lessons learned",
      "Pick 12-week Q1 habit non-negotiable",
      "Create phone lock-screen vision board"
    ],
    pinterestHook: "New Year 2027 reset board: turn vision into 90-day action."
  },
  {
    id: "BF-30",
    title: "All-Year Holiday Gift & Promo Planner",
    category: "Weddings, Parties & All-Year Holidays",
    priceLabel: "$15",
    summary: "Plan Valentine/Galentine, Women's Day Mar 8, Mother's Day, Back-to-School, Halloween & Black Friday.",
    inputs: [
      { key: "occasion", label: "Next Holiday", type: "text", default: "Mother's Day" },
      { key: "recipients", label: "Gift Recipients", type: "number", default: 6 },
      { key: "budgetPerGift", label: "Budget Per Gift ($)", type: "number", default: 35 }
    ],
    compute: (v) =>
      `${v.occasion} Gift Budget: $${(Number(v.recipients) * Number(v.budgetPerGift)).toFixed(2)}\nCovered: Valentine, Mar 8, Mother's Day, Back-to-School, Halloween, Black Friday`,
    checklist: [
      "Set gift alerts 3 weeks before each holiday",
      "Keep 3 universal host gifts in closet",
      "Lock Black Friday wishlist before November"
    ],
    pinterestHook: "Never miss a holiday: 6-season gift & promo calendar in one place."
  }
];
