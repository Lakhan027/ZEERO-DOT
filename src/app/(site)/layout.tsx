/** Layout for all public ZERO DOT Tech pages: header, footer, WhatsApp button and AI chat. */
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ChatWidget } from "@/components/ChatWidget";
import { OfferBar } from "@/components/OfferBar";
import { LangProvider } from "@/i18n/client";
import { getLang, getT } from "@/i18n/server";
import { dictFor } from "@/i18n/dicts";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  // The AI chat appears only when a Gemini key is set in the environment.
  const chatEnabled = Boolean(process.env.GEMINI_API_KEY?.trim());
  // These pages are built for each visitor, in the language they chose (English, Hindi, Rajasthani or Mumbai-style Hindi).
  const lang = await getLang();
  const t = await getT();

  return (
    <LangProvider lang={lang} dict={dictFor(lang)}>
      <div lang={lang === "en" ? undefined : lang === "raj" ? "raj" : "hi"}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          {t("Skip to content")}
        </a>
        <OfferBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileActionBar />
        {chatEnabled && <ChatWidget />}
      </div>
    </LangProvider>
  );
}
