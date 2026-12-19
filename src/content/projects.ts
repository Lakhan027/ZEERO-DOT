/**
 * ============================================================
 *  PORTFOLIO PROJECTS
 *  To add a real client project, copy one block below and
 *  change the text. `demoUrl` can be a page on this site
 *  (like "/demo/hotel") or a full link ("https://client.com").
 *  The newest project should go at the TOP of the list.
 * ============================================================
 */
import type { IconName } from "@/components/Icon";
import { demos } from "./demos";
import { businessTypeLabel } from "./businessTypes";

export type Project = {
  slug: string;
  title: string;
  businessType: string;
  description: string;
  features: string[];
  demoUrl: string;
  /** true = sample site made by us, false = real client */
  isSample: boolean;
  /** Colours for the card picture */
  art: { bg: string; kind: "hotel" | "clinic" | "shop" | "food" | "generic"; /** icon for "generic" cards */ icon?: IconName };
  /** Show on the home page preview */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "sunrise-haveli",
    title: "Sunrise Haveli Hotel",
    businessType: "Hotels & Guest Houses",
    description:
      "A heritage hotel website with rooms and prices, a rooftop restaurant menu, and room booking on WhatsApp with the total price worked out.",
    features: ["Rooms with prices", "Restaurant menu", "WhatsApp booking with total price", "Works great on mobile"],
    demoUrl: "/demo/hotel",
    isSample: true,
    art: { bg: "#0F3D3E", kind: "hotel" },
    featured: true,
  },
  {
    slug: "carewell-clinic",
    title: "CareWell Family Clinic",
    businessType: "Clinics & Hospitals",
    description:
      'A clinic website with timings, live "open now" status, time-slot booking and a chat assistant that answers patients any time.',
    features: ["Open now / closed status", "Time-slot appointment booking", "Chat assistant for patients", "Consultation fee shown"],
    demoUrl: "/demo/clinic",
    isSample: true,
    art: { bg: "#0B6E7F", kind: "clinic" },
    featured: true,
  },
  // The sample sites below are generated from src/content/demos.ts (one block per business type).
  ...demos.map((d) => ({
    slug: d.slug,
    title: d.name,
    businessType: businessTypeLabel(d.businessTypeId),
    description: d.project.description,
    features: d.project.features,
    demoUrl: `/demo/${d.slug}`,
    isSample: true,
    art: { bg: d.theme.bg, kind: "generic" as const, icon: d.heroIcon },
  })),
];
