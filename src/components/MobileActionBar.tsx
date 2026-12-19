/**
 * Phone-only bar fixed to the bottom of the screen: Call, WhatsApp, Free demo.
 * Most visitors are on phones, so the three main actions are always one tap away.
 */
import { getT } from "@/i18n/server";
import Link from "next/link";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Icon, WhatsAppIcon } from "./Icon";

export async function MobileActionBar() {
  const t = await getT();
  return (
    <nav
      aria-label={t("Quick contact")}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-2 pt-2 shadow-[0_-8px_24px_rgba(11,42,42,.10)] backdrop-blur md:hidden"
      style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}
    >
      <ul className="grid grid-cols-[1fr_1fr_1.3fr] gap-2">
        <li>
          <a href={`tel:${site.phoneE164}`} className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand/20 text-[15px] font-semibold text-brand">
            <Icon name="call" size={18} /> {t("Call")}
          </a>
        </li>
        <li>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-[15px] font-semibold text-whatsapp-ink">
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
        </li>
        <li>
          <Link href="/contact" className="flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-cta text-[15px] font-bold text-ink shadow-cta">
            {t("Free demo")} <Icon name="arrow" size={16} />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
