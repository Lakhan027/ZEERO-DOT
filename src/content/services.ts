/**
 * ============================================================
 *  SERVICES
 *  Edit the text below to change the Services cards (home page)
 *  and the detailed /services page.
 *  `id` is used by the contact form and price calculator,
 *  so do not change an id once leads have been saved with it.
 * ============================================================
 */
import type { IconName } from "@/components/Icon";

export type Service = {
  id: string;
  title: string;
  /** One line for the small cards on the home page. */
  short: string;
  icon: IconName;
  /** Highlighted card (teal background). */
  highlight?: boolean;
  /** Wide card across the whole row on the home page (used for Custom Solutions). */
  wide?: boolean;
  /** Wide cards only: small line next to the text and the button label */
  note?: string;
  cta?: string;
  /** Detailed section on /services */
  whatItIs: string;
  whoFor: string[];
  benefits: string[];
  startingPrice?: string;
};

export const services: Service[] = [
  {
    id: "website",
    title: "Business Websites",
    short: "A good-looking site that works on every phone.",
    icon: "monitor",
    whatItIs:
      "Your own website with your photos, prices, timings, location and contact buttons. It looks good on mobile phones, where most of your customers will see it.",
    whoFor: ["Any shop, hotel, clinic, school or office that wants to look trusted online"],
    benefits: [
      "Customers find you on Google and trust you more",
      "Call and WhatsApp buttons, so people contact you in one tap",
      "Show prices, menu, rooms or services clearly, so fewer repeat questions",
      "Your own name online, like yourbusiness.com",
    ],
    startingPrice: "from ₹5,000",
  },
  {
    id: "ecommerce",
    title: "Online Store",
    short: "Sell your products online, take payment by UPI or card.",
    icon: "shop",
    whatItIs:
      "Your own online shop. Customers see your products with photos and prices, pay online, and you get the order on WhatsApp. You can add products and see orders yourself, from your phone.",
    whoFor: ["Shops and showrooms", "Sweet shops, bakeries and home businesses", "Anyone who gets orders on WhatsApp today"],
    benefits: [
      "Sell 24 hours a day, even when the shop is closed",
      "Payment comes straight to your bank (UPI, cards, net banking)",
      "Every order in one list: no lost WhatsApp messages",
      "Run offers with discount and coupon codes",
    ],
    startingPrice: "from ₹25,000",
  },
  {
    id: "app",
    title: "Mobile Apps",
    short: "Android and iPhone apps for booking, ordering and more.",
    icon: "phone",
    whatItIs:
      "An app with your name and logo that your customers install on their phones. They can order, book or check offers any time.",
    whoFor: ["Restaurants with home delivery", "Gyms, coaching centres and schools", "Shops with regular customers"],
    benefits: [
      "Your business is always on your customer's phone",
      "Send offers and reminders straight to their phone",
      "Repeat customers order again easily",
    ],
    startingPrice: "from ₹20,000",
  },
  {
    id: "ads",
    title: "Social Media Ads",
    short: "Facebook and Instagram ads that bring calls and visits.",
    icon: "megaphone",
    highlight: true,
    whatItIs:
      "We run ads on Facebook and Instagram that are shown to people near your business. We make the posts, set the budget and check the results every week.",
    whoFor: ["New businesses that need customers fast", "Anyone with a sale, offer or new launch", "Hotels and restaurants in busy season"],
    benefits: [
      "More calls, WhatsApp messages and walk-in customers",
      "Ads shown only to people in your area",
      "Simple monthly report: how much spent, how many people contacted you",
      "You decide the budget, and you can stop any time",
    ],
    startingPrice: "from ₹3,000 per month + ad budget",
  },
  {
    id: "chatbot",
    title: "WhatsApp Chatbots",
    short: "Answers customers day and night, takes bookings.",
    icon: "chat",
    whatItIs:
      "A smart helper on WhatsApp or your website that replies to common questions straight away: prices, timings, address, booking. It works even when you are busy or sleeping.",
    whoFor: ["Businesses that get the same questions again and again", "Hotels, clinics and coaching centres"],
    benefits: [
      "No customer waits for a reply, even at night",
      "Saves you and your staff hours every day",
      "Collects name and phone number of interested customers",
      "Replies in Hindi and English",
    ],
    startingPrice: "from ₹5,000",
  },
  {
    id: "booking",
    title: "Online Booking",
    short: "Customers book tables, rooms or appointments themselves.",
    icon: "calendar",
    whatItIs:
      "A simple form on your website where customers choose a date and time and send the booking to you on WhatsApp or email.",
    whoFor: ["Hotels and guest houses", "Clinics, salons and gyms", "Restaurants and event venues"],
    benefits: [
      "Bookings come in 24 hours a day",
      "Fewer phone calls and no double bookings",
      "The price is worked out automatically for the customer",
    ],
    startingPrice: "from ₹3,000",
  },
  {
    id: "billing",
    title: "Billing Software",
    short: "Bills, stock and sales reports in one place.",
    icon: "receipt",
    whatItIs:
      "Easy software to make bills, keep track of stock and see your daily and monthly sales. Made for the way your shop or business works.",
    whoFor: ["Shops and showrooms", "Restaurants and cafes", "Clinics and small offices"],
    benefits: [
      "Make a bill in seconds and share it on WhatsApp",
      "Know which items are running low",
      "See how much you sold today, this week and this month",
      "No more lost notebooks or wrong totals",
    ],
    startingPrice: "from ₹10,000",
  },
  {
    id: "maps",
    title: "Google Maps Listing",
    short: "Show up when people search for shops near them.",
    icon: "pin",
    whatItIs:
      "We set up and improve your business on Google Maps with photos, timings, phone number and reviews, so people nearby can find you.",
    whoFor: ["Every local business, especially new ones"],
    benefits: [
      "Appear when people search 'near me'",
      "Customers get directions straight to your door",
      "Good reviews build trust before they even visit",
    ],
    startingPrice: "from ₹1,500",
  },
  {
    id: "support",
    title: "Support & Updates",
    short: "We keep your site safe, fast and up to date.",
    icon: "wrench",
    whatItIs:
      "After your website goes live, we look after it: changing prices, adding photos, keeping it safe and fixing anything that stops working.",
    whoFor: ["Business owners who do not have time for technical work"],
    benefits: [
      "Send changes on WhatsApp and we do them for you",
      "Your site stays online, safe and fast",
      "One person to call when you need help",
    ],
    startingPrice: "from ₹1,000 per month",
  },
  {
    id: "ai",
    title: "AI Solutions",
    short: "Smart AI helpers that answer customers and save you hours.",
    icon: "bot",
    wide: true,
    note: "Free chat first. We start small and show a working demo.",
    cta: "See AI solutions",
    whatItIs:
      "We bring AI into your business in simple, useful ways. For example: a smart chat assistant that answers customers in Hindi and English using your own prices and timings, automatic WhatsApp replies and reminders, quick product descriptions and social media posts, and reports that explain your sales in plain words.",
    whoFor: [
      "Businesses that answer the same customer questions again and again",
      "Owners who spend hours on messages, posts or data entry",
      "Hotels, clinics, shops, schools and coaching centres",
    ],
    benefits: [
      "Customers get an answer in seconds, day and night, in Hindi and English",
      "Saves you and your staff hours of repeated typing every day",
      "Answers come from your own prices, timings and rules",
      "You can take over any chat yourself at any time",
      "Start with one small task and add more later",
    ],
    startingPrice: "price after a free chat",
  },
  {
    id: "custom",
    title: "Custom Solutions",
    short: "Need something special? Tell us what you need and we build it.",
    icon: "sparkle",
    wide: true,
    note: "Free chat, written price, no surprises.",
    cta: "Tell us what you need",
    whatItIs:
      "Your business is different, so your software can be different too. Tell us what you need, for example a student fee tracker, staff attendance, a delivery app or a special booking system. We talk to you for free, give you a clear price in writing, and build only what you need.",
    whoFor: [
      "Businesses with a special need that ready-made tools do not cover",
      "Owners who still work in registers, Excel or on paper",
      "Anyone who wants to start small and add features later",
    ],
    benefits: [
      "Free chat and a written price before you pay anything",
      "You choose the features, so you never pay for things you do not need",
      "Start small and add more later, when your business grows",
      "Made for how your business really works",
    ],
    startingPrice: "price after a free chat",
  },
];

/** Quick lookup: service id -> title */
export const serviceTitle = (id: string) => services.find((s) => s.id === id)?.title ?? id;

/**
 * Ideas shown as tick-boxes in "Build your own" on the Services page.
 * Add or change them freely (keep each one short).
 */
export const customIdeas = [
  "Booking system with reminders",
  "Staff attendance and salary",
  "Student fee and result tracker",
  "Customer app with offers",
  "Delivery or order tracking",
  "Stock and inventory manager",
  "Customer list (CRM) with follow-ups",
  "Online exams or quizzes",
  "WhatsApp automation",
  "AI chat assistant for my business",
  "Dashboard with daily sales reports",
  "Membership and renewal alerts",
  "Something else (I will explain)",
] as const;
