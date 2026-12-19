/**
 * ============================================================
 *  HOW IT WORKS - the 4 steps shown on the home page
 * ============================================================
 */

export const processSteps = [
  { title: "Free meeting", text: "We visit you or talk on WhatsApp and understand your business." },
  { title: "Free demo", text: "We show you a sample design before you pay anything." },
  { title: "We build it", text: "50% advance to start. Ready in 7–15 days." },
  { title: "Go live & support", text: "Pay the rest when you are happy. We stay with you after launch." },
] as const;

/**
 * "Without a website" vs "With ZERO DOT Tech" comparison on the home page.
 * Keep each pair about the same problem: left = the pain, right = the fix.
 */
export const comparison = {
  without: {
    title: "Without a website",
    points: [
      "Customers search on Google and find your competitor",
      "Same questions on the phone all day: price, timing, address",
      "Bookings and orders are missed at night and on busy days",
      "New customers are not sure if they can trust you",
    ],
  },
  with: {
    title: "With ZERO DOT Tech",
    points: [
      "You show up on Google and Google Maps",
      "Your website answers prices, timings and location, 24 hours",
      "Bookings and enquiries reach your WhatsApp, even at night",
      "You look professional, so new customers choose you",
    ],
  },
} as const;

/** Common questions, shown on the pricing page. */
export const faqs = [
  {
    q: "What is the difference between a static and a dynamic website?",
    a: "A static website is like a digital visiting card: it shows your business, and the pages stay the same until you ask us to change them. A dynamic website does work for you: customers can book, order or pay on it, and a chat assistant can answer them. Static is cheaper (from ₹3,000). Dynamic starts from ₹15,000.",
  },
  {
    q: "Can I start with a static website and upgrade later?",
    a: "Yes. Many businesses start with a simple static website and add booking, chat or an online store later, when they need it.",
  },
  {
    q: "Do I need to know anything technical?",
    a: "No. You tell us about your business in simple words, and we do everything else. We explain every step in Hindi or English.",
  },
  {
    q: "When do I pay?",
    a: "The meeting and demo are free. You pay 50% when we start building, and the rest only when you are happy and the site goes live.",
  },
  {
    q: "How long does it take?",
    a: "Most websites are ready in 7–15 days. Apps and billing software can take a little longer; we tell you the date before we start.",
  },
  {
    q: "Can I change prices or photos later?",
    a: "Yes. Send us the change on WhatsApp. With a support plan, we do it for you quickly.",
  },
  {
    q: "Do you meet in person?",
    a: "Yes. We are based in Jaipur and happily visit your shop, hotel or office.",
  },
] as const;
