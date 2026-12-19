/**
 * ============================================================
 *  ZERO DOT Tech - main business details
 *  Change your phone, email, links and SEO text here.
 *  Everything on the website reads from this file.
 * ============================================================
 */

import type { IconName } from "@/components/Icon";

export const site = {
  name: "ZERO DOT Tech",
  tagline: "Start from zero. Grow online.",
  founder: "Lakhan Sharma",
  founderRole: "Founder & Software Developer",

  /** Your live website address (set NEXT_PUBLIC_SITE_URL in .env). */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://zeero-dot.vercel.app/").replace(/\/$/, ""),

  phoneDisplay: "+91 96808 41772",
  phoneE164: "+919680841772",
  /** WhatsApp number without + or spaces. */
  whatsappNumber: "919680841772",

  /**
   * Email comes from the CONTACT_EMAIL environment variable.
   * The fallback is used only if the variable is not set.
   */
  email: process.env.CONTACT_EMAIL || "lakhanpurohit27@hotmail.com",

  linkedin: "https://www.linkedin.com/in/lakhan-sharma27",
  linkedinLabel: "linkedin.com/in/lakhan-sharma27",

  city: "Jaipur",
  region: "Rajasthan",
  country: "IN",
  locationLine: "Jaipur, Rajasthan · We visit you",
  /** Rough centre of Jaipur, used for Google's local business info. */
  geo: { lat: 26.9124, lng: 75.7873 },

  callHours: "10 am – 8 pm",
  replyPromise: "We will call you within 2 hours (10 am – 8 pm).",

  /** Default WhatsApp message for the floating button. */
  whatsappDefaultMessage: "Hi ZERO DOT Tech, I want to know more about your services.",

  seo: {
    defaultTitle: "ZERO DOT Tech | Website Developer in Jaipur for Local Businesses",
    description:
      "ZERO DOT Tech makes websites, mobile apps, AI assistants, WhatsApp chatbots and social media ads for hotels, restaurants, clinics, shops and schools in Jaipur. Free demo before you pay. Ready in 7–15 days.",
    keywords: [
      "website developer in Jaipur",
      "website design Jaipur",
      "hotel website design Jaipur",
      "restaurant website Jaipur",
      "clinic website Jaipur",
      "WhatsApp chatbot for business",
      "mobile app developer Jaipur",
      "social media ads Jaipur",
      "Google Maps listing Jaipur",
      "billing software for shops",
    ],
  },
} as const;

/** Main navigation links (header + footer). */
export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Price Calculator" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Small "trust" points shown under the hero and in other places. */
export const trustPoints = [
  "Free demo before you pay",
  "Ready in 7–15 days",
  "Hindi & English support",
] as const;

/**
 * Words that rotate in the home page headline: "More customers for your ___, online".
 * Keep them short (8 letters or less). The first one is the default.
 */
export const heroWords = ["business", "hotel", "clinic", "shop", "café", "school", "gym", "salon"] as const;

/** Two big promise cards in the home page hero. */
export const heroPromises = [
  { big: "₹0", title: "to start", text: "Pay nothing until you like the free demo" },
  { big: "7–15", title: "days", text: "From your “yes” to your website going live" },
] as const;

/** Small benefit icons (hero + "every screen" section). */
export const benefits: { icon: IconName; label: string; text: string }[] = [
  { icon: "phone", label: "Mobile friendly", text: "Looks perfect on every phone, tablet and computer." },
  { icon: "search", label: "Google ready", text: "Set up so people can find you on Google and Maps." },
  { icon: "bolt", label: "Fast loading", text: "Opens quickly, even on slow mobile internet." },
  { icon: "lock", label: "Safe & secure", text: "Secure padlock (https) so customers trust your site." },
  { icon: "edit", label: "Easy to update", text: "Send changes on WhatsApp, we update it for you." },
];

/**
 * Trust strip below the hero.
 * Add your REAL numbers when you have them, for example:
 *   { icon: "users", value: "25+", label: "Happy clients" },
 *   { icon: "star",  value: "4.9", label: "Google rating" },
 * Items without a value show just the label.
 */
export const trustStrip: { icon: IconName; value?: string; label: string }[] = [
  { icon: "pin", label: "Based in Jaipur, we visit you" },
  { icon: "users", label: "Talk directly to the founder" },
  { icon: "monitor", label: "Free demo before you pay" },
  { icon: "shield", label: "Pay the rest only when happy" },
];
