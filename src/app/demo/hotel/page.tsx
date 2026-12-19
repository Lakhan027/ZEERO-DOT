import type { Metadata } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import { HotelDemo } from "./HotelDemo";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Mulish({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Hotel Website Demo - Sunrise Haveli",
  description:
    "Sample hotel website by ZERO DOT Tech: rooms with prices, rooftop restaurant menu and WhatsApp room booking with total price. Hotel website design in Jaipur.",
  alternates: { canonical: "/demo/hotel" },
};

export default function HotelDemoPage() {
  return (
    <div className={`${display.variable} ${body.variable}`} style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
      <HotelDemo />
    </div>
  );
}
