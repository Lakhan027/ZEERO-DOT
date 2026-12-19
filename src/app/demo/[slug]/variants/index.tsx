/**
 * Picks the design for each sample website.
 * Every business type has its own layout and its own feature
 * (menu with veg filter, EMI calculator, class timetable...).
 * A demo added to src/content/demos.ts without a design here still
 * works: it uses the simple common template (DemoSite).
 */
import type { ComponentType } from "react";
import type { Demo } from "@/content/demos";
import { DemoSite } from "../DemoSite";
import { RestaurantDemo } from "./RestaurantDemo";
import { ShopDemo } from "./ShopDemo";
import { CoachingDemo } from "./CoachingDemo";
import { GymDemo } from "./GymDemo";
import { RealEstateDemo } from "./RealEstateDemo";
import { TravelDemo } from "./TravelDemo";
import { WeddingDemo } from "./WeddingDemo";
import { CaDemo } from "./CaDemo";

const designs: Record<string, ComponentType<{ demo: Demo }>> = {
  restaurant: RestaurantDemo,
  shop: ShopDemo,
  coaching: CoachingDemo,
  gym: GymDemo,
  "real-estate": RealEstateDemo,
  travel: TravelDemo,
  wedding: WeddingDemo,
  ca: CaDemo,
};

export function DemoVariant({ demo }: { demo: Demo }) {
  const Design = designs[demo.slug] ?? DemoSite;
  return <Design demo={demo} />;
}
