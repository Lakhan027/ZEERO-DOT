/**
 * ============================================================
 *  PRICE CALCULATOR RATES
 *  The calculator on /pricing adds these up and shows a range
 *  (low – high). Change the numbers to match your real prices.
 * ============================================================
 */

export type CalcAddon = {
  id: string;
  /** Matches a service id in services.ts, so the quote pre-fills the form. */
  serviceId: string;
  label: string;
  hint: string;
  low: number;
  high: number;
};

export const calculator = {
  /** Website with up to `includedPages` pages */
  website: { low: 5000, high: 7000, includedPages: 5, perExtraPage: { low: 700, high: 1000 }, maxPages: 30 },
  /** Starter website: used when someone picks `maxPages` pages or fewer */
  starter: { low: 3000, high: 4000, maxPages: 3 },

  /** Add-ons shown as checkboxes */
  addons: [
    { id: "maps", serviceId: "maps", label: "Google Maps listing", hint: "Be found on Google Maps", low: 1000, high: 1500 },
    { id: "chatbot", serviceId: "chatbot", label: "Chat assistant (WhatsApp / website)", hint: "Replies to customers day and night", low: 5000, high: 8000 },
    { id: "booking", serviceId: "booking", label: "Online booking / order form", hint: "Rooms, tables, appointments, orders", low: 3000, high: 5000 },
    { id: "store", serviceId: "ecommerce", label: "Online store", hint: "Products, online payment (UPI/cards), orders, coupons", low: 18000, high: 25000 },
    { id: "social", serviceId: "ads", label: "Social media page setup", hint: "Facebook & Instagram pages made for you", low: 1500, high: 2500 },
    { id: "billing", serviceId: "billing", label: "Billing / management software", hint: "Bills, stock and sales reports", low: 10000, high: 20000 },
  ] satisfies CalcAddon[],

  /** Add-ons that turn a static website into a dynamic one (shown as a tag in the estimate) */
  dynamicAddons: ["chatbot", "booking", "store", "billing"] as string[],

  /** Android app */
  app: { low: 20000, high: 35000, iosExtra: { low: 10000, high: 15000 } },

  /** Monthly */
  ads: { low: 3000, high: 6000 },
  support: { low: 1000, high: 2000 },
} as const;

/** Budget options in the contact form (value saved in the database). */
export const budgetOptions = [
  { value: "under_10k", label: "Under ₹10,000" },
  { value: "10k_25k", label: "₹10,000 – ₹25,000" },
  { value: "25k_50k", label: "₹25,000 – ₹50,000" },
  { value: "50k_plus", label: "₹50,000 or more" },
  { value: "not_sure", label: "Not sure yet" },
] as const;

export const contactMethods = [
  { value: "whatsapp", label: "WhatsApp" },
  { value: "call", label: "Call" },
  { value: "email", label: "Email" },
] as const;

/** Pick the budget bucket that matches a calculated price. */
export function budgetForAmount(amount: number): (typeof budgetOptions)[number]["value"] {
  if (amount < 10000) return "under_10k";
  if (amount < 25000) return "10k_25k";
  if (amount < 50000) return "25k_50k";
  return "50k_plus";
}
