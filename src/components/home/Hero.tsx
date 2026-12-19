import Link from "next/link";
import { getT } from "@/i18n/server";
import { PhoneMockup } from "./PhoneMockup";
import { RotatingWord } from "./RotatingWord";
import { FloatingBadge } from "./FloatingBadge";
import { Icon, WhatsAppIcon } from "../Icon";
import { Reveal } from "../motion";
import { benefits, heroPromises, heroWords } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

export async function Hero() {
  const t = await getT();
  return (
    <section className="surface-hero pb-24 pt-12 sm:pt-16">
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <span className="eyebrow eyebrow-light">{t("Websites · Apps · Social Media · Jaipur")}</span>

          {/* Screen readers and Google read the full sentence; the middle word changes for the eye. */}
          <h1
            aria-label={t("More customers for your business, online")}
            className="mt-4 text-[clamp(1.85rem,8.2vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            <span aria-hidden className="block">{t("More customers")}</span>
            <span aria-hidden className="block whitespace-nowrap">
              {t("for your")} <RotatingWord words={t.deep([...heroWords])} />{t(",")}
            </span>
            <span aria-hidden className="relative inline-block">
              {t("online")}
              {/* hand-drawn underline */}
              <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-accent" aria-hidden="true">
                <path d="M3 9C40 3 80 3 110 7s60 4 87-2" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg text-onbrand">
            {t("We make websites, mobile apps, AI assistants, WhatsApp chatbots and social media ads for local businesses. Simple to use, fair price, and full support after delivery.")}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="btn btn-accent min-h-[3.25rem] px-7 text-base" href="/contact">
              {t("Get a free demo")} <Icon name="arrow" size={18} />
            </Link>
            <a className="btn btn-whatsapp min-h-[3.25rem] px-7 text-base" href={waLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={20} /> {t("Talk on WhatsApp")}
            </a>
          </div>

          {/* Two big promises: the two worries of every business owner, cost and time */}
          <ul className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2" aria-label={t("Our promises")}>
            {t.deep(heroPromises).map((p) => (
              <li key={p.big} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 backdrop-blur-sm sm:p-4">
                <span className="whitespace-nowrap bg-gradient-to-r from-[#FF9F85] to-[#FFC9A0] bg-clip-text text-3xl font-extrabold leading-none tabular-nums text-transparent sm:text-4xl">
                  {p.big}
                </span>
                <span className="leading-tight">
                  <b className="block text-[15px] text-white">{p.title}</b>
                  <span className="block text-[13px] text-onbrand">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-onbrand" aria-label={t("What every website includes")}>
            {[...benefits.slice(0, 4).map((b) => ({ icon: b.icon, label: t(b.label) })), { icon: "chat" as const, label: t("Hindi & English") }].map((b) => (
              <li key={b.label} className="inline-flex items-center gap-1.5">
                <Icon name={b.icon} size={16} className="text-accent-light" /> {b.label}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-[340px]">
          <PhoneMockup />
          {/* Floating example notifications (decorative) */}
          <FloatingBadge className="-right-1 -top-4 sm:-right-12" icon="calendar" title={t("Table booked")} text={t("Tonight · 8 pm · 4 people")} delay={0} />
          <FloatingBadge className="-bottom-5 -left-1 sm:-left-14" icon="call" title={t("New enquiry")} text={t("From your website")} delay={1.2} tone="coral" />
        </Reveal>
      </div>

      {/* Soft curve into the next section */}
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-10 w-full text-white sm:h-14">
        <path d="M0 60V30C240 0 480 0 720 22s480 30 720 2v36Z" fill="currentColor" />
      </svg>
    </section>
  );
}
