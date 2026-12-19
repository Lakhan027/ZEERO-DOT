import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { waLink } from "@/lib/whatsapp";
import { LangProvider } from "@/i18n/client";
import { getLang, getT } from "@/i18n/server";
import { dictFor } from "@/i18n/dicts";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default async function NotFound() {
  const lang = await getLang();
  const t = await getT();
  return (
    <LangProvider lang={lang} dict={dictFor(lang)}>
      <Header />
      <main id="main" className="section">
        <div className="wrap flex max-w-2xl flex-col items-center text-center">
          <div aria-hidden className="relative mb-6">
            <span className="text-[7rem] font-extrabold leading-none text-brand sm:text-[9rem]">4</span>
            <span className="mx-1 inline-flex h-24 w-24 -translate-y-3 items-center justify-center rounded-3xl bg-accent text-6xl font-extrabold text-ink sm:h-28 sm:w-28">
              0
            </span>
            <span className="text-[7rem] font-extrabold leading-none text-brand sm:text-[9rem]">4</span>
          </div>
          <h1 className="text-3xl font-bold text-brand sm:text-4xl">{t("Oops! This page is not here")}</h1>
          <p className="mt-3 text-lg text-ink-soft">
            {t("The link may be old or typed wrong. Don't worry, let's get you back on track.")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-brand">
              <Icon name="arrow" size={18} className="rotate-180" /> {t("Go to home page")}
            </Link>
            <Link href="/services" className="btn btn-outline">{t("See our services")}</Link>
            <a href={waLink("Hi ZERO DOT Tech, I could not find a page on your website.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              <WhatsAppIcon size={18} /> {t("Ask on WhatsApp")}
            </a>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileActionBar />
    </LangProvider>
  );
}
