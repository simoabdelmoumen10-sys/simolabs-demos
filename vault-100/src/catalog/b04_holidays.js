import { num, safeDiv, usd, makeResult } from "./helpers.js";

export const CATEGORY_B04 = "All-Year Holidays, Cultural Feasts & Parties";

export const B04_PRODUCTS = [
  {
    id: "DP-031",
    slug: "ramadan-iftar-suhoor-batch-prep-hosting-calc",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Ramadan Iftar & Suhoor Batch-Prep & Hosting Calc",
    summary: "Plan 30-day family grocery budgets, freezer samosa/briouat batches, and Iftar hosting nights.",
    inputs: [
      { key: "familySize", label: "Household Size", type: "number", default: 4, min: 1, step: 1 },
      { key: "weeklyGrocery", label: "Weekly Grocery ($)", type: "number", default: 185, min: 0, step: 10 },
      { key: "iftarGuests", label: "Hosted Iftar Guests", type: "number", default: 16, min: 0, step: 2 },
      { key: "costPerGuest", label: "Hosting Cost / Guest ($)", type: "number", default: 14, min: 0, step: 1 },
    ],
    compute(v) {
      const monthGrocery = num(v.weeklyGrocery) * 4.3;
      const hosting = num(v.iftarGuests) * num(v.costPerGuest);
      const total = monthGrocery + hosting;
      return makeResult(
        `${usd(total)} 30-day Ramadan budget`,
        [
          { label: "Household Food", value: usd(monthGrocery) },
          { label: "Iftar Hosting", value: usd(hosting) },
          { label: "30-Day Total", value: usd(total) },
        ],
        `Ramadan Plan (${num(v.familySize)} ppl): ${usd(monthGrocery)} household + ${usd(hosting)} hosting = ${usd(total)}`
      );
    },
    checklist: [
      "Batch-freeze sambusas, soups & marinades before Day 1",
      "Prep hydration & date station for Maghrib",
      "Plan simple 20-min Suhoor protein bowls",
      "Set aside Zakat & charity envelope early",
    ],
    hook: "Spend less time in the kitchen and more time in worship & family connection.",
  },
  {
    id: "DP-032",
    slug: "eid-eidiya-cash-envelope-family-gift-planner",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Eid Eidiya Cash Envelope & Family Gift Planner",
    summary: "Budget crisp Eidiya cash envelopes for kids, nieces/nephews, parents, and Eid outfits.",
    inputs: [
      { key: "kidsCount", label: "Kids / Nieces / Nephews", type: "number", default: 8, min: 0, step: 1 },
      { key: "eidiyaPerKid", label: "Eidiya Per Child ($)", type: "number", default: 20, min: 0, step: 5 },
      { key: "adultGifts", label: "Parents & Elders Gifts ($)", type: "number", default: 180, min: 0, step: 10 },
      { key: "outfitsSweets", label: "Eid Outfits & Sweets ($)", type: "number", default: 220, min: 0, step: 10 },
    ],
    compute(v) {
      const eidiyaTotal = num(v.kidsCount) * num(v.eidiyaPerKid);
      const total = eidiyaTotal + num(v.adultGifts) + num(v.outfitsSweets);
      return makeResult(
        `${usd(total)} total (${usd(eidiyaTotal)} Eidiya)`,
        [
          { label: "Eidiya Cash", value: usd(eidiyaTotal) },
          { label: "Family Gifts", value: usd(num(v.adultGifts)) },
          { label: "Total Eid Budget", value: usd(total) },
        ],
        `Eid Budget: ${usd(eidiyaTotal)} Eidiya (${num(v.kidsCount)} kids) + ${usd(num(v.adultGifts))} gifts + ${usd(num(v.outfitsSweets))} outfits/sweets`
      );
    },
    checklist: [
      "Request crisp new bills from bank 5 days early",
      "Label Eidiya envelopes by name",
      "Order Eid sweets & baklava 1 week prior",
      "Prep Eid morning photo corner",
    ],
    hook: "Organize every Eidiya envelope and family gift without last-minute ATM runs.",
  },
  {
    id: "DP-033",
    slug: "christmas-winter-holiday-gift-per-person-cap",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Christmas & Winter Holiday Gift Per-Person Cap Tracker",
    summary: "Cap holiday gift spending across family, teachers, coworkers, and wrapping supplies.",
    inputs: [
      { key: "recipients", label: "People on Gift List", type: "number", default: 14, min: 0, step: 1 },
      { key: "avgCap", label: "Avg Cap Per Person ($)", type: "number", default: 35, min: 0, step: 5 },
      { key: "wrapShipping", label: "Wrap, Cards & Shipping ($)", type: "number", default: 75, min: 0, step: 5 },
    ],
    compute(v) {
      const gifts = num(v.recipients) * num(v.avgCap);
      const total = gifts + num(v.wrapShipping);
      return makeResult(
        `${usd(total)} holiday cap`,
        [
          { label: "Gifts Subtotal", value: usd(gifts) },
          { label: "Wrap & Shipping", value: usd(num(v.wrapShipping)) },
          { label: "Total Cap", value: usd(total) },
        ],
        `Holiday Cap: ${num(v.recipients)} people x ${usd(num(v.avgCap))} = ${usd(gifts)} + ${usd(num(v.wrapShipping))} wrap = ${usd(total)}`
      );
    },
    checklist: [
      "Suggest Secret Santa for extended adult family",
      "Buy wrapping paper & tape in November",
      "Track online orders & delivery dates in one list",
      "Avoid January credit-card hangover",
    ],
    hook: "Enjoy the holidays without waking up to a January credit card surprise.",
  },
  {
    id: "DP-034",
    slug: "feast-thanksgiving-portion-per-guest-calc",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Feast & Thanksgiving Portion-Per-Guest Calculator",
    summary: "Calculate exact turkey/roast pounds, side dishes, and pie counts for any dinner crowd.",
    inputs: [
      { key: "adults", label: "Adult Guests (#)", type: "number", default: 12, min: 0, step: 1 },
      { key: "kids", label: "Kids (#)", type: "number", default: 4, min: 0, step: 1 },
      { key: "leftovers", label: "Extra Leftovers? (1=Yes,0=No)", type: "number", default: 1, min: 0, step: 1 },
    ],
    compute(v) {
      const eq = num(v.adults) + num(v.kids) * 0.5;
      const turkeyLbs = Math.ceil(eq * (num(v.leftovers) ? 1.5 : 1.1));
      const pies = Math.ceil(safeDiv(eq, 6));
      return makeResult(
        `${turkeyLbs} lb main · ${pies} pies`,
        [
          { label: "Main Roast / Turkey", value: `${turkeyLbs} lbs` },
          { label: "Potatoes / Sides", value: `${Math.ceil(eq * 0.5)} lbs` },
          { label: "Pies / Desserts", value: `${pies}` },
        ],
        `Feast Portions: ${turkeyLbs} lb roast, ${Math.ceil(eq * 0.5)} lb potatoes, ${pies} pies`
      );
    },
    checklist: [
      "Thaw frozen turkey 24h per 4–5 lbs in fridge",
      "Prep cranberry sauce & pies 2 days ahead",
      "Assign 2 side dishes to guests",
      "Stock to-go containers for leftovers",
    ],
    hook: "Cook the exact right amount of feast food — zero waste, plenty of leftovers.",
  },
  {
    id: "DP-035",
    slug: "quinceanera-sweet-16-padrinos-sponsorship-ledger",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Quinceañera & Sweet 16 Padrinos Sponsorship Ledger",
    summary: "Track total celebration cost, padrino sponsorships, and remaining family balance.",
    inputs: [
      { key: "totalBudget", label: "Total Event Budget ($)", type: "number", default: 9500, min: 0, step: 250 },
      { key: "padrinosCount", label: "Confirmed Padrinos (#)", type: "number", default: 6, min: 0, step: 1 },
      { key: "avgSponsor", label: "Avg Sponsorship ($)", type: "number", default: 450, min: 0, step: 50 },
      { key: "monthsLeft", label: "Months Until Event", type: "number", default: 8, min: 1, step: 1 },
    ],
    compute(v) {
      const sponsored = num(v.padrinosCount) * num(v.avgSponsor);
      const familyNet = Math.max(0, num(v.totalBudget) - sponsored);
      const monthlySave = safeDiv(familyNet, num(v.monthsLeft, 1));
      return makeResult(
        `${usd(familyNet)} family balance (${usd(monthlySave)}/mo)`,
        [
          { label: "Padrinos Covered", value: usd(sponsored) },
          { label: "Family Balance", value: usd(familyNet) },
          { label: "Monthly Goal", value: usd(monthlySave) },
        ],
        `Budget: ${usd(num(v.totalBudget))} | Padrinos: ${usd(sponsored)} | Family Net: ${usd(familyNet)} (${usd(monthlySave)}/mo)`
      );
    },
    checklist: [
      "Assign each padrino a specific item (cake, DJ, dress, photo)",
      "Book salon & hall 9–12 months ahead",
      "Confirm chambelanes rehearsal schedule",
      "Track deposit due dates in one calendar",
    ],
    hook: "Coordinate padrinos and monthly savings cleanly for an unforgettable milestone.",
  },
  {
    id: "DP-036",
    slug: "baby-shower-diaper-raffle-grazing-estimator",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Baby Shower Diaper Raffle & Grazing Table Estimator",
    summary: "Estimate grazing board quantities, mocktail punch, and diaper raffle prize budgets.",
    inputs: [
      { key: "guests", label: "Shower Guests (#)", type: "number", default: 32, min: 0, step: 2 },
      { key: "grazingPerGuest", label: "Grazing & Sweets / Guest ($)", type: "number", default: 16, min: 0, step: 1 },
      { key: "balloonDecor", label: "Balloon Arch & Backdrop ($)", type: "number", default: 180, min: 0, step: 10 },
      { key: "rafflePrize", label: "Diaper Raffle Prize ($)", type: "number", default: 50, min: 0, step: 5 },
    ],
    compute(v) {
      const total = num(v.guests) * num(v.grazingPerGuest) + num(v.balloonDecor) + num(v.rafflePrize);
      return makeResult(
        `${usd(total)} shower budget`,
        [
          { label: "Total Budget", value: usd(total) },
          { label: "Per Guest", value: usd(safeDiv(total, num(v.guests))) },
          { label: "Est. Diaper Packs", value: `${Math.round(num(v.guests) * 0.75)}` },
        ],
        `Baby Shower (${num(v.guests)} guests): ${usd(total)} | Est. ${Math.round(num(v.guests) * 0.75)} diaper packs gifted`
      );
    },
    checklist: [
      "Print diaper raffle tickets inside invitations",
      "Ask for Sizes 1, 2 & 3 (not just Newborn)",
      "Prep 2 non-alcoholic signature mocktails",
      "Have a stroller/gift loading helper ready",
    ],
    hook: "Throw a gorgeous baby shower that stocks the nursery for months.",
  },
  {
    id: "DP-037",
    slug: "kids-birthday-party-goodie-bag-per-child-pricer",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Kids Birthday Party Goodie-Bag & Per-Child Pricer",
    summary: "Budget pizza, cake, venue/bounce-house, and goodie bags without overspending.",
    inputs: [
      { key: "kids", label: "Kids Invited (#)", type: "number", default: 16, min: 0, step: 1 },
      { key: "venueFoodPerKid", label: "Activity + Food / Kid ($)", type: "number", default: 18, min: 0, step: 1 },
      { key: "goodiePerKid", label: "Goodie Bag / Kid ($)", type: "number", default: 6, min: 0, step: 1 },
      { key: "cakeDecor", label: "Cake & Decor ($)", type: "number", default: 110, min: 0, step: 10 },
    ],
    compute(v) {
      const total = num(v.kids) * (num(v.venueFoodPerKid) + num(v.goodiePerKid)) + num(v.cakeDecor);
      return makeResult(
        `${usd(total)} party total`,
        [
          { label: "Total Party Cost", value: usd(total) },
          { label: "Cost Per Child", value: usd(safeDiv(total, num(v.kids))) },
          { label: "Pizzas Needed", value: `${Math.ceil(safeDiv(num(v.kids), 3))}` },
        ],
        `Kids Party (${num(v.kids)} kids): ${usd(total)} total (${usd(safeDiv(total, num(v.kids)))}/child)`
      );
    },
    checklist: [
      "Keep party window to 2 hours max",
      "Confirm food allergies on RSVP form",
      "Replace plastic trinkets with 1 cool favor (book/tumbler)",
      "Open gifts after guests leave to save time",
    ],
    hook: "Plan a fun kids birthday party that stays cleanly under budget.",
  },
  {
    id: "DP-038",
    slug: "mothers-day-brunch-gift-basket-cost-builder",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Mother's Day Brunch & Gift Basket Cost Builder",
    summary: "Plan a homemade brunch menu, fresh blooms, and curated self-care gift basket.",
    inputs: [
      { key: "guests", label: "Family Attendees (#)", type: "number", default: 6, min: 0, step: 1 },
      { key: "brunchPerPerson", label: "Brunch Ingredients / Person ($)", type: "number", default: 14, min: 0, step: 1 },
      { key: "basketBudget", label: "Gift Basket + Flowers ($)", type: "number", default: 85, min: 0, step: 5 },
    ],
    compute(v) {
      const food = num(v.guests) * num(v.brunchPerPerson);
      const total = food + num(v.basketBudget);
      return makeResult(
        `${usd(total)} total celebration`,
        [
          { label: "Brunch Food", value: usd(food) },
          { label: "Gift + Flowers", value: usd(num(v.basketBudget)) },
          { label: "Grand Total", value: usd(total) },
        ],
        `Mother's Day: ${usd(food)} brunch (${num(v.guests)} ppl) + ${usd(num(v.basketBudget))} gift/flowers = ${usd(total)}`
      );
    },
    checklist: [
      "Pre-order flowers 5 days before Sunday",
      "Prep French toast bake the night before",
      "Assign cleanup crew so Mom does zero dishes",
      "Include handwritten card from everyone",
    ],
    hook: "Create a thoughtful Mother's Day brunch for half the restaurant markup.",
  },
  {
    id: "DP-039",
    slug: "galentines-dinner-floral-popup-budgeter",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Galentine's Dinner & Floral Pop-Up Budgeter",
    summary: "Split heart-shaped charcuterie, DIY bouquet bar, and prosecco fairly among friends.",
    inputs: [
      { key: "friends", label: "Friends Attending (#)", type: "number", default: 8, min: 1, step: 1 },
      { key: "foodDrinks", label: "Charcuterie & Drinks ($)", type: "number", default: 180, min: 0, step: 10 },
      { key: "flowerBar", label: "DIY Bouquet Bar Stems ($)", type: "number", default: 96, min: 0, step: 8 },
    ],
    compute(v) {
      const total = num(v.foodDrinks) + num(v.flowerBar);
      const perFriend = safeDiv(total, num(v.friends, 1));
      return makeResult(
        `${usd(perFriend)}/friend (${usd(total)} total)`,
        [
          { label: "Total Cost", value: usd(total) },
          { label: "Split Per Friend", value: usd(perFriend) },
          { label: "Bouquet Cost/ea", value: usd(safeDiv(num(v.flowerBar), num(v.friends, 1))) },
        ],
        `Galentine's (${num(v.friends)} friends): ${usd(total)} total = ${usd(perFriend)} each`
      );
    },
    checklist: [
      "Buy wholesale stems at Trader Joe's / Costco",
      "Set dress code: pink, red, or silk PJs",
      "Prepare kraft paper & satin ribbon for bouquets",
      "Share Venmo/Zelle split before the night",
    ],
    hook: "Host an aesthetic Galentine's bouquet & charcuterie night for ~$35/friend.",
  },
  {
    id: "DP-040",
    slug: "new-years-eve-appetizer-mocktail-countdown-kit",
    bundleId: "SL-100-B04",
    category: CATEGORY_B04,
    priceUsd: 0,
    priceLabel: "Free",
    title: "New Year's Eve Appetizer, Mocktail & Countdown Kit",
    summary: "Calculate finger-food pieces, midnight toast bottles, and party-prep timing.",
    inputs: [
      { key: "guests", label: "NYE Guests (#)", type: "number", default: 18, min: 0, step: 2 },
      { key: "piecesPerGuest", label: "Appetizer Pieces / Guest", type: "number", default: 8, min: 0, step: 1 },
      { key: "budget", label: "Total Party Budget ($)", type: "number", default: 240, min: 0, step: 10 },
    ],
    compute(v) {
      const totalPieces = num(v.guests) * num(v.piecesPerGuest);
      const bubbly = Math.ceil(safeDiv(num(v.guests), 6));
      return makeResult(
        `${totalPieces} bites · ${bubbly} midnight bottles`,
        [
          { label: "Appetizer Pieces", value: `${totalPieces}` },
          { label: "Toast Bottles", value: `${bubbly}` },
          { label: "Cost / Guest", value: usd(safeDiv(num(v.budget), num(v.guests))) },
        ],
        `NYE (${num(v.guests)} guests): ${totalPieces} bites, ${bubbly} midnight bottles (${usd(safeDiv(num(v.budget), num(v.guests)))}/guest)`
      );
    },
    checklist: [
      "Serve 3 cold apps + 2 warm apps to avoid oven traffic",
      "Include sparkling cider for zero-proof toast",
      "Set a 10 PM coffee & dessert refresh",
      "Queue countdown playlist at 11:50 PM",
    ],
    hook: "Host a stress-free New Year's Eve countdown with exact bite & bottle math.",
  },
];
