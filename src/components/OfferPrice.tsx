/**
 * Price block for a package.
 *  - Offer on:  "Regular ₹6,500" (struck through), big offer price, "Save ₹1,500 · 23% off"
 *  - Offer over: just the regular price
 * Prices and the offer dates are set in src/content/packages.ts.
 */
import { getT, getLang } from "@/i18n/server";
import { formatINR, offer, offerActive, offerEndText, percentOff, priceNow, savingsOf, type Package } from "@/content/packages";

export async function OfferPrice({ p, onDark = false, size = "lg" }: { p: Package; onDark?: boolean; size?: "lg" | "md" }) {
  const t = await getT();
  const lang = await getLang();
  const on = offerActive();
  const big = size === "lg" ? "text-[2.1rem]" : "text-3xl";
  return (
    <div>
      <div className={`text-[12px] font-semibold uppercase tracking-wider ${onDark ? "text-accent-light" : "text-accent-text"}`}>
        {on ? t(offer.name) : t("Starting from")}
      </div>
      {on && (
        <div className={`text-sm ${onDark ? "text-onbrand" : "text-ink-soft"}`}>
          {t("Regular price")} <s className="tabular-nums decoration-red-500/70 decoration-2">{formatINR(p.regularPrice)}</s>
        </div>
      )}
      <div className={`${big} font-extrabold leading-tight tabular-nums`}>
        {formatINR(priceNow(p))}
      </div>
      {on && (
        <div className="mt-1 flex flex-wrap items-center gap-2 text-[13px]">
          <span className="whitespace-nowrap rounded-full bg-cta px-2.5 py-0.5 font-bold text-ink">
            {t("Save {amount} · {percent}% off", { amount: formatINR(savingsOf(p)), percent: percentOff(p) })}
          </span>
          <span className={onDark ? "text-onbrand" : "text-ink-soft"}>{t("till {date}", { date: offerEndText(lang) })}</span>
        </div>
      )}
    </div>
  );
}
