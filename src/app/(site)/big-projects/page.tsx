import type { Metadata } from "next";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Icon } from "@/components/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { QuoteForm } from "@/components/BigProjectForms";
import { CallBand } from "@/components/CallBand";
import { bigExamples, bigProjectSteps, quotationIncludes } from "@/content/bigProjects";

export const metadata: Metadata = {
  title: "Big Software Projects - Get a Free Quotation First",
  description:
    "Planning a school management system, marketplace app or company software in Jaipur? Tell us your idea and get a free written quotation first. ZERO DOT Tech builds bigger projects in phases.",
  alternates: { canonical: "/big-projects" },
};

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function BigProjectsPage({ searchParams }: { searchParams: SP }) {
  const t = await getT();
  const sp = await searchParams;
  const typeParam = Array.isArray(sp.type) ? sp.type[0] : sp.type;
  const chosen = bigExamples.find((e) => e.id === typeParam);
  const steps = t.deep(bigProjectSteps);
  const examples = t.deep(bigExamples);
  const includes = t.deep(quotationIncludes);

  return (
    <>
      <PageHero
        eyebrow={t("Bigger projects")}
        title={t("Planning a bigger project? Start with a free quotation")}
        text={t("Websites for small businesses start from ₹3,000. For bigger software, like school systems, marketplaces or company software, we first understand your idea and send a written quotation.")}
      >
        <a href="#quote" className="btn btn-accent">
          {t("Ask for a free quotation")} <Icon name="arrow" size={18} />
        </a>
      </PageHero>

      {/* How it works */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={t("How it works")} title={t("Quotation first, then full details")} text={t("You do not pay anything until you have read the quotation and are happy with it.")} />
          <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <StaggerItem as="li" key={s.title} className="card flex flex-col gap-2 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-lg font-extrabold text-white">{i + 1}</span>
                <h3 className="text-[17px] font-semibold text-brand">{s.title}</h3>
                <p className="text-sm text-ink-soft">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Examples */}
      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={t("Example projects")} title={t("What a bigger project can look like")} text={t("These are three examples. Your idea can be different, and we plan it with you.")} />
          <div className="grid gap-6 lg:grid-cols-2">
            {examples.map((e, i) => (
              <Reveal key={e.id} delay={i * 0.1} className={`h-full ${i === examples.length - 1 && examples.length % 2 === 1 ? "lg:col-span-2" : ""}`}>
                <article className="card flex h-full flex-col gap-5 p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cta text-ink">
                      <Icon name={e.icon} size={28} />
                    </span>
                    <div>
                      <span className="eyebrow">{t("Example project")}</span>
                      <h3 className="mt-1 text-xl font-bold leading-tight text-brand">{e.title}</h3>
                    </div>
                  </div>
                  <p className="text-ink-soft">{e.short}</p>

                  <div>
                    <h4 className="mb-1.5 text-sm font-bold uppercase tracking-wider text-accent-text">{t("Who it is for")}</h4>
                    <ul className="flex flex-wrap gap-2">
                      {e.whoFor.map((w) => (
                        <li key={w} className="rounded-full bg-ground px-3 py-1 text-sm">{w}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-accent-text">{t("What it can include")}</h4>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {e.modules.map((m) => (
                        <li key={m} className="flex items-start gap-2.5 text-[15px]">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                            <Icon name="check" size={12} strokeWidth={3.5} />
                          </span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2" aria-label={t("Works on")}>
                    {e.platforms.map((p) => (
                      <span key={p} className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-brand">{p}</span>
                    ))}
                  </div>

                  <dl className="mt-auto grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-ink-soft">{t("Time")}</dt>
                      <dd className="flex items-start gap-1.5 font-medium text-ink"><Icon name="clock" size={16} className="mt-0.5 shrink-0 text-accent-text" />{e.timeline}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-ink-soft">{t("Price")}</dt>
                      <dd className="font-medium text-ink">{t("Written quotation after a free chat")}</dd>
                    </div>
                  </dl>

                  <Link href={`/big-projects?type=${bigExamples[i].id}#quote`} className="btn btn-brand w-fit">
                    {t("Ask for a quotation for this")} <Icon name="arrow" size={18} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quotation form */}
      <section id="quote" className="section scroll-mt-20">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHead eyebrow={t("Step 1")} title={t("Ask for your free quotation")} text={t("Tell us about your idea. We study it and send a written quotation.")} className="mb-6" />
            <div className="card p-5">
              <h3 className="mb-3 font-bold text-brand">{t("Your quotation will include")}</h3>
              <ul className="flex flex-col gap-2.5 text-[15px]">
                {includes.map((x) => (
                  <li key={x} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                      <Icon name="check" size={12} strokeWidth={3.5} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 rounded-2xl bg-mint p-4 text-sm text-brand">
              {t("Already have a quotation from us?")}{" "}
              <Link href="/big-projects/brief" className="font-semibold underline underline-offset-2">
                {t("Send your full project details")}
              </Link>
            </p>
          </div>
          <QuoteForm defaultType={chosen?.projectType} />
        </div>
      </section>

      <section className="pb-16 sm:pb-20">
        <div className="wrap">
          <CallBand title="Want to talk first?" />
        </div>
      </section>
    </>
  );
}
