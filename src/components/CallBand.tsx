/** Big "WhatsApp or call" band: the number in large letters, easy to tap on a phone. */
import { getT } from "@/i18n/server";
import Link from "next/link";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Icon, WhatsAppIcon } from "./Icon";
import { Reveal } from "./motion";

export async function CallBand({ title = "Get your website today" }: { title?: string }) {
  const t = await getT();
  return (
    <Reveal className="surface-hero rounded-3xl shadow-lift">
      <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
        <div className="flex items-center gap-4">
          <a
            href={waLink("Hi ZERO DOT Tech, I want a website for my business.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Chat on WhatsApp")}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white transition-transform hover:scale-105 sm:h-16 sm:w-16"
          >
            <WhatsAppIcon size={34} />
          </a>
          <div>
            <p className="text-[15px] text-onbrand">{t("{title} · WhatsApp or call", { title: t(title) })}</p>
            <a href={`tel:${site.phoneE164}`} className="block whitespace-nowrap text-[1.6rem] font-extrabold tracking-tight hover:underline sm:text-4xl">
              {site.phoneDisplay}
            </a>
            <p className="mt-1 text-sm text-onbrand-muted">{t("{hours} · Hindi & English · Free demo first", { hours: t(site.callHours) })}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={waLink("Hi ZERO DOT Tech, I want a website for my business.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <WhatsAppIcon size={20} /> {t("WhatsApp now")}
          </a>
          <Link href="/contact" className="btn btn-accent">
            {t("Get a free demo")} <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
