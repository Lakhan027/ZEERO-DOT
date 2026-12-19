/** Slim bar at the very top of every page while the offer is on. Settings: src/content/packages.ts (offer). */
import { getT, getLang } from "@/i18n/server";
import Link from "next/link";
import { maxPercentOff, offer, offerActive, offerEndText } from "@/content/packages";
import { Icon } from "./Icon";

export async function OfferBar() {
  const t = await getT();
  const lang = await getLang();
  if (!offerActive()) return null;
  return (
    <div className="bg-cta text-ink">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-[13px] font-semibold sm:text-sm">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="sparkle" size={16} />
          {t(offer.name)}: {t("up to {percent}% off all packages", { percent: maxPercentOff() })}
        </span>
        <span className="font-medium">{t("Ends {date}", { date: offerEndText(lang) })}</span>
        <Link href="/#prices" className="inline-flex items-center gap-1 font-bold underline underline-offset-2">
          {t("See offer prices")} <Icon name="arrow" size={14} />
        </Link>
      </div>
    </div>
  );
}
