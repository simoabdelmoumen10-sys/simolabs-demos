import { CATEGORY_B01, B01_PRODUCTS } from "./b01_beauty.js";
import { CATEGORY_B02, B02_PRODUCTS } from "./b02_wellness.js";
import { CATEGORY_B03, B03_PRODUCTS } from "./b03_weddings.js";
import { CATEGORY_B04, B04_PRODUCTS } from "./b04_holidays.js";
import { CATEGORY_B05, B05_PRODUCTS } from "./b05_family.js";
import { CATEGORY_B06, B06_PRODUCTS } from "./b06_makers.js";
import { CATEGORY_B07, B07_PRODUCTS } from "./b07_creators.js";
import { CATEGORY_B08, B08_PRODUCTS } from "./b08_freelance.js";
import { CATEGORY_B09, B09_PRODUCTS } from "./b09_clinicians.js";
import { CATEGORY_B10, B10_PRODUCTS } from "./b10_commerce.js";

export const BUNDLES = [
  { id: "SL-100-B01", name: "Beauty, Lash, Nail & Salon 10-Pack", category: CATEGORY_B01, priceUsd: 29, accent: "#be185d" },
  { id: "SL-100-B02", name: "Women's Glow-Up & Soft-Life 10-Pack", category: CATEGORY_B02, priceUsd: 29, accent: "#9333ea" },
  { id: "SL-100-B03", name: "Weddings & Bridal Events 10-Pack", category: CATEGORY_B03, priceUsd: 29, accent: "#b45309" },
  { id: "SL-100-B04", name: "All-Year Holidays & Parties 10-Pack", category: CATEGORY_B04, priceUsd: 29, accent: "#047857" },
  { id: "SL-100-B05", name: "Kids, Parents & Family 10-Pack", category: CATEGORY_B05, priceUsd: 29, accent: "#0284c7" },
  { id: "SL-100-B06", name: "Handmade Makers, Bakers & Etsy 10-Pack", category: CATEGORY_B06, priceUsd: 29, accent: "#c2410c" },
  { id: "SL-100-B07", name: "Creators, UGC & Digital Sellers 10-Pack", category: CATEGORY_B07, priceUsd: 29, accent: "#db2777" },
  { id: "SL-100-B08", name: "Freelancers & Solo Studios 10-Pack", category: CATEGORY_B08, priceUsd: 29, accent: "#4f46e5" },
  { id: "SL-100-B09", name: "Therapists, Coaches & Wellness 10-Pack", category: CATEGORY_B09, priceUsd: 29, accent: "#0f766e" },
  { id: "SL-100-B10", name: "E-Commerce, Airbnb & Micro-Ops 10-Pack", category: CATEGORY_B10, priceUsd: 29, accent: "#1d4ed8" },
];

export const CATEGORIES = ["All", ...BUNDLES.map((b) => b.category)];

export const PRODUCTS = [
  ...B01_PRODUCTS,
  ...B02_PRODUCTS,
  ...B03_PRODUCTS,
  ...B04_PRODUCTS,
  ...B05_PRODUCTS,
  ...B06_PRODUCTS,
  ...B07_PRODUCTS,
  ...B08_PRODUCTS,
  ...B09_PRODUCTS,
  ...B10_PRODUCTS,
];
