import Link from "next/link";
import { getT } from "@/i18n/server";
import { services } from "@/content/services";
import { Icon } from "../Icon";
import { Stagger, StaggerItem } from "../motion";

/** Service cards (text comes from src/content/services.ts). */
export async function ServicesGrid() {
  const t = await getT();
  const svc = t.deep(services);
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {svc.map((s) =>
        s.wide ? (
          <StaggerItem key={s.id} className="sm:col-span-2 lg:col-span-3">
            <Link
              href={`/services#${s.id}`}
              className="group surface-hero flex flex-col gap-4 rounded-2xl p-6 shadow-lift transition-all duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:gap-6 sm:p-7"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cta text-ink transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <Icon name={s.icon} size={28} />
              </span>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-onbrand">{s.short} {s.note}</p>
              </div>
              <span className="btn btn-accent shrink-0 self-start sm:self-center">
                {s.cta} <Icon name="arrow" size={18} />
              </span>
            </Link>
          </StaggerItem>
        ) : (
        <StaggerItem key={s.id}>
          <Link
            href={`/services#${s.id}`}
            className={`group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
              s.highlight ? "surface-hero shadow-lift" : "border border-line bg-ground hover:border-accent/50 hover:bg-white"
            }`}
          >
            {/* coral line that grows across the top on hover */}
            <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-cta transition-transform duration-300 group-hover:scale-x-100" />
            <div className="flex items-start justify-between gap-3">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                  s.highlight ? "bg-cta text-ink" : "bg-white text-accent-text shadow-card group-hover:bg-accent-soft"
                }`}
              >
                <Icon name={s.icon} />
              </span>
              {s.highlight && (
                <span className="rounded-full bg-cta px-2.5 py-0.5 text-xs font-bold text-ink">{t("Most asked")}</span>
              )}
            </div>
            <h3 className={`text-[17px] font-semibold ${s.highlight ? "text-white" : "text-brand"}`}>{s.title}</h3>
            <p className={`text-sm ${s.highlight ? "text-onbrand" : "text-ink-soft"}`}>{s.short}</p>
            <div className="mt-auto flex items-center justify-between gap-2 pt-1">
              {s.startingPrice && (
                <span className={`text-[13px] font-semibold ${s.highlight ? "text-onbrand" : "text-ink-soft"}`}>{s.startingPrice}</span>
              )}
              <span className={`inline-flex items-center gap-1 text-sm font-semibold ${s.highlight ? "text-accent-light" : "text-accent-text"}`}>
                {t("Learn more")} <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </StaggerItem>
        ),
      )}
    </Stagger>
  );
}
