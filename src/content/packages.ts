/**
 * ============================================================
 *  PACKAGES & PRICES (starting prices)
 *  Change prices or features here. The home page, pricing page
 *  and the AI chat assistant update automatically.
 * ============================================================
 */
import type { IconName } from "@/components/Icon";

export type WebsiteKind = "static" | "dynamic";

export type Package = {
  id: string;
  name: string;
  /** Price during the offer (what customers pay now). */
  offerPrice: number;
  /** Regular price. It applies when the offer ends, so it must be a price you really charge. */
  regularPrice: number;
  icon: IconName;
  /** Badge on the card, e.g. "Most popular" (that card is highlighted). */
  badge?: string;
  /** Who it is for, in one short line */
  bestFor: string;
  features: string[];
  /** Service ids (from services.ts) ticked in the contact form when someone asks about this package */
  services: string[];
  /** static = fixed pages, dynamic = takes bookings/orders/payments (see websiteKinds below) */
  kind: WebsiteKind;
  /** "slim" = shown as a wide, short card above the others (used for the Starter package) */
  layout?: "slim";
};

export const packages: Package[] = [
  {
    id: "starter",
    kind: "static",
    services: ["website"],
    layout: "slim",
    name: "Starter Website",
    offerPrice: 3000,
    regularPrice: 4000,
    icon: "phone",
    bestFor: "Just starting? A small, smart website at the lowest price",
    features: [
      "Up to 3 pages (e.g. Home, Services, Contact)",
      "Looks great on every phone",
      "WhatsApp & call buttons",
      "Your location map on the site",
      "Contact / enquiry form",
    ],
  },
  {
    id: "basic",
    kind: "static",
    services: ["website","maps"],
    name: "Basic Website",
    offerPrice: 5000,
    regularPrice: 6500,
    icon: "monitor",
    bestFor: "Small shops, clinics and professionals getting started online",
    features: [
      "Up to 5 pages",
      "Looks great on every phone",
      "WhatsApp & call buttons",
      "Google Maps listing",
      "Contact / enquiry form",
      "Basic Google search setup",
    ],
  },
  {
    id: "standard",
    kind: "dynamic",
    services: ["website","chatbot","booking"],
    name: "Standard",
    offerPrice: 15000,
    regularPrice: 20000,
    icon: "chat",
    badge: "Most popular",
    bestFor: "Hotels, restaurants and coaching centres that want bookings",
    features: [
      "Everything in Basic",
      "Up to 10 pages",
      "Chat assistant on website / WhatsApp",
      "Online booking or order form",
      "Social media page setup",
      "Enquiries sent to your WhatsApp & email",
    ],
  },
  {
    id: "store",
    kind: "dynamic",
    services: ["ecommerce"],
    name: "Online Store",
    offerPrice: 25000,
    regularPrice: 33000,
    icon: "shop",
    bestFor: "Shops and showrooms that want to sell online",
    features: [
      "Everything in Basic",
      "Add unlimited products with photos & prices",
      "Online payment (UPI, cards, net banking)",
      "Order list you can manage yourself",
      "Discount & coupon codes",
      "New-order alert on WhatsApp",
    ],
  },
  {
    id: "premium",
    kind: "dynamic",
    services: ["website","chatbot","app","billing"],
    name: "Premium",
    offerPrice: 35000,
    regularPrice: 46000,
    icon: "star",
    bestFor: "Growing businesses that want to run everything online",
    features: [
      "Everything in Standard",
      "Mobile app (Android)",
      "Billing or management software",
      "3 months free support",
    ],
  },
];

/**
 * ============================================================
 *  STATIC vs DYNAMIC, explained in simple words for clients.
 *  Shown on the home page and the pricing page.
 * ============================================================
 */
export const websiteKinds: Record<
  WebsiteKind,
  { label: string; nickname: string; summary: string; points: string[]; goodFor: string; example: string }
> = {
  static: {
    label: "Static website",
    nickname: "Like a digital visiting card",
    summary: "Shows your business to customers. The pages stay the same until you ask us to change them.",
    points: [
      "Shows your photos, services, prices, timings and location",
      "Customers call or WhatsApp you in one tap",
      "Want a change? Send it on WhatsApp and we update it",
      "Lowest cost, ready fastest",
    ],
    goodFor: "Small shops, clinics, professionals, new businesses",
    example: "A clinic site with doctor details, timings, fees and a call button.",
  },
  dynamic: {
    label: "Dynamic website",
    nickname: "Like a helper that works 24 hours",
    summary: "Does work for you. Customers can book, order or pay on the website, and it replies to them by itself.",
    points: [
      "Takes bookings, orders or payments on the website",
      "Chat assistant answers customers, even at night",
      "Good when products, prices or offers change often",
      "Bookings and orders reach your WhatsApp and are kept in one list",
    ],
    goodFor: "Hotels, restaurants, shops selling online, coaching centres",
    example: "A hotel site where guests pick dates, see the total and send a booking.",
  },
};

/**
 * Tick-boxes in the "Which one do I need?" helper.
 * `suggest` is the package id recommended when that box is ticked
 * (if several are ticked, the one listed LAST here wins).
 */
export const kindQuestions: { id: string; text: string; suggest: string }[] = [
  { id: "chat", text: "I want a chat assistant to answer customers", suggest: "standard" },
  { id: "booking", text: "I want customers to book or order on my website", suggest: "standard" },
  { id: "changes", text: "My products, prices or offers change often", suggest: "standard" },
  { id: "sell", text: "I want to sell products and take payment online", suggest: "store" },
];

/** Package suggested when no box is ticked. */
export const defaultSuggestion = "basic";

/**
 * ============================================================
 *  OFFER SETTINGS
 *  While the offer is on, the site shows the offer price with the
 *  regular price struck through. When it ends, the site shows the
 *  regular price (that's why it must be a price you really charge).
 *  To switch the offer off: enabled: false.
 *  To extend it: change endsOn (format YYYY-MM-DD, India time).
 * ============================================================
 */
export const offer = {
  enabled: true,
  name: "Launch offer",
  endsOn: "2026-12-31",
};

/** Is the offer on right now? (valid until the end of the last day, India time) */
export function offerActive(now: Date = new Date()) {
  return offer.enabled && now.getTime() <= new Date(`${offer.endsOn}T23:59:59+05:30`).getTime();
}

/** The price to show today: offer price while the offer is on, regular price after. */
export const priceNow = (p: Package, now?: Date) => (offerActive(now) ? p.offerPrice : p.regularPrice);
export const savingsOf = (p: Package) => p.regularPrice - p.offerPrice;
export const percentOff = (p: Package) => Math.round((savingsOf(p) / p.regularPrice) * 100);
/** Biggest discount across packages, for the top bar ("up to 25% off") */
export const maxPercentOff = () => Math.max(...packages.map(percentOff));
/** e.g. "31 Dec 2026" */
export const offerEndText = (lang: "en" | "hi" | "raj" | "mum" = "en") =>
  new Date(`${offer.endsOn}T12:00:00+05:30`).toLocaleDateString(lang !== "en" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** Shown under the package cards, so there are no surprises later. */
export const packageNote =
  "Domain name (like yourshop.com) and hosting are paid separately at actual cost. We buy and set them up for you, no extra charge.";

/** Monthly services shown below the packages. */
export const monthlyPlans = [
  { title: "Social Media Ads", text: "managed monthly, from ₹3,000 per month + ad budget" },
  { title: "Support plan", text: "hosting, updates and help, from ₹1,000 per month" },
] as const;

export const formatINR = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
