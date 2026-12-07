import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B03 = "Weddings, Bridal Showers & Luxury Events";

export const B03_PRODUCTS = [
  {
    id: "DP-021",
    slug: "wedding-venue-catering-hidden-service-fee-calc",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Wedding Venue, Catering & Hidden Service-Fee Calc",
    summary: "Uncover the true all-in catering cost after 22% service charges, tax, and bartending fees.",
    inputs: [
      { key: "guests", label: "Estimated Guests", type: "number", default: 120, min: 0, step: 5 },
      { key: "plateCost", label: "Quoted Plate + Bar ($)", type: "number", default: 135, min: 0, step: 5 },
      { key: "serviceFeePct", label: "Venue Service Fee (%)", type: "number", default: 22, min: 0, step: 1 },
      { key: "taxPct", label: "Sales Tax (%)", type: "number", default: 8.5, min: 0, step: 0.5 },
    ],
    compute(v) {
      const base = num(v.guests) * num(v.plateCost);
      const svc = base * (num(v.serviceFeePct) / 100);
      const tax = (base + svc) * (num(v.taxPct) / 100);
      const total = base + svc + tax;
      return makeResult(
        `${usd(total)} all-in (${usd(safeDiv(total, num(v.guests)))}/guest)`,
        [
          { label: "Base Food & Bar", value: usd(base) },
          { label: "Service + Tax", value: usd(svc + tax) },
          { label: "True All-In Total", value: usd(total) },
        ],
        `Quoted: ${usd(base)} | Service+Tax: ${usd(svc + tax)} | True All-In: ${usd(total)}`
      );
    },
    checklist: [
      "Ask if service fee is taxed in your state",
      "Confirm vendor meal pricing (usually 50% off)",
      "Check cake-cutting and corkage fees",
      "Lock final guest count 14 days before event",
    ],
    hook: "Avoid the $4,000+ catering sticker shock caused by service fees + tax.",
  },
  {
    id: "DP-022",
    slug: "bridal-guest-list-rsvp-yield-forecaster",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Bridal Guest List RSVP Yield & Plate-Count Forecaster",
    summary: "Forecast realistic attendance from local vs out-of-town invitees before signing venue minimums.",
    inputs: [
      { key: "localInvited", label: "Local Guests Invited", type: "number", default: 80, min: 0, step: 5 },
      { key: "travelInvited", label: "Out-of-Town Invited", type: "number", default: 60, min: 0, step: 5 },
      { key: "localYesPct", label: "Local Yes Rate (%)", type: "number", default: 85, min: 0, step: 5 },
      { key: "travelYesPct", label: "Travel Yes Rate (%)", type: "number", default: 60, min: 0, step: 5 },
    ],
    compute(v) {
      const localYes = num(v.localInvited) * (num(v.localYesPct) / 100);
      const travelYes = num(v.travelInvited) * (num(v.travelYesPct) / 100);
      const expected = Math.round(localYes + travelYes);
      const totalInvited = num(v.localInvited) + num(v.travelInvited);
      return makeResult(
        `~${expected} expected guests`,
        [
          { label: "Total Invited", value: `${totalInvited}` },
          { label: "Expected Yes", value: `${expected}` },
          { label: "Overall Yield", value: pct(safeDiv(expected, totalInvited) * 100) },
        ],
        `Invited: ${totalInvited} | Expected Attendance: ${expected} (${Math.round(localYes)} local + ${Math.round(travelYes)} travel)`
      );
    },
    checklist: [
      "Send Save-the-Dates 8 months out for travel guests",
      "Create A-list and B-list invite waves",
      "Verify venue fire-code max capacity",
      "Track plus-ones explicitly on RSVP cards",
    ],
    hook: "Sign your catering minimum with confidence using real RSVP math.",
  },
  {
    id: "DP-023",
    slug: "wedding-seating-table-dietary-planner",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Wedding Seating Table & Dietary Headcount Planner",
    summary: "Calculate round/rectangular tables, linen counts, and special-meal percentages.",
    inputs: [
      { key: "guests", label: "Confirmed Guests", type: "number", default: 112, min: 0, step: 2 },
      { key: "seatsPerTable", label: "Seats Per Table", type: "number", default: 8, min: 1, step: 1 },
      { key: "vegGlutenPct", label: "Vegan/GF/Allergy (%)", type: "number", default: 12, min: 0, step: 1 },
    ],
    compute(v) {
      const tables = Math.ceil(safeDiv(num(v.guests), num(v.seatsPerTable, 8)));
      const specialMeals = Math.ceil(num(v.guests) * (num(v.vegGlutenPct) / 100));
      return makeResult(
        `${tables} tables · ${specialMeals} special meals`,
        [
          { label: "Tables Needed", value: `${tables}` },
          { label: "Special Meals", value: `${specialMeals}` },
          { label: "Standard Meals", value: `${Math.max(0, num(v.guests) - specialMeals)}` },
        ],
        `Seating: ${tables} tables of ${num(v.seatsPerTable)} | Special Meals: ${specialMeals}`
      );
    },
    checklist: [
      "Seat elderly guests away from DJ speakers",
      "Color-code escort cards for dietary needs",
      "Leave 1–2 buffer seats at family tables",
      "Send final floorplan to venue 10 days out",
    ],
    hook: "Zero last-minute table scrambles or missed allergy plates.",
  },
  {
    id: "DP-024",
    slug: "bachelorette-weekend-split-cost-kitty",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Bachelorette Weekend Split-Cost & Kitty Calculator",
    summary: "Split Airbnb, groceries, decor, and bride-coverage fairly across attendees before booking.",
    inputs: [
      { key: "airbnbTotal", label: "Airbnb / Villa Total ($)", type: "number", default: 2400, min: 0, step: 50 },
      { key: "foodDecor", label: "Food, Drinks & Decor ($)", type: "number", default: 900, min: 0, step: 50 },
      { key: "payingGuests", label: "Paying Attendees (#)", type: "number", default: 8, min: 1, step: 1 },
      { key: "coverBride", label: "Cover Bride Share? (1=Yes,0=No)", type: "number", default: 1, min: 0, step: 1 },
    ],
    compute(v) {
      const total = num(v.airbnbTotal) + num(v.foodDecor);
      const payers = Math.max(1, num(v.payingGuests, 1));
      const perPerson = safeDiv(total, payers);
      const deposit = perPerson * 0.5;
      return makeResult(
        `${usd(perPerson)}/person`,
        [
          { label: "Weekend Total", value: usd(total) },
          { label: "Per Payer", value: usd(perPerson) },
          { label: "50% Deposit", value: usd(deposit) },
        ],
        `Total: ${usd(total)} | Per Paying Guest (${payers}): ${usd(perPerson)} | Deposit: ${usd(deposit)}`
      );
    },
    checklist: [
      "Collect 50% deposit before booking Airbnb",
      "Send anonymous budget survey first",
      "Use Splitwise for shared Uber & dinner tabs",
      "Confirm dietary & rooming preferences early",
    ],
    hook: "Keep bridesmaid group chats drama-free with upfront per-person math.",
  },
  {
    id: "DP-025",
    slug: "wedding-floral-stem-centerpiece-budget",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Wedding Floral Stem & Centerpiece Budget Estimator",
    summary: "Estimate bouquets, centerpieces, ceremony arch, and florist labor/setup fees.",
    inputs: [
      { key: "tables", label: "Reception Tables (#)", type: "number", default: 14, min: 0, step: 1 },
      { key: "centerpiece", label: "Avg Centerpiece ($)", type: "number", default: 145, min: 0, step: 5 },
      { key: "personalFlorals", label: "Bouquets & Boutonnieres ($)", type: "number", default: 650, min: 0, step: 25 },
      { key: "ceremonyArch", label: "Arch / Aisle Florals ($)", type: "number", default: 950, min: 0, step: 50 },
    ],
    compute(v) {
      const tableTotal = num(v.tables) * num(v.centerpiece);
      const subtotal = tableTotal + num(v.personalFlorals) + num(v.ceremonyArch);
      const labor = subtotal * 0.2;
      const total = subtotal + labor;
      return makeResult(
        `${usd(total)} est. floral budget`,
        [
          { label: "Table Florals", value: usd(tableTotal) },
          { label: "Setup & Strike (20%)", value: usd(labor) },
          { label: "Total Estimate", value: usd(total) },
        ],
        `Florals: ${usd(subtotal)} + 20% Setup/Strike (${usd(labor)}) = ${usd(total)}`
      );
    },
    checklist: [
      "Repurpose ceremony aisle arrangements at sweetheart table",
      "Mix bud vases + candles on half the tables to save 30%",
      "Choose in-season blooms for your wedding month",
      "Confirm vase rental return responsibility",
    ],
    hook: "Design lush wedding florals while staying inside your exact budget.",
  },
  {
    id: "DP-026",
    slug: "champagne-toast-open-bar-bottle-calc",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Champagne Toast & Open-Bar Bottle Calculator",
    summary: "Calculate exact wine, champagne, beer, and mixer cases for a 5-hour reception.",
    inputs: [
      { key: "drinkingGuests", label: "Drinking Adults (#)", type: "number", default: 95, min: 0, step: 5 },
      { key: "hours", label: "Reception Hours", type: "number", default: 5, min: 0, step: 0.5 },
      { key: "bottlePrice", label: "Avg Wine/Bubbly Bottle ($)", type: "number", default: 16, min: 0, step: 1 },
    ],
    compute(v) {
      const drinks = num(v.drinkingGuests) * (num(v.hours) + 1);
      const wineBottles = Math.ceil(safeDiv(drinks * 0.5, 5));
      const bubblyBottles = Math.ceil(safeDiv(num(v.drinkingGuests), 7));
      const estCost = (wineBottles + bubblyBottles) * num(v.bottlePrice);
      return makeResult(
        `${wineBottles} wine + ${bubblyBottles} bubbly bottles`,
        [
          { label: "Total Drinks Est.", value: `${Math.round(drinks)}` },
          { label: "Wine + Bubbly", value: `${wineBottles + bubblyBottles} btls` },
          { label: "Est. Bottle Cost", value: usd(estCost) },
        ],
        `Bar Plan: ~${Math.round(drinks)} drinks | ${wineBottles} wine + ${bubblyBottles} champagne bottles (~${usd(estCost)})`
      );
    },
    checklist: [
      "Buy from a store that accepts unopened returns",
      "Chill champagne 4 hours before toast",
      "Stock 2 signature mocktails for non-drinkers",
      "Estimate 1.5 lbs of ice per guest",
    ],
    hook: "Never run out of champagne before speeches — or overbuy by 10 cases.",
  },
  {
    id: "DP-027",
    slug: "wedding-day-of-hair-makeup-photo-timeline",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Wedding Day-Of Hair, Makeup & Photo Timeline Builder",
    summary: "Work backward from ceremony time to schedule HMUA chairs, first look, and golden hour.",
    inputs: [
      { key: "ceremonyHour", label: "Ceremony Hour (24h, e.g. 16)", type: "number", default: 16, min: 8, step: 1 },
      { key: "hmuaServices", label: "Total Hair/Makeup Slots", type: "number", default: 10, min: 1, step: 1 },
      { key: "artists", label: "Number of Artists", type: "number", default: 2, min: 1, step: 1 },
    ],
    compute(v) {
      const prepMinutes = Math.ceil(safeDiv(num(v.hmuaServices), num(v.artists, 1)) * 45);
      const photoMinutes = 90;
      const totalMinutesBefore = prepMinutes + photoMinutes + 30;
      const startHour = Math.max(5, num(v.ceremonyHour) - totalMinutesBefore / 60);
      const hr = Math.floor(startHour);
      const min = Math.round((startHour - hr) * 60);
      const startStr = `${hr}:${String(min).padStart(2, "0")}`;
      return makeResult(
        `Start HMUA at ${startStr}`,
        [
          { label: "HMUA Duration", value: `${prepMinutes} min` },
          { label: "Photo Buffer", value: `${photoMinutes} min` },
          { label: "Call Time", value: startStr },
        ],
        `Ceremony ${num(v.ceremonyHour)}:00 -> HMUA Call Time: ${startStr} (${prepMinutes}m glam + ${photoMinutes}m photos + 30m buffer)`
      );
    },
    checklist: [
      "Put bride in the second-to-last glam slot, not last",
      "Build a 30-minute buffer before ceremony",
      "Have steamer, sewing kit & snacks in bridal suite",
      "Share timeline PDF with photographer & DJ",
    ],
    hook: "Eliminate wedding-morning rush with backward-planned glam & photo blocks.",
  },
  {
    id: "DP-028",
    slug: "wedding-vendor-tip-gratuity-envelope-breakdown",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Wedding Vendor Tip & Gratuity Envelope Breakdown",
    summary: "Calculate cash tip envelopes for lead planner, DJ, photo/video, HMUA, and shuttle drivers.",
    inputs: [
      { key: "plannerTip", label: "Planner / Coordinator ($)", type: "number", default: 200, min: 0, step: 25 },
      { key: "photoVideoTip", label: "Photo + Video Crew ($)", type: "number", default: 250, min: 0, step: 25 },
      { key: "djBandTip", label: "DJ / Band ($)", type: "number", default: 150, min: 0, step: 25 },
      { key: "hmuaShuttleTip", label: "HMUA + Drivers ($)", type: "number", default: 150, min: 0, step: 25 },
    ],
    compute(v) {
      const total = num(v.plannerTip) + num(v.photoVideoTip) + num(v.djBandTip) + num(v.hmuaShuttleTip);
      return makeResult(
        `${usd(total)} total cash envelopes`,
        [
          { label: "Total Cash Needed", value: usd(total) },
          { label: "Envelopes", value: "4–6" },
          { label: "Withdraw By", value: "3 days prior" },
        ],
        `Vendor Tip Cash: ${usd(total)} (Planner ${usd(v.plannerTip)}, Photo/Video ${usd(v.photoVideoTip)}, DJ ${usd(v.djBandTip)}, HMUA/Drivers ${usd(v.hmuaShuttleTip)})`
      );
    },
    checklist: [
      "Label every envelope clearly with vendor name",
      "Assign best man or planner to distribute",
      "Check if catering already includes 20% gratuity",
      "Include handwritten thank-you notes inside",
    ],
    hook: "Walk into wedding week with every vendor tip envelope labeled and ready.",
  },
  {
    id: "DP-029",
    slug: "bridal-shower-game-mimosa-bar-favor-kit",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Bridal Shower Game, Mimosa Bar & Favor Budget Kit",
    summary: "Plan brunch bites, mimosa bar bottles, game prizes, and aesthetic favors per guest.",
    inputs: [
      { key: "guests", label: "Shower Guests (#)", type: "number", default: 28, min: 0, step: 2 },
      { key: "foodPerGuest", label: "Brunch & Cake / Guest ($)", type: "number", default: 24, min: 0, step: 2 },
      { key: "favorPerGuest", label: "Favor / Guest ($)", type: "number", default: 7, min: 0, step: 1 },
      { key: "decorPrizes", label: "Decor & Game Prizes ($)", type: "number", default: 160, min: 0, step: 10 },
    ],
    compute(v) {
      const total = num(v.guests) * (num(v.foodPerGuest) + num(v.favorPerGuest)) + num(v.decorPrizes);
      return makeResult(
        `${usd(total)} total (${usd(safeDiv(total, num(v.guests)))}/guest)`,
        [
          { label: "Total Budget", value: usd(total) },
          { label: "Cost Per Guest", value: usd(safeDiv(total, num(v.guests))) },
          { label: "Prosecco Bottles", value: `${Math.ceil(safeDiv(num(v.guests), 4))}` },
        ],
        `Bridal Shower (${num(v.guests)} guests): ${usd(total)} total`
      );
    },
    checklist: [
      "Prep 3 low-cringe games (He Said She Said, Bingo, Trivia)",
      "Set up 3 juices + 3 berries for mimosa bar",
      "Assign 1 person to log gifts as they are opened",
      "Order custom welcome sign 10 days early",
    ],
    hook: "Host an Instagram-worthy bridal shower without blowing the hostesses' budget.",
  },
  {
    id: "DP-030",
    slug: "post-wedding-thank-you-card-registry-tracker",
    bundleId: "SL-100-B03",
    category: CATEGORY_B03,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Post-Wedding Thank-You Card & Gift Registry Tracker",
    summary: "Track thank-you card batching, postage stamps, and weekly completion goals.",
    inputs: [
      { key: "totalGifts", label: "Total Gifts Received", type: "number", default: 75, min: 0, step: 5 },
      { key: "cardsDone", label: "Cards Written So Far", type: "number", default: 20, min: 0, step: 5 },
      { key: "cardsPerWeek", label: "Cards / Week Goal", type: "number", default: 15, min: 1, step: 5 },
    ],
    compute(v) {
      const remaining = Math.max(0, num(v.totalGifts) - num(v.cardsDone));
      const weeks = Math.ceil(safeDiv(remaining, num(v.cardsPerWeek, 15)));
      return makeResult(
        `${remaining} left (${weeks} weeks to finish)`,
        [
          { label: "Remaining Cards", value: `${remaining}` },
          { label: "Weeks Left", value: `${weeks}` },
          { label: "Stamps Needed", value: `${remaining}` },
        ],
        `Thank-You Progress: ${num(v.cardsDone)}/${num(v.totalGifts)} done | ${remaining} left (~${weeks} wks)`
      );
    },
    checklist: [
      "Mention the specific gift or cash use in every note",
      "Send shower thank-yous before the wedding",
      "Batch 15 cards every Sunday evening",
      "Order Forever stamps in one sheet",
    ],
    hook: "Finish every wedding thank-you note stress-free in 15 cards a week.",
  },
];
