import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mulish, Playfair_Display } from "next/font/google";
import { demos, getDemo } from "@/content/demos";
import { businessTypeLabel } from "@/content/businessTypes";
import { DemoVariant } from "./variants";

const display = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Mulish({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-body", display: "swap" });

/** Only the demos listed in src/content/demos.ts exist; anything else is a 404. */
export const dynamicParams = false;
export const generateStaticParams = () => demos.map((d) => ({ slug: d.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const demo = getDemo((await params).slug);
  if (!demo) return {};
  const type = businessTypeLabel(demo.businessTypeId);
  return {
    title: `${type} Website Demo - ${demo.name}`,
    description: `Sample ${type.toLowerCase()} website by ZERO DOT Tech Jaipur. ${demo.project.description}`,
    alternates: { canonical: `/demo/${demo.slug}` },
  };
}

export default async function DemoPage({ params }: Props) {
  const demo = getDemo((await params).slug);
  if (!demo) notFound();
  return (
    <div className={`${display.variable} ${body.variable}`} style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}>
      <DemoVariant demo={demo} />
    </div>
  );
}
