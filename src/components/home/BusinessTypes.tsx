/**
 * Business type tiles. Tapping a tile opens the contact form with that
 * business type already chosen. Types with a live sample show a "See sample" tag.
 */
import { getT } from "@/i18n/server";
import Link from "next/link";
import { businessTypes } from "@/content/businessTypes";
import { demoLinkForType } from "@/content/demos";
import { Icon } from "../Icon";
import { Stagger, StaggerItem } from "../motion";

/** Which business types have a demo site (list lives in src/content/demos.ts) */
const samples = demoLinkForType;

export async function BusinessTypes() {
  const t = await getT();
  const list = businessTypes.filter((b) => b.id !== "other");
  return (
    <Stagger as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {list.map((b, i) => {
        const sample = samples[b.id];
        const coral = i % 2 === 1;
        return (
          <StaggerItem as="li" key={b.id} className="h-full">
            <Link
              href={sample ?? `/contact?businessType=${b.id}`}
              className="group relative flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-white p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lift sm:p-5"
            >
              {sample && (
                <span className="absolute right-2 top-2 rounded-full bg-cta px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink">
                  {t("See sample")}
                </span>
              )}
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                  coral ? "bg-accent-soft text-accent-text" : "bg-mint text-brand"
                }`}
              >
                <Icon name={b.icon} size={26} />
              </span>
              <span className="text-[15px] font-semibold leading-snug text-brand">{t(b.label)}</span>
              <span className="mt-auto inline-flex items-center gap-1 text-[13px] font-semibold text-accent-text opacity-80 transition-opacity group-hover:opacity-100">
                {sample ? t("Open demo") : t("Get a demo")} <Icon name="arrow" size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
