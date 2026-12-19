/**
 * ============================================================
 *  SAMPLE WEBSITES (demos) for each business type
 *  Each block below becomes a full demo page at /demo/<slug>.
 *  To add a new demo, copy a block and change the text, colours
 *  and prices. (The hotel and clinic demos have their own pages.)
 *
 *  mode "cart" = visitor adds items and sends an order on WhatsApp
 *  mode "pick" = visitor picks one option (plan, course, package...)
 *                and sends an enquiry on WhatsApp
 *  All prices and names are examples only.
 * ============================================================
 */
import type { IconName } from "@/components/Icon";

export type DemoField = {
  id: string;
  label: string;
  type: "text" | "select" | "date" | "textarea";
  options?: string[];
  placeholder?: string;
};

export type DemoItem = {
  name: string;
  note?: string;
  /** Number used for totals. Leave out if you only want to show `priceText`. */
  price?: number;
  /** Text shown instead of the number, e.g. "₹42 Lakh" */
  priceText?: string;
  /** e.g. "per month", "per person" */
  unit?: string;
};

export type Demo = {
  slug: string;
  /** Matches an id in businessTypes.ts */
  businessTypeId: string;
  name: string;
  place: string;
  theme: {
    /** Dark main colour (header, hero) */
    bg: string;
    /** Highlight colour (buttons, badges) */
    accent: string;
    /** Text colour used ON the accent colour */
    onAccent: string;
    /** Pale page background */
    soft: string;
    /** Body text colour */
    ink: string;
    font: "serif" | "sans";
  };
  heroIcon: IconName;
  hero: { eyebrow: string; title: string; text: string; cta: string };
  /** Open-now badge (India time, every day) */
  hours?: { from: number; to: number; label: string };
  facts: { big: string; label: string }[];
  mode: "cart" | "pick";
  items: { eyebrow: string; title: string; intro: string; list: DemoItem[] };
  /** pick mode only: total = price x chosen number (e.g. travellers, guests) */
  multiplier?: { label: string; options: number[]; unit: string };
  highlights: { icon: IconName; title: string; text: string }[];
  form: { eyebrow: string; title: string; intro: string; button: string; subject: string; fields: DemoField[] };
  /** Used for the card on the "Our Work" page */
  project: { description: string; features: string[] };
};

