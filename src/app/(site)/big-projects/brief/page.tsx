import type { Metadata } from "next";
import Link from "next/link";
import { getT } from "@/i18n/server";
import { PageHero } from "@/components/PageHero";
import { BriefForm } from "@/components/BigProjectForms";
import { ContactCards } from "@/components/ContactCards";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Send Your Full Project Details",
  description: "Step 2 for bigger projects: send ZERO DOT Tech the full details of your project after you have read the quotation.",
  alternates: { canonical: "/big-projects/brief" },
  robots: { index: false, follow: true },
};

export default async function BigProjectBriefPage() {
  const t = await getT();
  return (
    <>
      <PageHero
        eyebrow={t("Step 2")}
        title={t("Send your full project details")}
        text={t("After you like the quotation, tell us everything about the project here. The more we know, the more exact the plan and the price.")}
      >
        <Link href="/big-projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light underline underline-offset-2">
          <Icon name="arrow" size={14} className="rotate-180" /> {t("Back to big projects")}
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
          <BriefForm />
          <aside aria-labelledby="send-more">
            <h2 id="send-more" className="mb-2 text-xl font-bold text-brand">{t("Have documents or designs?")}</h2>
            <p className="mb-4 text-sm text-ink-soft">{t("Send files, logos, photos or sample apps on WhatsApp or email. Write your name so we can match them to your project.")}</p>
            <ContactCards />
          </aside>
        </div>
      </section>
    </>
  );
}
