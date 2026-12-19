import type { Metadata } from "next";
import { getT } from "@/i18n/server";
import { PageHero } from "@/components/PageHero";
import { ContactForm, type ContactFormDefaults } from "@/components/ContactForm";
import { ContactCards } from "@/components/ContactCards";
import { trustPoints } from "@/content/site";
import { services } from "@/content/services";
import { businessTypes } from "@/content/businessTypes";
import { budgetOptions } from "@/content/pricing";
import { packages, priceNow } from "@/content/packages";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Contact - Get a Free Demo",
  description:
    "Talk to ZERO DOT Tech in Jaipur. Get a free demo of your business website. Call or WhatsApp +91 96808 41772. We reply within 2 hours.",
  alternates: { canonical: "/contact" },
};

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/**
 * Reads the link (e.g. /contact?services=website,ads&businessType=hotel)
 * so the price calculator and "Ask about" buttons can pre-fill the form.
 * Only known values are accepted.
 */
function readDefaults(sp: Record<string, string | string[] | undefined>): { defaults: ContactFormDefaults; fromQuote: boolean } {
  const pkg = packages.find((p) => p.id === one(sp.package));
  // Services from the link, or the services that belong to the chosen package
  const svc = (one(sp.services) ?? pkg?.services.join(",") ?? "").split(",").filter((s) => services.some((x) => x.id === s));
  const bt = one(sp.businessType);
  const budget = one(sp.budget);
  let message = (one(sp.message) ?? "").slice(0, 1500);
  if (!message && pkg) message = `I am interested in the ${pkg.name} package (from ${"₹" + priceNow(pkg).toLocaleString("en-IN")}).`;

  return {
    defaults: {
      services: svc,
      businessType: businessTypes.some((b) => b.id === bt) ? bt : undefined,
      budget: budgetOptions.some((b) => b.value === budget) ? budget : undefined,
      message,
    },
    fromQuote: one(sp.from) === "calculator",
  };
}

export default async function ContactPage({ searchParams }: { searchParams: SP }) {
  const t = await getT();
  const { defaults, fromQuote } = readDefaults(await searchParams);

  return (
    <>
      <PageHero
        eyebrow={t("Contact")}
        title={t("Get a free demo for your business")}
        text={t("Fill this short form, or just WhatsApp us. We will call you within 2 hours (10 am – 8 pm).")}
      >
        <ul className="flex flex-wrap gap-2.5">
          {trustPoints.map((tp) => (
            <li key={tp} className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3.5 py-1.5 text-sm">
              <Icon name="check" size={16} className="text-accent-light" strokeWidth={3} /> {t(tp)}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {fromQuote && (
              <p className="mb-4 rounded-xl bg-accent-soft p-4 text-sm font-medium text-brand">
                {t("We have filled in your price calculator choices. Add your name and number and press send.")}
              </p>
            )}
            <h2 className="sr-only">{t("Send us a message")}</h2>
            <ContactForm variant="full" defaults={defaults} formType={fromQuote ? "calculator" : "full"} />
          </div>
          <aside aria-labelledby="direct">
            <h2 id="direct" className="mb-4 text-xl font-bold text-brand">{t("Or contact us directly")}</h2>
            <ContactCards />
            <p className="mt-5 text-sm text-ink-soft">
              {t("We work with businesses all over Jaipur and Rajasthan, and we are happy to visit you.")}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
