/**
 * ============================================================
 *  BIG PROJECTS (quotation first)
 *  For software bigger than a normal website: school systems,
 *  marketplaces, company software and so on.
 *  Edit the text below to change the /big-projects page.
 *  The timelines are only a rough guide, change them to what
 *  you are comfortable promising.
 * ============================================================
 */
import type { IconName } from "@/components/Icon";

/** The 4 steps shown on the page. */
export const bigProjectSteps = [
  {
    title: "Tell us your idea",
    text: "Fill a short form: what you want to build, who will use it, and your rough time and budget. It is free.",
  },
  {
    title: "Get a written quotation",
    text: "We study your idea and send a quotation: what we will build, in how many phases, how long it takes, and the price.",
  },
  {
    title: "Share the full details",
    text: "If you like the quotation, you send us the complete project information: features, users, designs and documents.",
  },
  {
    title: "We build in phases",
    text: "We build step by step and show you progress at every phase. The payment plan is written in the quotation.",
  },
] as const;

export type BigExample = {
  id: string;
  icon: IconName;
  title: string;
  short: string;
  whoFor: string[];
  modules: string[];
  platforms: string[];
  timeline: string;
  /** Matches an option in projectTypes below, so the form opens with it chosen */
  projectType: string;
};

/** A few sample big projects shown as cards. Add more by copying a block. */
export const bigExamples: BigExample[] = [
  {
    id: "school",
    icon: "school",
    title: "School Management System",
    short: "One system for admissions, fees, attendance, exams and parent updates.",
    whoFor: ["Schools and coaching institutes with 300 or more students", "Owners who still keep records in registers or Excel"],
    modules: [
      "Student and parent records",
      "Fee collection with receipts and due reminders",
      "Daily attendance (teacher login)",
      "Exams, results and report cards",
      "Timetable and homework",
      "Notices to parents on WhatsApp",
      "Reports for the owner",
    ],
    platforms: ["Website", "Android app", "Admin panel"],
    timeline: "Usually 2 to 4 months, built in phases",
    projectType: "School or institute management system",
  },
  {
    id: "marketplace",
    icon: "shop",
    title: "Online Marketplace and Delivery App",
    short: "Many sellers, one app: customers order, sellers manage, riders deliver.",
    whoFor: ["Local markets, restaurant groups and grocery networks", "Founders who want to start a delivery or multi-seller business"],
    modules: [
      "Customer app with search, cart and online payment",
      "Seller panel for products, stock and orders",
      "Delivery partner app with order list",
      "Admin panel for sellers, commission and payouts",
      "Coupons, offers and notifications",
      "Order tracking and reports",
    ],
    platforms: ["Android app", "iPhone app", "Website", "Admin panel"],
    timeline: "Usually 3 to 6 months, built in phases",
    projectType: "Online marketplace or delivery app",
  },
  {
    id: "ai",
    icon: "bot",
    title: "AI Assistant for Your Business",
    short: "An AI helper that knows your business, answers customers and helps your staff.",
    whoFor: ["Hotels, clinics, coaching institutes and shops with many customer questions", "Businesses whose staff keep explaining the same prices and rules"],
    modules: [
      "AI chat on your website and WhatsApp, in Hindi and English",
      "Answers from your own prices, timings, FAQs and documents",
      "Collects customer name and phone number as leads",
      "Hands the chat to your staff when needed",
      "Staff helper to search your own documents and records",
      "Daily summary of what customers asked",
    ],
    platforms: ["Website", "WhatsApp", "Admin panel"],
    timeline: "Usually 1 to 3 months, built in phases",
    projectType: "AI assistant or automation",
  },
];

/** What the written quotation contains. */
export const quotationIncludes = [
  "What we will build, feature by feature",
  "Phases, with what you get in each one",
  "How long each phase takes",
  "The price and the payment plan, in writing",
  "What is not included, so there are no surprises",
] as const;

/* ---------------- Options in the quotation form ---------------- */
export const projectTypes = [
  "School or institute management system",
  "Online marketplace or delivery app",
  "Hospital or clinic management",
  "Company software (ERP or CRM)",
  "AI assistant or automation",
  "Mobile app",
  "Something else",
] as const;

export const whoUses = ["Only my staff", "My customers", "Both staff and customers", "Not sure yet"] as const;
export const userCounts = ["Under 50", "50 to 500", "500 to 5,000", "More than 5,000", "Not sure yet"] as const;
export const platformOptions = ["Website", "Android app", "iPhone app", "Admin panel"] as const;
export const neededIn = ["Within 1 month", "1 to 3 months", "3 to 6 months", "No hurry"] as const;
export const budgetRanges = ["Under ₹1 lakh", "₹1 lakh to ₹3 lakh", "₹3 lakh to ₹10 lakh", "More than ₹10 lakh", "Not sure, please suggest"] as const;

/* ---------------- Questions in the full-details form (step 2) ---------------- */
export const briefQuestions = [
  { id: "goal", label: "What is the goal? What problem should it solve?", placeholder: "e.g. Collect fees online and stop losing records" },
  { id: "features", label: "List the main features you need", placeholder: "e.g. Student records, fee receipts, attendance, results" },
  { id: "users", label: "Who will use it, and what can each person do?", placeholder: "e.g. Owner sees reports, teachers mark attendance, parents see fees" },
  { id: "existing", label: "Do you use any tools or data today?", placeholder: "e.g. Excel sheets, old software, a website" },
  { id: "design", label: "Designs, colours or apps you like", placeholder: "e.g. Like the Swiggy app. Logo and colours will be sent." },
  { id: "dates", label: "Deadline or important dates", placeholder: "e.g. Must be ready before April admissions" },
  { id: "approver", label: "Who will give feedback and approvals from your side?", placeholder: "e.g. Me and my accountant" },
] as const;
