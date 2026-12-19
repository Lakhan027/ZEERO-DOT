import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ClinicDemo } from "./ClinicDemo";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });

export const metadata: Metadata = {
  title: "Clinic Website Demo - CareWell Family Clinic",
  description:
    "Sample clinic website by ZERO DOT Tech: timings with open-now status, time-slot appointment booking on WhatsApp and a chat assistant for patients.",
  alternates: { canonical: "/demo/clinic" },
};

export default function ClinicDemoPage() {
  return (
    <div className={jakarta.className}>
      <ClinicDemo />
    </div>
  );
}
