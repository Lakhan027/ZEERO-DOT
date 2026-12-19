import Link from "next/link";
import { getT, getLang } from "@/i18n/server";
import { monthlyPlans, offerActive, offerEndText, packageNote, packages, websiteKinds, type WebsiteKind } from "@/content/packages";
import { Icon } from "./Icon";
import { OfferPrice } from "./OfferPrice";
import { Reveal, Stagger, StaggerItem } from "./motion";

/** Small "Static website" / "Dynamic website" tag on each package. */
function KindTag({ kind, label, onDark = false }: { kind: WebsiteKind; label: string; onDark?: boolean }) {
  const dynamic = kind === "dynamic";
  const look = onDark ? "bg-white/15 text-white ring-1 ring-white/20" : dynamic ? "bg-accent-soft text-accent-text" : "bg-mint text-brand";
  return (
    <span className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${look}`}>
      <Icon name={dynamic ? "bolt" : "monitor"} size={12} strokeWidth={2.5} /> {label}
    </span>
  );
}

/** Package cards (2 per row on tablets, 4 on computers) plus the monthly plans strip. */
export async function Packages() {
  const t = await getT();
  const lang = await getLang();
  const pk = t.deep(packages);
  const slim = pk.filter((p) => p.layout === "slim");
  const main = pk.filter((p) => p.layout !== "slim");
  return (
    <>
      {/* Slim "Starter" card(s) above the main packages */}
      {slim.map((p) => (
        <Reveal key={p.id} className="mb-6">
          <div className="card card-hover flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3 lg:w-64 lg:shrink-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-brand">
                <Icon name={p.icon} size={22} />
              </span>
              <div>
                <span className="flex flex-wrap gap-1.5">
                  <span className="inline-block rounded-full bg-cta px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">{t("Lowest price")}</span>
                  <KindTag kind={p.kind} label={t(websiteKinds[p.kind].label)} />
                </span>
                <h3 className="text-xl font-bold text-brand">{p.name}</h3>
                <p className="text-sm text-ink-soft">{p.bestFor}</p>
              </div>
            </div>
            <ul className="grid flex-1 gap-x-5 gap-y-2 text-[15px] sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                    <Icon name="check" size={12} strokeWidth={3.5} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 lg:flex-col lg:items-stretch lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div className="text-brand">
                <OfferPrice p={p} />
              </div>
              <Link href={`/contact?package=${p.id}`} className="btn btn-brand whitespace-nowrap">
                {t("Get started")} <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </Reveal>
      ))}

      <Stagger className="grid items-stretch gap-5 pt-3 sm:grid-cols-2 xl:grid-cols-4">
        {main.map((p) => {
          const best = Boolean(p.badge);
          return (
            <StaggerItem key={p.id} className="h-full">
              <div
                className={`relative flex h-full flex-col gap-4 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${
                  best ? "bg-brand text-white shadow-lift ring-2 ring-accent" : "card"
                }`}
              >
                {best && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-ink shadow">
                    <Icon name="crown" size={14} strokeWidth={2.5} /> {p.badge}
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${best ? "bg-brand-light text-accent-light" : "bg-accent-soft text-accent-text"}`}>
                    <Icon name={p.icon} size={22} />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className={`text-xl font-bold leading-tight ${best ? "text-white" : "text-brand"}`}>{p.name}</h3>
                    <KindTag kind={p.kind} onDark={best} label={t(websiteKinds[p.kind].label)} />
                  </div>
                </div>
                <p className={`text-sm ${best ? "text-onbrand" : "text-ink-soft"}`}>{p.bestFor}</p>

                <ul className="flex flex-col gap-2.5 text-[15px]">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${best ? "bg-accent text-ink" : "bg-accent-soft text-accent-text"}`}>
                        <Icon name="check" size={12} strokeWidth={3.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className={`mt-auto border-t pt-4 ${best ? "border-white/15" : "border-line"}`}>
                  <OfferPrice p={p} onDark={best} />
                </div>
                <Link href={`/contact?package=${p.id}`} className={`btn ${best ? "btn-accent" : "btn-brand"}`}>
                  {t("Get started")} <Icon name="arrow" size={18} />
                </Link>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>

      <p className="mt-5 flex items-start gap-2 text-sm text-ink-soft">
        <Icon name="shield" size={18} className="mt-0.5 shrink-0 text-brand" />
        {t(packageNote)}
      </p>
      {offerActive() && (
        <p className="mt-2 flex items-start gap-2 text-sm font-medium text-brand">
          <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-accent-text" />
          {t("Offer prices are for projects confirmed before {date}. After that, the regular prices apply.", { date: offerEndText(lang) })}
        </p>
      )}

      <div className="mt-4 grid gap-3 rounded-2xl bg-accent-soft p-5 text-[15px] sm:grid-cols-2">
        {t.deep(monthlyPlans).map((m) => (
          <p key={m.title}>
            <b className="text-brand">{m.title}</b> · {m.text}
          </p>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        {t("Want an exact number?")}{" "}
        <Link href="/pricing" className="font-semibold text-accent-text underline underline-offset-2">
          {t("Try the price calculator")}
        </Link>
        . {t("Need something different?")}{" "}
        <Link href="/services#custom" className="font-semibold text-accent-text underline underline-offset-2">
          {t("Ask for a custom solution")}
        </Link>
        .
      </p>
    </>
  );
}
