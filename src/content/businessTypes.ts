/**
 * ============================================================
 *  BUSINESS TYPES
 *  Shown on the home page and used in the contact form and
 *  the price calculator dropdowns.
 *  `priceFactor` slightly changes the calculator estimate
 *  (1 = normal, 1.1 = 10% more work usually).
 * ============================================================
 */
import type { IconName } from "@/components/Icon";

export type BusinessType = {
  id: string;
  label: string;
  icon: IconName;
  priceFactor: number;
};

export const businessTypes: BusinessType[] = [
  { id: "hotel", label: "Hotels & Guest Houses", icon: "bed", priceFactor: 1.1 },
  { id: "restaurant", label: "Restaurants & Cafes", icon: "food", priceFactor: 1 },
  { id: "clinic", label: "Clinics & Hospitals", icon: "health", priceFactor: 1.1 },
  { id: "shop", label: "Shops & Showrooms", icon: "shop", priceFactor: 1 },
  { id: "school", label: "Schools & Coaching", icon: "school", priceFactor: 1 },
  { id: "gym", label: "Gyms & Salons", icon: "dumbbell", priceFactor: 1 },
  { id: "realestate", label: "Real Estate", icon: "building", priceFactor: 1.1 },
  { id: "travel", label: "Travel Agents", icon: "plane", priceFactor: 1 },
  { id: "wedding", label: "Wedding & Events", icon: "heart", priceFactor: 1 },
  { id: "professional", label: "CA & Professionals", icon: "briefcase", priceFactor: 1 },
  { id: "other", label: "Other business", icon: "star", priceFactor: 1 },
];

export const businessTypeLabel = (id?: string | null) =>
  businessTypes.find((b) => b.id === id)?.label ?? id ?? "";
