import { num, safeDiv, usd, pct, makeResult } from "./helpers.js";

export const CATEGORY_B07 = "Creators, UGC, TikTok Shop & Digital Sellers";

export const B07_PRODUCTS = [
  {
    id: "DP-061",
    slug: "ugc-video-package-usage-rights-pricer",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 19,
    priceLabel: "$19",
    title: "UGC Video Package, Usage Rights & Whitelisting Pricer",
    summary: "Price UGC ad creatives, extra hooks, raw footage, and 90-day paid usage rights.",
    inputs: [
      { key: "videos", label: "Base UGC Videos (#)", type: "number", default: 3, min: 1, step: 1 },
      { key: "baseRate", label: "Rate / Video ($)", type: "number", default: 225, min: 0, step: 25 },
      { key: "usagePct", label: "Paid Usage Rights (%)", type: "number", default: 30, min: 0, step: 5 },
      { key: "rawFootage", label: "Raw Footage Add-On ($)", type: "number", default: 150, min: 0, step: 25 },
    ],
    compute(v) {
      const base = num(v.videos) * num(v.baseRate);
      const usage = base * (num(v.usagePct) / 100);
      const total = base + usage + num(v.rawFootage);
      return makeResult(
        `${usd(total)} UGC package`,
        [
          { label: "Base Videos", value: usd(base) },
          { label: "Usage + Raw", value: usd(usage + num(v.rawFootage)) },
          { label: "Package Quote", value: usd(total) },
        ],
        `UGC Quote (${num(v.videos)} videos): ${usd(base)} base + ${usd(usage)} usage + ${usd(num(v.rawFootage))} raw = ${usd(total)}`
      );
    },
    checklist: [
      "Never include perpetual paid usage for free",
      "Offer 3 hook variations as an easy $100 upsell",
      "Require 50% upfront before filming",
      "Deliver watermarked preview before final invoice",
    ],
    hook: "Stop giving away paid-ad usage rights for free in your UGC quotes.",
  },
  {
    id: "DP-062",
    slug: "brand-sponsorship-cpm-exclusivity-rate-card",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Brand Sponsorship CPM, Exclusivity & Bundle Rate Card",
    summary: "Calculate fair sponsorship rates from average 30-day views, CPM, and category exclusivity.",
    inputs: [
      { key: "avgViews", label: "Avg Views / Post", type: "number", default: 25000, min: 0, step: 1000 },
      { key: "cpm", label: "Target CPM ($)", type: "number", default: 28, min: 0, step: 2 },
      { key: "exclusivityPct", label: "Exclusivity Fee (%)", type: "number", default: 25, min: 0, step: 5 },
    ],
    compute(v) {
      const base = safeDiv(num(v.avgViews), 1000) * num(v.cpm);
      const total = base * (1 + num(v.exclusivityPct) / 100);
      return makeResult(
        `${usd(total)} recommended rate`,
        [
          { label: "Base Rate", value: usd(base) },
          { label: "With Exclusivity", value: usd(total) },
          { label: "Effective CPM", value: usd(num(v.cpm) * (1 + num(v.exclusivityPct) / 100)) },
        ],
        `Sponsorship Rate (${num(v.avgViews).toLocaleString()} avg views @ ${usd(num(v.cpm))} CPM): ${usd(total)}`
      );
    },
    checklist: [
      "Cap exclusivity at 30–60 days maximum",
      "Quote a 2-post + Story bundle to raise deal size",
      "Include Net-30 payment terms in contract",
      "Track link clicks & saves for case studies",
    ],
    hook: "Walk into brand negotiations with data-backed CPM pricing.",
  },
  {
    id: "DP-063",
    slug: "tiktok-shop-affiliate-commission-sample-roi-calc",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 12,
    priceLabel: "$12",
    title: "TikTok Shop Affiliate Commission & Sample ROI Calc",
    summary: "Project affiliate commission income from product price, commission %, and conversion rate.",
    inputs: [
      { key: "productPrice", label: "Product Price ($)", type: "number", default: 34, min: 0, step: 1 },
      { key: "commPct", label: "Commission Rate (%)", type: "number", default: 15, min: 0, step: 1 },
      { key: "unitsSold", label: "Projected Units Sold", type: "number", default: 80, min: 0, step: 5 },
    ],
    compute(v) {
      const perUnit = num(v.productPrice) * (num(v.commPct) / 100);
      const totalComm = perUnit * num(v.unitsSold);
      return makeResult(
        `${usd(totalComm)} commission (${usd(perUnit)}/unit)`,
        [
          { label: "Comm / Unit", value: usd(perUnit) },
          { label: "Total Commission", value: usd(totalComm) },
          { label: "GMV Driven", value: usd(num(v.productPrice) * num(v.unitsSold)) },
        ],
        `TikTok Shop: ${num(v.unitsSold)} units x ${usd(perUnit)} = ${usd(totalComm)} commission`
      );
    },
    checklist: [
      "Pick products with >= 15% commission & 4.6+ rating",
      "Film problem-agitate-demo in first 3 seconds",
      "Pin top-converting video to profile",
      "Reply to buyer questions with video replies",
    ],
    hook: "Focus only on TikTok Shop products that pay meaningful commission per sale.",
  },
  {
    id: "DP-064",
    slug: "digital-product-launch-funnel-reverse-goal-calc",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Digital Product Launch Funnel Reverse-Goal Calculator",
    summary: "Reverse-engineer the exact clicks and opt-ins needed to hit your monthly digital product goal.",
    inputs: [
      { key: "revenueGoal", label: "Monthly Revenue Goal ($)", type: "number", default: 3000, min: 0, step: 100 },
      { key: "productPrice", label: "Product Price ($)", type: "number", default: 29, min: 1, step: 1 },
      { key: "convPct", label: "Checkout Conversion (%)", type: "number", default: 2.5, min: 0.1, step: 0.5 },
    ],
    compute(v) {
      const salesNeeded = Math.ceil(safeDiv(num(v.revenueGoal), num(v.productPrice, 29)));
      const clicksNeeded = Math.ceil(safeDiv(salesNeeded, num(v.convPct, 2.5) / 100));
      return makeResult(
        `${salesNeeded} sales · ${clicksNeeded.toLocaleString()} clicks needed`,
        [
          { label: "Sales Needed", value: `${salesNeeded}` },
          { label: "Clicks Needed", value: clicksNeeded.toLocaleString() },
          { label: "Daily Clicks", value: `${Math.ceil(clicksNeeded / 30)}/day` },
        ],
        `Goal ${usd(num(v.revenueGoal))}: ${salesNeeded} sales @ ${usd(num(v.productPrice))} = ${clicksNeeded.toLocaleString()} clicks (${Math.ceil(clicksNeeded / 30)}/day)`
      );
    },
    checklist: [
      "Put a free interactive preview above the buy button",
      "Add 1-click order bump at checkout",
      "Post 1 short demo video daily for 14 days",
      "Email waitlist 3x during launch week",
    ],
    hook: "Turn a vague $3,000/month goal into a concrete daily traffic target.",
  },
  {
    id: "DP-065",
    slug: "pinterest-pin-to-click-traffic-storefront-modeler",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 12,
    priceLabel: "$12",
    title: "Pinterest Pin-to-Click Traffic & Storefront Modeler",
    summary: "Estimate monthly storefront clicks and digital product sales from Pinterest pin impressions.",
    inputs: [
      { key: "monthlyImpressions", label: "Monthly Pin Impressions", type: "number", default: 120000, min: 0, step: 5000 },
      { key: "outboundCtrPct", label: "Outbound Click Rate (%)", type: "number", default: 1.2, min: 0, step: 0.1 },
      { key: "offerPrice", label: "Avg Offer Price ($)", type: "number", default: 19, min: 0, step: 1 },
    ],
    compute(v) {
      const clicks = Math.round(num(v.monthlyImpressions) * (num(v.outboundCtrPct) / 100));
      const estSales = Math.round(clicks * 0.02);
      const rev = estSales * num(v.offerPrice);
      return makeResult(
        `${clicks.toLocaleString()} clicks -> ~${usd(rev)}/mo`,
        [
          { label: "Outbound Clicks", value: clicks.toLocaleString() },
          { label: "Est. Sales (2%)", value: `${estSales}` },
          { label: "Est. Revenue", value: usd(rev) },
        ],
        `Pinterest: ${clicks.toLocaleString()} clicks/mo -> ~${estSales} sales = ${usd(rev)}/mo`
      );
    },
    checklist: [
      "Use 1000x1500px vertical 2:3 pins with bold readable titles",
      "Link directly to interactive free tool or product page",
      "Publish 3–5 fresh pin designs per product",
      "Target seasonal keywords 45 days early",
    ],
    hook: "Turn evergreen Pinterest search traffic into passive daily product sales.",
  },
  {
    id: "DP-066",
    slug: "newsletter-sponsorship-paid-substack-tier-estimator",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Newsletter Sponsorship & Paid Substack Tier Estimator",
    summary: "Model combined monthly revenue from paid newsletter subscribers and weekly sponsor slots.",
    inputs: [
      { key: "freeSubs", label: "Free Subscribers (#)", type: "number", default: 4000, min: 0, step: 250 },
      { key: "paidConvPct", label: "Paid Conversion (%)", type: "number", default: 3, min: 0, step: 0.5 },
      { key: "paidMonthly", label: "Paid Tier ($/mo)", type: "number", default: 8, min: 0, step: 1 },
      { key: "sponsorsMonth", label: "Sponsor Slots / Mo ($)", type: "number", default: 600, min: 0, step: 50 },
    ],
    compute(v) {
      const paidSubs = Math.round(num(v.freeSubs) * (num(v.paidConvPct) / 100));
      const subRev = paidSubs * num(v.paidMonthly);
      const total = subRev + num(v.sponsorsMonth);
      return makeResult(
        `${usd(total)}/mo (${paidSubs} paid subs)`,
        [
          { label: "Paid Subscribers", value: `${paidSubs}` },
          { label: "Subscription MRR", value: usd(subRev) },
          { label: "Total Monthly", value: usd(total) },
        ],
        `Newsletter: ${paidSubs} paid (${usd(subRev)}/mo) + ${usd(num(v.sponsorsMonth))} sponsors = ${usd(total)}/mo`
      );
    },
    checklist: [
      "Put a clear paid-tier archive perk on welcome email",
      "Offer 20% discount on annual plans",
      "Include open-rate & click-rate in sponsor deck",
      "Keep send cadence consistent every week",
    ],
    hook: "Project your newsletter's path to $2,000+/month recurring.",
  },
  {
    id: "DP-067",
    slug: "podcast-production-time-midroll-ad-slot-pricer",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Podcast Production Time & Mid-Roll Ad-Slot Pricer",
    summary: "Price pre-roll and mid-roll podcast ad reads from downloads per episode and CPM.",
    inputs: [
      { key: "downloadsEp", label: "Downloads / Episode", type: "number", default: 3500, min: 0, step: 250 },
      { key: "midRollCpm", label: "Mid-Roll CPM ($)", type: "number", default: 25, min: 0, step: 1 },
      { key: "episodesMonth", label: "Episodes / Month", type: "number", default: 4, min: 0, step: 1 },
    ],
    compute(v) {
      const perEp = safeDiv(num(v.downloadsEp), 1000) * num(v.midRollCpm);
      const monthly = perEp * num(v.episodesMonth);
      return makeResult(
        `${usd(perEp)}/ep · ${usd(monthly)}/mo`,
        [
          { label: "Per Episode Slot", value: usd(perEp) },
          { label: "Monthly Ad Rev", value: usd(monthly) },
          { label: "4-Episode Bundle", value: usd(perEp * 4) },
        ],
        `Podcast Mid-Roll (${num(v.downloadsEp)} dl/ep @ ${usd(num(v.midRollCpm))} CPM): ${usd(perEp)}/ep | ${usd(monthly)}/mo`
      );
    },
    checklist: [
      "Sell 4-episode bundles instead of single reads",
      "Use dynamic ad insertion for back-catalog",
      "Include show-notes link in every sponsorship",
      "Batch-record 2 episodes per session",
    ],
    hook: "Monetize niche podcast listeners fairly with standard mid-roll CPM math.",
  },
  {
    id: "DP-068",
    slug: "course-vs-low-ticket-template-pricing-ladder",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 19,
    priceLabel: "$19",
    title: "Course vs Low-Ticket Template Pricing Ladder Simulator",
    summary: "Compare $19 tripwire templates + $149 core offer upsells against a single $99 product.",
    inputs: [
      { key: "tripwireBuyers", label: "Monthly $19 Tripwire Buyers", type: "number", default: 60, min: 0, step: 5 },
      { key: "upsellPct", label: "Core Upsell Take Rate (%)", type: "number", default: 12, min: 0, step: 2 },
      { key: "corePrice", label: "Core Offer Price ($)", type: "number", default: 149, min: 0, step: 10 },
    ],
    compute(v) {
      const frontRev = num(v.tripwireBuyers) * 19;
      const upsells = Math.round(num(v.tripwireBuyers) * (num(v.upsellPct) / 100));
      const backRev = upsells * num(v.corePrice);
      const total = frontRev + backRev;
      return makeResult(
        `${usd(total)}/mo (${upsells} core upsells)`,
        [
          { label: "Tripwire ($19)", value: usd(frontRev) },
          { label: "Core Upsells", value: usd(backRev) },
          { label: "Total Ladder Rev", value: usd(total) },
        ],
        `Offer Ladder: ${usd(frontRev)} front-end + ${usd(backRev)} back-end (${upsells} buyers) = ${usd(total)}/mo`
      );
    },
    checklist: [
      "Make the $19 tripwire solve 1 immediate pain fast",
      "Pitch core offer on thank-you page + Day 3 email",
      "Credit $19 toward the $149 upgrade within 7 days",
      "Track front-end CPA vs blended LTV",
    ],
    hook: "See how a $19 tripwire + $149 core ladder beats one-off low-ticket sales.",
  },
  {
    id: "DP-069",
    slug: "short-form-batch-filming-capacity-planner",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 0,
    priceLabel: "Free",
    title: "Short-Form Batch Filming Capacity & Edit Hours Planner",
    summary: "Plan how many Reels/TikToks you can script, film, and edit in one weekly 3-hour batch.",
    inputs: [
      { key: "videosWeek", label: "Videos Needed / Week", type: "number", default: 5, min: 1, step: 1 },
      { key: "filmMinEach", label: "Film Minutes / Video", type: "number", default: 12, min: 0, step: 2 },
      { key: "editMinEach", label: "Edit Minutes / Video", type: "number", default: 18, min: 0, step: 2 },
    ],
    compute(v) {
      const totalMin = num(v.videosWeek) * (num(v.filmMinEach) + num(v.editMinEach));
      const hrs = safeDiv(totalMin, 60);
      return makeResult(
        `${hrs.toFixed(1)} hrs/wk for ${num(v.videosWeek)} videos`,
        [
          { label: "Total Batch Time", value: `${hrs.toFixed(1)} hrs` },
          { label: "Minutes / Video", value: `${num(v.filmMinEach) + num(v.editMinEach)} min` },
          { label: "Monthly Videos", value: `${num(v.videosWeek) * 4}` },
        ],
        `Batch Plan: ${num(v.videosWeek)} videos/wk = ${totalMin} min (${hrs.toFixed(1)} hrs)`
      );
    },
    checklist: [
      "Write 5 hooks before turning on the camera",
      "Change tops once mid-batch for visual variety",
      "Save 3 proven CapCut/Reels templates",
      "Cross-post to Reels, TikTok & Shorts",
    ],
    hook: "Film an entire week of short-form content in one focused afternoon.",
  },
  {
    id: "DP-070",
    slug: "creator-tax-reserve-gear-net-take-home-calc",
    bundleId: "SL-100-B07",
    category: CATEGORY_B07,
    priceUsd: 15,
    priceLabel: "$15",
    title: "Creator Tax Reserve, Gear & Net Take-Home Calculator",
    summary: "Set aside self-employment taxes and gear write-offs from every brand deal or payout.",
    inputs: [
      { key: "grossMonth", label: "Gross Creator Income ($)", type: "number", default: 4200, min: 0, step: 100 },
      { key: "gearExpenses", label: "Software & Gear ($)", type: "number", default: 350, min: 0, step: 25 },
      { key: "taxPct", label: "Tax Reserve (%)", type: "number", default: 25, min: 0, step: 1 },
    ],
    compute(v) {
      const taxable = Math.max(0, num(v.grossMonth) - num(v.gearExpenses));
      const tax = taxable * (num(v.taxPct) / 100);
      const takeHome = taxable - tax;
      return makeResult(
        `${usd(takeHome)}/mo net (${usd(tax)} tax reserve)`,
        [
          { label: "Taxable Profit", value: usd(taxable) },
          { label: "Tax Reserve", value: usd(tax) },
          { label: "Safe Take-Home", value: usd(takeHome) },
        ],
        `Creator Net: ${usd(taxable)} profit - ${usd(tax)} tax = ${usd(takeHome)} safe take-home`
      );
    },
    checklist: [
      "Move 25% of every brand payout to a tax HYSA",
      "Save receipts for camera, lighting, editing apps",
      "Pay quarterly estimated taxes on Apr/Jun/Sep/Jan 15",
      "Separate business checking from personal spending",
    ],
    hook: "Never spend your tax bill when a big brand sponsorship hits.",
  },
];
