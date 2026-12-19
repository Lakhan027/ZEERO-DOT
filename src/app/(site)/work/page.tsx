import type { Metadata } from "next";
import { getT } from "@/i18n/server";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Stagger, StaggerItem } from "@/components/motion";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Our Work - Website Samples for Hotels, Clinics & Shops",
  description:
    "See sample websites made by ZERO DOT Tech: hotel website with WhatsApp booking, clinic website with time-slot booking and chat assistant. Hotel website design in Jaipur.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const t = await getT();
  return (
    <>
      <PageHero
        eyebrow={t("Our work")}
        title={t("See what your website could look like")}
        text={t("Open these on your phone. Try the booking form, the price calculation and the chat assistant, just like your customers would.")}
      />
      <section className="section">
        <div className="wrap">
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
            <StaggerItem className="h-full">
              <div className="flex h-full min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-accent/60 bg-accent-soft/50 p-6 text-center">
                <h2 className="text-xl font-bold text-brand">{t("Your business could be next")}</h2>
                <p className="text-sm text-ink-soft">{t("We make a free sample design for your business before you pay anything.")}</p>
                <Link href="/contact" className="btn btn-accent btn-sm">{t("Get my free demo")}</Link>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </>
  );
}
