import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B06 = "Handmade Makers, Bakers, Florists & Etsy";

export const B06_PRODUCTS = [
  {
    id: "DP-051",
    slug: "custom-cake-cupcake-tier-delivery-pricer",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Custom Cake & Cupcake Tier + Delivery Miles Pricer",
    summary: "Price tiered custom cakes by servings, buttercream/fondant labor hours, and delivery miles.",
    inputs: [
      { key: "servings", label: "Total Servings (#)", type: "number", default: 60, min: 0, step: 5 },
      { key: "pricePerServing", label: "Base Price / Serving ($)", type: "number", default: 6.5, min: 0, step: 0.5 },
      { key: "decorHours", label: "Custom Decor Hours", type: "number", default: 4, min: 0, step: 0.5 },
      { key: "deliveryMiles", label: "Round-Trip Delivery Miles", type: "number", default: 30, min: 0, step: 5 },
    ],
    compute(v) {
      const base = num(v.servings) * num(v.pricePerServing);
      const labor = num(v.decorHours) * 35;
      const delivery = num(v.deliveryMiles) * 1.25;
      const total = base + labor + delivery;
      return makeResult(
        `${usd(total)} quote (${usd(safeDiv(total, num(v.servings)))}/serving)`,
        [
          { label: "Base Cake", value: usd(base) },
          { label: "Decor + Delivery", value: usd(labor + delivery) },
          { label: "Total Quote", value: usd(total) },
        ],
        `Cake Quote (${num(v.servings)} servings): ${usd(total)} (${usd(total * 0.5)} deposit)`
      );
    },
    checklist: [
      "Require 50% non-refundable retainer to book date",
      "Charge extra for fresh florals, toppers & gold leaf",
      "Include cake-care & transport disclaimer",
      "Confirm venue fridge space before delivery",
    ],
    hook: "Stop undercharging for 4-hour custom buttercream & fondant work.",
  },
  {
    id: "DP-052",
    slug: "candle-maker-wax-weight-fragrance-load-calc",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Candle Maker Wax Weight, Fragrance Load & Jar Calc",
    summary: "Calculate exact soy/coconut wax grams, fragrance oil percentage, and batch unit cost.",
    inputs: [
      { key: "jarsCount", label: "Jars in Batch (#)", type: "number", default: 24, min: 1, step: 1 },
      { key: "fillOzPerJar", label: "Net Fill Weight / Jar (oz)", type: "number", default: 8, min: 0, step: 0.5 },
      { key: "fragPct", label: "Fragrance Load (%)", type: "number", default: 9, min: 0, step: 0.5 },
      { key: "costPerJar", label: "Jar + Wick + Label ($)", type: "number", default: 2.85, min: 0, step: 0.1 },
    ],
    compute(v) {
      const totalOz = num(v.jarsCount) * num(v.fillOzPerJar);
      const fragOz = totalOz * (num(v.fragPct) / (100 + num(v.fragPct)));
      const waxOz = totalOz - fragOz;
      const batchMat = num(v.jarsCount) * num(v.costPerJar) + waxOz * 0.25 + fragOz * 1.4;
      const unitCost = safeDiv(batchMat, num(v.jarsCount, 1));
      return makeResult(
        `${waxOz.toFixed(1)} oz wax + ${fragOz.toFixed(1)} oz oil`,
        [
          { label: "Wax Needed", value: `${waxOz.toFixed(1)} oz` },
          { label: "Fragrance Oil", value: `${fragOz.toFixed(1)} oz` },
          { label: "Unit Cost / Jar", value: usd(unitCost) },
        ],
        `Batch (${num(v.jarsCount)}x): ${waxOz.toFixed(1)} oz wax + ${fragOz.toFixed(1)} oz fragrance | Cost/Jar: ${usd(unitCost)}`
      );
    },
    checklist: [
      "Pour fragrance at 185°F and stir 2 full minutes",
      "Cure soy candles 10–14 days before burn test",
      "Price retail at 4x unit cost",
      "Add CLP/warning label to jar bottom",
    ],
    hook: "Nail your fragrance load percentage and unit cost on every candle pour.",
  },
  {
    id: "DP-053",
    slug: "etsy-fee-offsite-ads-margin-protector",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Etsy Fee, Offsite Ads & Free-Shipping Margin Protector",
    summary: "Protect net profit after Etsy 6.5% transaction fee, 3%+$0.25 processing, and 15% Offsite Ads.",
    inputs: [
      { key: "salePrice", label: "Listing Price ($)", type: "number", default: 38, min: 0, step: 1 },
      { key: "cogs", label: "Materials + Packaging ($)", type: "number", default: 9, min: 0, step: 0.5 },
      { key: "shippingCost", label: "Your Shipping Cost ($)", type: "number", default: 4.75, min: 0, step: 0.25 },
      { key: "offsiteAdPct", label: "Offsite Ads Fee (%)", type: "number", default: 15, min: 0, step: 1 },
    ],
    compute(v) {
      const price = num(v.salePrice);
      const etsyFees = price * 0.065 + price * 0.03 + 0.25 + 0.2 + price * (num(v.offsiteAdPct) / 100);
      const net = price - num(v.cogs) - num(v.shippingCost) - etsyFees;
      return makeResult(
        `${usd(net)} net (${pct(safeDiv(net, price) * 100)} margin)`,
        [
          { label: "Etsy Fees Total", value: usd(etsyFees) },
          { label: "COGS + Ship", value: usd(num(v.cogs) + num(v.shippingCost)) },
          { label: "Net Profit", value: usd(net) },
        ],
        `Etsy Sale ${usd(price)}: Fees ${usd(etsyFees)} | Net Profit ${usd(net)} (${pct(safeDiv(net, price) * 100)})`
      );
    },
    checklist: [
      "Bake free-shipping cost into listing price",
      "Test 2x-bundle listings to boost AOV",
      "Include a QR insert driving repeat buyers to your own site",
      "Audit Offsite Ads ROAS monthly",
    ],
    hook: "Never let Etsy's 15% Offsite Ads fee wipe out your handmade margin.",
  },
  {
    id: "DP-054",
    slug: "craft-fair-popup-booth-break-even-calc",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Craft Fair & Pop-Up Booth Break-Even Units Calc",
    summary: "Know how many units you must sell to cover booth rent, display, and travel before setup.",
    inputs: [
      { key: "boothFee", label: "Booth Fee + Insurance ($)", type: "number", default: 175, min: 0, step: 10 },
      { key: "avgPrice", label: "Avg Item Price ($)", type: "number", default: 24, min: 0, step: 1 },
      { key: "unitCost", label: "Avg Unit COGS ($)", type: "number", default: 6, min: 0, step: 0.5 },
    ],
    compute(v) {
      const contrib = Math.max(0, num(v.avgPrice) - num(v.unitCost));
      const units = Math.ceil(safeDiv(num(v.boothFee), contrib));
      return makeResult(
        `${units} units to break even`,
        [
          { label: "Profit / Unit", value: usd(contrib) },
          { label: "Break-Even Units", value: `${units}` },
          { label: "Break-Even Sales", value: usd(units * num(v.avgPrice)) },
        ],
        `Booth Break-Even: Sell ${units} units (${usd(units * num(v.avgPrice))}) to cover ${usd(num(v.boothFee))}`
      );
    },
    checklist: [
      "Bring Square/Tap-to-Pay + $100 in small bills",
      "Display QR code for email/Instagram follow",
      "Elevate hero items to eye level",
      "Pack backup battery bank & zip ties",
    ],
    hook: "Pick profitable pop-up markets by knowing your exact break-even unit count.",
  },
  {
    id: "DP-055",
    slug: "handmade-jewelry-metal-bead-wholesale-pricer",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Handmade Jewelry Metal, Bead & Wholesale 2.5x/4x Pricer",
    summary: "Price earrings, necklaces, and rings cleanly for both wholesale boutiques (2.5x) and retail (4x).",
    inputs: [
      { key: "materials", label: "Metal, Stones & Findings ($)", type: "number", default: 7.5, min: 0, step: 0.5 },
      { key: "minutes", label: "Bench Time (min)", type: "number", default: 20, min: 0, step: 5 },
      { key: "hourlyWage", label: "Bench Wage ($/hr)", type: "number", default: 30, min: 0, step: 5 },
    ],
    compute(v) {
      const labor = safeDiv(num(v.minutes), 60) * num(v.hourlyWage);
      const cogs = num(v.materials) + labor;
      const wholesale = cogs * 2;
      const retail = cogs * 4;
      return makeResult(
        `Wholesale ${usd(wholesale)} · Retail ${usd(retail)}`,
        [
          { label: "True COGS", value: usd(cogs) },
          { label: "Wholesale (2x)", value: usd(wholesale) },
          { label: "Retail (4x)", value: usd(retail) },
        ],
        `COGS: ${usd(cogs)} | Wholesale: ${usd(wholesale)} | Retail MSRP: ${usd(retail)}`
      );
    },
    checklist: [
      "Always include your own bench labor in COGS",
      "Set minimum 10-piece order for wholesale",
      "Use anti-tarnish bags for sterling/gold-filled",
      "Photograph pieces on-body for scale",
    ],
    hook: "Price jewelry so boutiques can keystone 2x and you still profit.",
  },
  {
    id: "DP-056",
    slug: "bouquet-floral-3-5x-stem-markup-calc",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Bouquet & Floral 3.5x Stem Markup + Labor Calculator",
    summary: "Apply industry-standard 3.5x floral stem markup plus hard-goods and 25% design labor.",
    inputs: [
      { key: "wholesaleStems", label: "Wholesale Stem Cost ($)", type: "number", default: 22, min: 0, step: 1 },
      { key: "hardGoods", label: "Vase, Foam & Ribbon ($)", type: "number", default: 8, min: 0, step: 1 },
      { key: "markup", label: "Stem Markup Multiplier", type: "number", default: 3.5, min: 1, step: 0.25 },
    ],
    compute(v) {
      const stemsRetail = num(v.wholesaleStems) * num(v.markup);
      const hardRetail = num(v.hardGoods) * 2;
      const labor = (stemsRetail + hardRetail) * 0.25;
      const total = stemsRetail + hardRetail + labor;
      return makeResult(
        `${usd(total)} bouquet price`,
        [
          { label: "Marked-Up Stems", value: usd(stemsRetail) },
          { label: "Design Labor (25%)", value: usd(labor) },
          { label: "Retail Price", value: usd(total) },
        ],
        `Floral Retail: ${usd(stemsRetail)} stems + ${usd(hardRetail)} vessel + ${usd(labor)} labor = ${usd(total)}`
      );
    },
    checklist: [
      "Account for 10% stem breakage/shrinkage",
      "Keep cooler at 34–38°F",
      "Offer 3 clear tiers: Petite, Signature, Luxe",
      "Attach care card with flower food",
    ],
    hook: "Price every arrangement with real florist 3.5x + labor math.",
  },
  {
    id: "DP-057",
    slug: "custom-embroidery-stitch-count-garment-estimator",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Custom Embroidery Stitch-Count & Garment Estimator",
    summary: "Quote custom embroidered hoodies, hats, and totes by stitch count, blank cost, and hooping time.",
    inputs: [
      { key: "blankCost", label: "Blank Garment Cost ($)", type: "number", default: 14, min: 0, step: 1 },
      { key: "stitchesK", label: "Stitch Count (in thousands)", type: "number", default: 12, min: 1, step: 1 },
      { key: "qty", label: "Order Quantity (#)", type: "number", default: 10, min: 1, step: 1 },
    ],
    compute(v) {
      const stitchFee = num(v.stitchesK) * 1.1;
      const unitQuote = num(v.blankCost) * 2 + stitchFee;
      const orderTotal = unitQuote * num(v.qty);
      return makeResult(
        `${usd(unitQuote)}/unit (${usd(orderTotal)} order)`,
        [
          { label: "Unit Quote", value: usd(unitQuote) },
          { label: "Order Total", value: usd(orderTotal) },
          { label: "Stitch Fee / Unit", value: usd(stitchFee) },
        ],
        `Embroidery Quote (${num(v.qty)}x @ ${num(v.stitchesK)}k stitches): ${usd(unitQuote)}/unit = ${usd(orderTotal)}`
      );
    },
    checklist: [
      "Charge one-time $25–$45 digitizing fee for new logos",
      "Run a test sew-out on scrap fabric first",
      "Use cutaway stabilizer on stretchy knits",
      "Collect 50% deposit before ordering blanks",
    ],
    hook: "Quote custom embroidery orders accurately in 15 seconds.",
  },
  {
    id: "DP-058",
    slug: "sticker-stationery-sheet-die-cut-margin-calc",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 9,
    priceLabel: "$9",
    title: "Sticker & Stationery Sheet Die-Cut Margin Calculator",
    summary: "Calculate profit per sticker sheet or die-cut vinyl sticker after ink, laminate, and blades.",
    inputs: [
      { key: "sheetCost", label: "Vinyl + Laminate / Sheet ($)", type: "number", default: 1.1, min: 0, step: 0.1 },
      { key: "stickersPerSheet", label: "Stickers Per Sheet (#)", type: "number", default: 9, min: 1, step: 1 },
      { key: "sellPrice", label: "Price Per Sticker ($)", type: "number", default: 4, min: 0, step: 0.5 },
    ],
    compute(v) {
      const unitCost = safeDiv(num(v.sheetCost), num(v.stickersPerSheet, 1));
      const profit = num(v.sellPrice) - unitCost;
      return makeResult(
        `${usd(profit)} profit/sticker (${usd(unitCost)} cost)`,
        [
          { label: "Cost / Sticker", value: usd(unitCost) },
          { label: "Profit / Sticker", value: usd(profit) },
          { label: "Sheet Revenue", value: usd(num(v.stickersPerSheet) * num(v.sellPrice)) },
        ],
        `Sticker Math: ${usd(unitCost)} cost -> ${usd(num(v.sellPrice))} sale = ${usd(profit)} profit/sticker`
      );
    },
    checklist: [
      "Use UV-laminate for water-bottle durability",
      "Offer 3-for-$10 bundle to lift AOV",
      "Batch-cut 10 sheets per blade check",
      "Ship flat with rigid chipboard",
    ],
    hook: "Turn vinyl sticker sheets into high-margin 80%+ profit bundles.",
  },
  {
    id: "DP-059",
    slug: "sourdough-cottage-bakery-batch-flour-calc",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Sourdough & Cottage Bakery Batch Flour-to-Loaf Calc",
    summary: "Scale baker's percentages (flour, water, starter, salt) and calculate net profit per loaf.",
    inputs: [
      { key: "loaves", label: "Loaves in Batch (#)", type: "number", default: 12, min: 1, step: 1 },
      { key: "flourPerLoafG", label: "Flour / Loaf (g)", type: "number", default: 500, min: 100, step: 50 },
      { key: "hydrationPct", label: "Hydration (%)", type: "number", default: 75, min: 50, step: 1 },
      { key: "pricePerLoaf", label: "Price / Loaf ($)", type: "number", default: 10, min: 0, step: 1 },
    ],
    compute(v) {
      const totalFlour = num(v.loaves) * num(v.flourPerLoafG);
      const totalWater = totalFlour * (num(v.hydrationPct) / 100);
      const gross = num(v.loaves) * num(v.pricePerLoaf);
      return makeResult(
        `${(totalFlour / 1000).toFixed(1)}kg flour · ${usd(gross)} batch`,
        [
          { label: "Total Flour", value: `${totalFlour}g` },
          { label: "Total Water", value: `${Math.round(totalWater)}g` },
          { label: "Batch Revenue", value: usd(gross) },
        ],
        `Sourdough (${num(v.loaves)} loaves @ ${num(v.hydrationPct)}%): ${totalFlour}g flour, ${Math.round(totalWater)}g water | Rev: ${usd(gross)}`
      );
    },
    checklist: [
      "Verify local cottage-food label requirements",
      "Pre-sell loaves via weekly porch-drop form",
      "Weigh dough balls for uniform bake times",
      "Include reheating instructions on kraft bag",
    ],
    hook: "Scale your weekend sourdough porch drops with exact baker's math.",
  },
  {
    id: "DP-060",
    slug: "boutique-packaging-mailer-unboxing-cost-tracker",
    bundleId: "SL-100-B06",
    category: CATEGORY_B06,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Boutique Packaging, Mailer & Unboxing Cost Tracker",
    summary: "Track poly-mailers, tissue, thank-you cards, and ribbon cost per shipped order.",
    inputs: [
      { key: "mailerCost", label: "Box / Poly Mailer ($)", type: "number", default: 0.65, min: 0, step: 0.05 },
      { key: "insertsCost", label: "Tissue, Sticker & Card ($)", type: "number", default: 0.45, min: 0, step: 0.05 },
      { key: "ordersMonth", label: "Orders / Month", type: "number", default: 120, min: 0, step: 10 },
    ],
    compute(v) {
      const perOrder = num(v.mailerCost) + num(v.insertsCost);
      const monthly = perOrder * num(v.ordersMonth);
      return makeResult(
        `${usd(perOrder)}/order (${usd(monthly)}/mo)`,
        [
          { label: "Cost / Order", value: usd(perOrder) },
          { label: "Monthly Spend", value: usd(monthly) },
          { label: "Annual Spend", value: usd(monthly * 12) },
        ],
        `Packaging: ${usd(perOrder)}/order x ${num(v.ordersMonth)} orders = ${usd(monthly)}/mo`
      );
    },
    checklist: [
      "Buy mailers in 250+ bulk packs to cut unit cost 40%",
      "Use thermal 4x6 labels instead of ink",
      "Keep packaging under 4% of AOV",
      "Add QR code for 10% off next order",
    ],
    hook: "Deliver a luxury unboxing experience without silently bleeding $1.50/order.",
  },
];
