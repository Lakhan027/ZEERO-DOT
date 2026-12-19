import type { Metadata } from "next";
import { getT } from "@/i18n/server";
import { Fragment } from "react";
import Link from "next/link";
import { services } from "@/content/services";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/motion";
import { CallBand } from "@/components/CallBand";
import { BigProjectBand } from "@/components/BigProjectBand";
import { CustomRequest } from "@/components/CustomRequest";

export const metadata: Metadata = {
  title: "Services: Websites, Apps, AI, WhatsApp Chatbots & Ads",
  description:
    "Business websites, mobile apps, AI solutions, WhatsApp chatbots, online booking, billing software, Google Maps listing and social media ads for local businesses in Jaipur.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const t = await getT();
  const svc = t.deep(services);
  return (
    <>
      <PageHero
        eyebrow={t("Our services")}
        title={t("Simple tools that bring you more customers")}
        text={t("No technical words. Here is what each service is, who it is for, and what your business gets from it.")}
      >
        <nav aria-label={t("Jump to a service")} className="flex flex-wrap gap-2">
          {svc.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full bg-brand-light px-3.5 py-1.5 text-sm font-medium hover:bg-accent hover:text-ink">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="wrap flex flex-col gap-6 py-14">
        {svc.map((s, i) => (
          <Fragment key={s.id}>
          <Reveal as="section" className="scroll-mt-24">
            <article
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className={`card grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] ${s.highlight ? "border-2 border-accent" : ""}`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.highlight ? "bg-accent text-ink" : "bg-accent-soft text-accent-text"}`}>
                    <Icon name={s.icon} size={28} />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{t("Service {n}", { n: i + 1 })}</span>
                    <h2 id={`${s.id}-title`} className="text-2xl font-bold text-brand">{s.title}</h2>
                  </div>
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-bold uppercase tracking-wider text-accent-text">{t("What it is")}</h3>
                  <p className="text-ink-soft">{s.whatItIs}</p>
                </div>
                <div>
                  <h3 className="mb-1.5 text-sm font-bold uppercase tracking-wider text-accent-text">{t("Who it is for")}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {s.whoFor.map((w) => (
                      <li key={w} className="rounded-full bg-ground px-3 py-1 text-sm">{w}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-2xl bg-ground p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-accent-text">{t("What your business gets")}</h3>
                <ul className="flex flex-col gap-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                        <Icon name="check" size={14} strokeWidth={3.5} />
                      </span>
                      <span className="font-medium">{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  {s.startingPrice && <span className="font-semibold text-brand">{s.startingPrice}</span>}
                  <Link href={`/contact?services=${s.id}`} className="btn btn-brand btn-sm">
                    {t("Ask about this")} <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
          {s.id === "custom" && (
            <Reveal>
              <CustomRequest />
            </Reveal>
          )}
          </Fragment>
        ))}

        <Reveal className="card flex flex-col items-start gap-4 bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-2xl font-bold text-brand">{t("Not sure what you need?")}</h2>
            <p className="text-ink-soft">{t("Tell us about your business. We suggest the right plan for free.")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/pricing" className="btn btn-outline">{t("Check price")}</Link>
            <Link href="/contact" className="btn btn-accent">{t("Get a free demo")}</Link>
          </div>
        </Reveal>

        <BigProjectBand />

        <CallBand />
      </div>
    </>
  );
}
