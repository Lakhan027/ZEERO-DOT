import type { Metadata } from "next";
import { getT } from "@/i18n/server";
import { PageHero } from "@/components/PageHero";
import { PriceCalculator } from "@/components/PriceCalculator";
import { Packages } from "@/components/Packages";
import { SectionHead } from "@/components/SectionHead";
import { faqs } from "@/content/process";
import { CallBand } from "@/components/CallBand";
import { BigProjectBand } from "@/components/BigProjectBand";
import { WebsiteKinds } from "@/components/WebsiteKinds";

export const metadata: Metadata = {
  title: "Website Price Calculator - Know Your Cost in 1 Minute",
  description:
    "How much does a website cost in Jaipur? See the price instantly. Static websites from ₹3,000, dynamic websites with booking and chat from ₹15,000, online stores from ₹25,000.",
  alternates: { canonical: "/pricing" },
};

export default async function PricingPage() {
  const t = await getT();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <PageHero
        eyebrow={t("Price calculator")}
        title={t("How much will it cost? Find out in 1 minute")}
        text={t("Choose what you need. The price updates as you go. No sign-up needed.")}
      />

      <section className="section">
        <div className="wrap">
          <PriceCalculator />
        </div>
      </section>

      <section id="static-or-dynamic" className="section bg-mint/60">
        <div className="wrap">
          <SectionHead
            eyebrow={t("Static or dynamic?")}
            title={t("Which type of website do you need?")}
            text={t("There are two types. Here is the difference in simple words, so you pay only for what you need.")}
          />
          <WebsiteKinds />
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={t("Packages")} title={t("Or pick a ready package")} text={t("Starting prices. Most businesses choose Standard.")} />
          <Packages />
        </div>
      </section>

      <section className="section">
        <div className="wrap mb-12">
          <BigProjectBand />
        </div>
        <div className="wrap max-w-3xl">
          <SectionHead eyebrow={t("Questions")} title={t("Common questions")} />
          <div className="flex flex-col gap-3">
            {t.deep(faqs).map((f) => (
              <details key={f.q} className="card group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand">
                  {f.q}
                  <span aria-hidden className="text-2xl leading-none text-accent-text transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="wrap mt-12">
          <CallBand title="Have a question about price?" />
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