export const demos: Demo[] = [
  /* ---------------------------------------------------------- Restaurant */
  {
    slug: "restaurant",
    businessTypeId: "restaurant",
    name: "Spice Route Café",
    place: "Malviya Nagar, Jaipur",
    theme: { bg: "#4A1D12", accent: "#F59E0B", onAccent: "#2B140D", soft: "#FFF7E8", ink: "#2B140D", font: "serif" },
    heroIcon: "food",
    hero: {
      eyebrow: "Café & restaurant · Jaipur",
      title: "Fresh food, hot from our kitchen to your table",
      text: "Order on WhatsApp in 1 minute. Pick your dishes and we work out the total. Dine-in, pickup or home delivery.",
      cta: "Order now",
    },
    hours: { from: 11, to: 23, label: "11 am – 11 pm" },
    facts: [
      { big: "11–11", label: "open daily" },
      { big: "30 min", label: "home delivery" },
      { big: "100%", label: "pure veg" },
    ],
    mode: "cart",
    items: {
      eyebrow: "Our menu",
      title: "Pick your favourites",
      intro: "Tap + to add a dish. Your total updates as you go.",
      list: [
        { name: "Paneer Tikka", note: "Smoky, charcoal-grilled, mint chutney", price: 260 },
        { name: "Dal Makhani", note: "Slow-cooked overnight, butter on top", price: 220 },
        { name: "Veg Biryani", note: "Long-grain rice, raita on the side", price: 240 },
        { name: "Butter Naan", note: "Fresh from the tandoor", price: 40 },
        { name: "Pyaaz Kachori (2)", note: "Jaipur's breakfast favourite", price: 60 },
        { name: "Masala Chai", note: "Ginger and cardamom", price: 30 },
        { name: "Cold Coffee", note: "With ice cream", price: 110 },
        { name: "Gulab Jamun (2)", note: "Served warm", price: 70 },
      ],
    },
    highlights: [
      { icon: "sparkle", title: "Fresh every day", text: "Cooked fresh, never reheated." },
      { icon: "clock", title: "Quick delivery", text: "Hot food at your door in about 30 minutes." },
      { icon: "chat", title: "Easy ordering", text: "No app to install. Just send on WhatsApp." },
      { icon: "users", title: "Party orders", text: "Birthday and office orders, with a special price." },
    ],
    form: {
      eyebrow: "Place your order",
      title: "Send your order on WhatsApp",
      intro: "Add your name and number. Your order opens in WhatsApp, and we confirm it in minutes.",
      button: "Send order on WhatsApp",
      subject: "Food order",
      fields: [
        { id: "orderType", label: "How do you want it?", type: "select", options: ["Home delivery", "Pickup", "Dine-in"] },
        { id: "address", label: "Address (for delivery)", type: "text", placeholder: "House no., colony, landmark" },
      ],
    },
    project: {
      description: "A café website with a full menu, a cart that adds up the total, and orders sent straight to WhatsApp.",
      features: ["Menu with prices", "Add-to-cart with live total", "Order sent on WhatsApp", "Open now / closed status"],
    },
  },

  /* ---------------------------------------------------------- Shop */
  {
    slug: "shop",
    businessTypeId: "shop",
    name: "Pink City Fashion",
    place: "Johari Bazaar, Jaipur",
    theme: { bg: "#4A1942", accent: "#FB7185", onAccent: "#3B0A24", soft: "#FFF5F8", ink: "#2E1230", font: "serif" },
    heroIcon: "shop",
    hero: {
      eyebrow: "Clothing showroom · Jaipur",
      title: "Jaipuri style, now one tap away",
      text: "See our collection, choose what you like and send your order on WhatsApp. Pickup from the shop or delivery to your home.",
      cta: "Shop the collection",
    },
    hours: { from: 10, to: 21, label: "10 am – 9 pm" },
    facts: [
      { big: "500+", label: "designs in store" },
      { big: "Free", label: "alteration" },
      { big: "COD", label: "cash on delivery" },
    ],
    mode: "cart",
    items: {
      eyebrow: "New arrivals",
      title: "Our collection",
      intro: "Add what you like. We confirm size and colour with you on WhatsApp.",
      list: [
        { name: "Cotton Kurti", note: "Hand block print, S to XXL", price: 799 },
        { name: "Bandhej Dupatta", note: "Pure cotton, many colours", price: 499 },
        { name: "Men's Kurta Set", note: "Cotton blend, with pyjama", price: 1499 },
        { name: "Block-print Saree", note: "Soft mulmul, Sanganer print", price: 1299 },
        { name: "Jaipuri Razai", note: "Double bed, pure cotton filling", price: 1899 },
        { name: "Leather Mojari", note: "Handmade, sizes 5 to 11", price: 599 },
      ],
    },
    highlights: [
      { icon: "star", title: "Handpicked designs", text: "Local artisans, fair prices." },
      { icon: "edit", title: "Free alteration", text: "We fit it for you at no extra cost." },
      { icon: "shield", title: "Easy exchange", text: "Wrong size? Exchange within 7 days." },
      { icon: "rupee", title: "Cash on delivery", text: "Pay when your parcel arrives." },
    ],
    form: {
      eyebrow: "Your cart",
      title: "Send your order on WhatsApp",
      intro: "We call to confirm size, colour and delivery time.",
      button: "Send order on WhatsApp",
      subject: "Shop order",
      fields: [
        { id: "orderType", label: "How do you want it?", type: "select", options: ["Home delivery", "Pick up from shop"] },
        { id: "address", label: "Delivery address", type: "text", placeholder: "House no., colony, city" },
      ],
    },
    project: {
      description: "A showroom website with the full collection, a cart with live total, and orders sent on WhatsApp.",
      features: ["Product list with prices", "Add-to-cart with live total", "Order sent on WhatsApp", "Open now / closed status"],
    },
  },

  /* ---------------------------------------------------------- School / coaching */
  {
    slug: "coaching",
    businessTypeId: "school",
    name: "Brightpath Coaching Classes",
    place: "Vaishali Nagar, Jaipur",
    theme: { bg: "#14306B", accent: "#FBBF24", onAccent: "#2B1B00", soft: "#F1F5FF", ink: "#13244A", font: "sans" },
    heroIcon: "school",
    hero: {
      eyebrow: "Coaching institute · Jaipur",
      title: "Small batches. Real attention. Better marks.",
      text: "See our courses and fees, then book a free demo class for your child in one minute.",
      cta: "Book a free demo class",
    },
    hours: { from: 8, to: 20, label: "8 am – 8 pm" },
    facts: [
      { big: "20", label: "students per batch" },
      { big: "Free", label: "demo class" },
      { big: "Weekly", label: "tests and parent updates" },
    ],
    mode: "pick",
    items: {
      eyebrow: "Courses and fees",
      title: "Choose a course",
      intro: "Pick the course you are interested in. Fees are per month.",
      list: [
        { name: "Class 9–10 · Maths and Science", note: "Mon–Sat · 1.5 hours a day", price: 1800, unit: "per month" },
        { name: "Class 11–12 · Science (PCM / PCB)", note: "Mon–Sat · 2 hours a day", price: 3200, unit: "per month" },
        { name: "Class 11–12 · Commerce", note: "Mon–Sat · 1.5 hours a day", price: 2500, unit: "per month" },
        { name: "JEE / NEET Foundation", note: "Class 8–10 · weekend tests", price: 4500, unit: "per month" },
        { name: "Spoken English", note: "All ages · 3 days a week", price: 1200, unit: "per month" },
      ],
    },
    highlights: [
      { icon: "users", title: "Small batches", text: "Only 20 students, so every child is seen." },
      { icon: "chat", title: "Parent updates", text: "Progress report on WhatsApp every week." },
      { icon: "clock", title: "Flexible timings", text: "Morning and evening batches." },
      { icon: "check", title: "Free demo class", text: "Attend one class before you decide." },
    ],
    form: {
      eyebrow: "Free demo class",
      title: "Book a free demo class",
      intro: "Share your details and preferred batch. We confirm the day and time on WhatsApp.",
      button: "Book demo on WhatsApp",
      subject: "Demo class request",
      fields: [
        { id: "student", label: "Student's name", type: "text", placeholder: "e.g. Aarav Sharma" },
        { id: "batch", label: "Preferred batch", type: "select", options: ["Morning", "Afternoon", "Evening"] },
        { id: "date", label: "Preferred day", type: "date" },
      ],
    },
    project: {
      description: "A coaching centre website with courses and monthly fees, and a free demo class request sent on WhatsApp.",
      features: ["Course list with fees", "Choose a course and batch", "Demo class request on WhatsApp", "Open now / closed status"],
    },
  },

  /* ---------------------------------------------------------- Gym */
  {
    slug: "gym",
    businessTypeId: "gym",
    name: "FlexZone Gym",
    place: "Mansarovar, Jaipur",
    theme: { bg: "#111827", accent: "#A3E635", onAccent: "#1A2E05", soft: "#F3F4F6", ink: "#111827", font: "sans" },
    heroIcon: "dumbbell",
    hero: {
      eyebrow: "Gym & fitness · Jaipur",
      title: "Your fitness journey starts with one free day",
      text: "Modern equipment, trained coaches and clean showers. Choose a plan and book your free trial on WhatsApp.",
      cta: "Get my free trial",
    },
    hours: { from: 5, to: 22, label: "5 am – 10 pm" },
    facts: [
      { big: "5–10", label: "open from 5 am to 10 pm" },
      { big: "Free", label: "1-day trial" },
      { big: "Trainers", label: "on the floor all day" },
    ],
    mode: "pick",
    items: {
      eyebrow: "Membership plans",
      title: "Pick your plan",
      intro: "The longer the plan, the less you pay per month.",
      list: [
        { name: "1 Month", note: "Gym access · try it out", price: 1500, unit: "total" },
        { name: "3 Months", note: "Gym access · Save ₹600", price: 3900, unit: "total" },
        { name: "6 Months", note: "Gym + diet chart · Save ₹2,500", price: 6500, unit: "total" },
        { name: "12 Months", note: "Gym + diet chart + 2 PT sessions · Save ₹8,000", price: 9999, unit: "total" },
      ],
    },
    highlights: [
      { icon: "dumbbell", title: "Modern equipment", text: "Cardio, free weights and machines." },
      { icon: "users", title: "Personal training", text: "One-to-one coaching, ask for the price." },
      { icon: "shield", title: "Clean and safe", text: "Cleaned every day, with showers and lockers." },
      { icon: "sparkle", title: "Free trial day", text: "Come and try before you join." },
    ],
    form: {
      eyebrow: "Join or try",
      title: "Book your free trial",
      intro: "Tell us when you would like to visit. We confirm on WhatsApp.",
      button: "Book trial on WhatsApp",
      subject: "Gym trial request",
      fields: [
        { id: "goal", label: "Your goal", type: "select", options: ["Lose weight", "Build muscle", "Stay fit", "Not sure yet"] },
        { id: "slot", label: "Preferred time", type: "select", options: ["Morning (5–10 am)", "Afternoon (10 am–5 pm)", "Evening (5–10 pm)"] },
      ],
    },
    project: {
      description: "A gym website with membership plans, savings shown clearly, and a free trial booking on WhatsApp.",
      features: ["Plans with prices", "Choose a plan and time slot", "Free trial request on WhatsApp", "Open now / closed status"],
    },
  },

  /* ---------------------------------------------------------- Real estate */
  {
    slug: "real-estate",
    businessTypeId: "realestate",
    name: "Royal Nest Properties",
    place: "C-Scheme, Jaipur",
    theme: { bg: "#16213E", accent: "#C9A227", onAccent: "#1B1400", soft: "#F7F5EE", ink: "#16213E", font: "serif" },
    heroIcon: "building",
    hero: {
      eyebrow: "Property dealer · Jaipur",
      title: "Find a home you will love, in the right area",
      text: "See verified properties with prices, then book a site visit at a time that suits you.",
      cta: "Book a site visit",
    },
    hours: { from: 10, to: 20, label: "10 am – 8 pm" },
    facts: [
      { big: "Verified", label: "papers checked" },
      { big: "Free", label: "site visit and pickup" },
      { big: "Loan", label: "help on request" },
    ],
    mode: "pick",
    items: {
      eyebrow: "Featured properties",
      title: "Properties you can visit this week",
      intro: "Choose a property you like. We arrange a visit.",
      list: [
        { name: "2 BHK Flat · Mansarovar", note: "1,050 sq ft · 3rd floor · lift · parking", priceText: "₹42 Lakh" },
        { name: "3 BHK Villa · Vaishali Nagar", note: "1,800 sq ft · garden · 2 car parking", priceText: "₹95 Lakh" },
        { name: "Plot 150 sq yd · Jagatpura", note: "JDA approved · east facing", priceText: "₹38 Lakh" },
        { name: "Shop 400 sq ft · C-Scheme", note: "Main road · ground floor", priceText: "₹1.2 Crore" },
      ],
    },
    highlights: [
      { icon: "shield", title: "Verified properties", text: "We check the papers before we show you." },
      { icon: "pin", title: "Free site visit", text: "We take you to the property, at your time." },
      { icon: "rupee", title: "Home loan help", text: "Help with bank loan paperwork." },
      { icon: "users", title: "Honest advice", text: "We tell you the real pros and cons." },
    ],
    form: {
      eyebrow: "Site visit",
      title: "Book a free site visit",
      intro: "Tell us what you are looking for. We call you back to fix the visit.",
      button: "Book visit on WhatsApp",
      subject: "Site visit request",
      fields: [
        { id: "budget", label: "Your budget", type: "select", options: ["Under ₹40 Lakh", "₹40 – 80 Lakh", "₹80 Lakh – 1.5 Crore", "Above ₹1.5 Crore"] },
        { id: "date", label: "Preferred visit day", type: "date" },
      ],
    },
    project: {
      description: "A property website with listings and prices, and a site visit booking sent on WhatsApp.",
      features: ["Property listings with prices", "Choose a property and budget", "Site visit request on WhatsApp", "Open now / closed status"],
    },
  },

  /* ---------------------------------------------------------- Travel */
  {
    slug: "travel",
    businessTypeId: "travel",
    name: "Wanderers Travels",
    place: "MI Road, Jaipur",
    theme: { bg: "#0B4F6C", accent: "#FF9F1C", onAccent: "#2B1700", soft: "#EEF8FB", ink: "#0B2F3F", font: "sans" },
    heroIcon: "plane",
    hero: {
      eyebrow: "Travel agent · Jaipur",
      title: "Holidays planned for you, with no stress",
      text: "Pick a tour, choose how many people are travelling and see the price straight away. Hotels, cab and sightseeing included.",
      cta: "Plan my trip",
    },
    hours: { from: 10, to: 19, label: "10 am – 7 pm" },
    facts: [
      { big: "Hotel", label: "cab and sightseeing included" },
      { big: "24×7", label: "support during your trip" },
      { big: "Pay", label: "50% now, rest later" },
    ],
    mode: "pick",
    items: {
      eyebrow: "Popular tours",
      title: "Choose your holiday",
      intro: "Prices are per person, shared room. Kids under 5 are free.",
      list: [
        { name: "Rajasthan Heritage · 5N / 6D", note: "Jaipur, Jodhpur, Jaisalmer, Udaipur", price: 14500, unit: "per person" },
        { name: "Goa Beach Holiday · 4N / 5D", note: "Hotel near beach, North and South Goa", price: 12900, unit: "per person" },
        { name: "Manali – Shimla · 6N / 7D", note: "Hill stations, Rohtang visit extra", price: 16500, unit: "per person" },
        { name: "Udaipur Weekend · 2N / 3D", note: "Lake city, boat ride, city palace", price: 6900, unit: "per person" },
      ],
    },
    multiplier: { label: "Number of travellers", options: [1, 2, 3, 4, 5, 6], unit: "traveller" },
    highlights: [
      { icon: "bed", title: "Good stays", text: "Clean, comfortable hotels, checked by us." },
      { icon: "clock", title: "On-time pickups", text: "Cab and driver confirmed before you leave." },
      { icon: "call", title: "24×7 support", text: "Call us any time during your trip." },
      { icon: "rupee", title: "Clear price", text: "No hidden charges. 50% advance only." },
    ],
    form: {
      eyebrow: "Plan your trip",
      title: "Get your trip quote",
      intro: "Share your dates. We send the full plan and final price on WhatsApp.",
      button: "Get quote on WhatsApp",
      subject: "Tour enquiry",
      fields: [
        { id: "date", label: "Travel date", type: "date" },
        { id: "from", label: "Travelling from", type: "text", placeholder: "e.g. Jaipur" },
      ],
    },
    project: {
      description: "A travel agent website with tour packages, a price that updates with the number of travellers, and a quote request on WhatsApp.",
      features: ["Tour packages with prices", "Price by number of travellers", "Quote request on WhatsApp", "Open now / closed status"],
    },
  },

  /* ---------------------------------------------------------- Wedding & events */
  {
    slug: "wedding",
    businessTypeId: "wedding",
    name: "Shubh Vivah Events",
    place: "Tonk Road, Jaipur",
    theme: { bg: "#6B1F3A", accent: "#E8B85A", onAccent: "#2B1500", soft: "#FFF8F0", ink: "#3A1425", font: "serif" },
    heroIcon: "heart",
    hero: {
      eyebrow: "Wedding & event planners · Jaipur",
      title: "Your special day, planned beautifully",
      text: "Decor, catering, music and stage, all in one place. Choose a package, enter the number of guests and see the price.",
      cta: "Get my event quote",
    },
    facts: [
      { big: "One", label: "team for everything" },
      { big: "Free", label: "venue and decor planning call" },
      { big: "Pay", label: "in 3 easy instalments" },
    ],
    mode: "pick",
    items: {
      eyebrow: "Event packages",
      title: "Choose a package",
      intro: "Catering price is per plate. Decor is planned with you.",
      list: [
        { name: "Silver", note: "Veg buffet · basic stage · sound system", price: 850, unit: "per plate" },
        { name: "Gold", note: "Veg buffet + live counters · flower decor · DJ", price: 1250, unit: "per plate" },
        { name: "Royal", note: "Premium menu · themed decor · photo and video", price: 1800, unit: "per plate" },
      ],
    },
    multiplier: { label: "Number of guests", options: [100, 150, 200, 300, 500], unit: "guest" },
    highlights: [
      { icon: "heart", title: "Everything in one place", text: "Decor, food, music and photos by one team." },
      { icon: "pin", title: "Venue help", text: "We help you find the right hall or lawn." },
      { icon: "star", title: "Your ideas, our hands", text: "Themes and menus made your way." },
      { icon: "check", title: "On the day", text: "A coordinator stays with you till the end." },
    ],
    form: {
      eyebrow: "Plan your event",
      title: "Get your event quote",
      intro: "Share a few details and we call you to plan the rest. No payment now.",
      button: "Get quote on WhatsApp",
      subject: "Event enquiry",
      fields: [
        { id: "event", label: "Type of event", type: "select", options: ["Wedding", "Engagement", "Birthday", "Corporate event", "Other"] },
        { id: "date", label: "Event date", type: "date" },
      ],
    },
    project: {
      description: "An event planner website with packages, a price that updates with the number of guests, and a quote request on WhatsApp.",
      features: ["Packages with per-plate price", "Price by number of guests", "Event quote on WhatsApp", "Easy to update for each season"],
    },
  },

  /* ---------------------------------------------------------- CA / professionals */
  {
    slug: "ca",
    businessTypeId: "professional",
    name: "Mehta & Associates",
    place: "Chartered Accountants, Jaipur",
    theme: { bg: "#064E3B", accent: "#FCD34D", onAccent: "#2B2000", soft: "#F2FAF6", ink: "#08301F", font: "serif" },
    heroIcon: "briefcase",
    hero: {
      eyebrow: "Chartered Accountants · Jaipur",
      title: "Taxes and accounts, handled by people you can trust",
      text: "ITR, GST, company registration and bookkeeping at clear fees. Book a consultation in one minute.",
      cta: "Book a consultation",
    },
    hours: { from: 10, to: 19, label: "10 am – 7 pm (Mon–Sat)" },
    facts: [
      { big: "Fixed", label: "fees, no surprises" },
      { big: "Online", label: "send documents on WhatsApp" },
      { big: "On time", label: "every deadline met" },
    ],
    mode: "pick",
    items: {
      eyebrow: "Services and fees",
      title: "How can we help?",
      intro: "Choose the service you need. Fees are starting prices.",
      list: [
        { name: "Income Tax Return (salaried)", note: "Filing + refund follow-up", price: 1000, unit: "one time" },
        { name: "GST Registration", note: "Papers, filing and certificate", price: 2500, unit: "one time" },
        { name: "GST Return Filing", note: "Monthly, up to 50 invoices", price: 1500, unit: "per month" },
        { name: "Private Limited Company", note: "Name, DIN, PAN, incorporation", price: 7999, unit: "one time" },
        { name: "Accounting and Bookkeeping", note: "Monthly books and reports", price: 3000, unit: "per month" },
        { name: "Tax Planning Consultation", note: "30 minutes with a CA", price: 800, unit: "per session" },
      ],
    },
    highlights: [
      { icon: "shield", title: "Safe and private", text: "Your documents are kept confidential." },
      { icon: "chat", title: "Simple language", text: "We explain taxes without confusing words." },
      { icon: "clock", title: "Deadline reminders", text: "We remind you before every due date." },
      { icon: "rupee", title: "Clear fees", text: "You know the fee before we start." },
    ],
    form: {
      eyebrow: "Consultation",
      title: "Book a consultation",
      intro: "Tell us what you need. We call you to fix a time.",
      button: "Book on WhatsApp",
      subject: "Consultation request",
      fields: [
        { id: "client", label: "You are a", type: "select", options: ["Salaried person", "Shop or business owner", "Company / startup", "Other"] },
        { id: "date", label: "Preferred day", type: "date" },
      ],
    },
    project: {
      description: "A CA firm website with services and fees, and consultation booking sent on WhatsApp.",
      features: ["Services with clear fees", "Choose a service and client type", "Consultation request on WhatsApp", "Open now / closed status"],
    },
  },
];

export const getDemo = (slug: string) => demos.find((d) => d.slug === slug);

/** business type id -> demo page link (hotel and clinic have their own pages) */
export const demoLinkForType: Record<string, string> = {
  hotel: "/demo/hotel",
  clinic: "/demo/clinic",
  ...Object.fromEntries(demos.map((d) => [d.businessTypeId, `/demo/${d.slug}`])),
};
