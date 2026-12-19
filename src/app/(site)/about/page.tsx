import type { Metadata } from "next";
import { getT } from "@/i18n/server";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Icon, WhatsAppIcon, type IconName } from "@/components/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Lakhan Sharma - Software Developer in Jaipur",
  description:
    "ZERO DOT Tech is run by Lakhan Sharma, a software developer from Jaipur. You talk directly to him, from the first meeting to after your website goes live.",
  alternates: { canonical: "/about" },
};

const promises: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "One person, start to end", text: "No call centres, no passing you around. You have my number." },
  { icon: "chat", title: "Simple words", text: "I explain everything in plain Hindi or English. No confusing tech talk." },
  { icon: "rupee", title: "Fair, clear prices", text: "You know the price before we start. Pay the rest only when you are happy." },
  { icon: "pin", title: "Local to Jaipur", text: "I visit your shop, hotel or clinic to understand your business properly." },
  { icon: "clock", title: "On time", text: "Most websites are ready in 7–15 days. I tell you the date up front." },
  { icon: "shield", title: "Support after launch", text: "I don't disappear after delivery. Call me when you need a change." },
];

export default async function AboutPage() {
  const t = await getT();
  const promisesT = t.deep(promises);
  return (
    <>
      <PageHero eyebrow={t("About ZERO DOT Tech")} title={<>{t("Hi, I am {name}", { name: t(site.founder) })} <span aria-hidden>👋</span></>} text={t("Founder of ZERO DOT Tech and a software developer from Jaipur, Rajasthan.")} />

      <section className="section">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[auto_1fr]">
          <Reveal className="mx-auto flex flex-col items-center gap-3 lg:mx-0">
            <div aria-hidden className="flex h-40 w-40 items-center justify-center rounded-full bg-brand text-5xl font-extrabold text-white ring-8 ring-accent-soft">
              LS
            </div>
            <span className="text-sm font-semibold text-ink-soft">{t(site.founderRole)}</span>
          </Reveal>

          <Reveal className="max-w-2xl space-y-4 text-lg text-ink-soft">
            <p>
              {t("I build websites, mobile apps and smart tools that help local businesses get more customers and save time. My clients are hotel owners, restaurant owners, doctors, shopkeepers, school owners and gym owners: people who are experts in their own work and want technology that simply works.")}
            </p>
            <p>
              {t("ZERO DOT means starting from zero and putting your own dot on the internet. Every big business starts small. I take the time to understand your business, build what actually helps, and measure it by the customers it brings you.")}
            </p>
            <p className="rounded-2xl border-l-4 border-accent bg-white p-5 text-xl font-semibold text-brand shadow-card">
              &ldquo;{t("You talk directly to me, from first meeting to after launch.")}&rdquo;
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={waLink("Hi Lakhan, I want to talk about a website for my business.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon size={20} /> {t("WhatsApp me")}
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <Icon name="linkedin" size={18} /> LinkedIn
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <Reveal className="mb-8 max-w-2xl">
            <span className="eyebrow">{t("My promise to you")}</span>
            <h2 className="mt-1 text-3xl font-bold text-brand sm:text-4xl">{t("Why business owners work with me")}</h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {promisesT.map((p) => (
              <StaggerItem key={p.title} className="card card-hover flex flex-col gap-2 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Icon name={p.icon} />
                </span>
                <h3 className="text-lg font-semibold text-brand">{p.title}</h3>
                <p className="text-sm text-ink-soft">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/work" className="btn btn-outline">{t("See my work")}</Link>
            <Link href="/contact" className="btn btn-accent">{t("Book a free meeting")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
