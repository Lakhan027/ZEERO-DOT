/**
 * "Static or dynamic?" explained in simple words: two cards side by side,
 * then the tick-box helper. Text lives in src/content/packages.ts.
 */
import { getT } from "@/i18n/server";
import { formatINR, packages, priceNow, websiteKinds, type WebsiteKind } from "@/content/packages";
import { Icon, type IconName } from "./Icon";
import type { TFn } from "@/i18n/core";
import { Reveal } from "./motion";
import { KindHelper } from "./KindHelper";

const icons: Record<WebsiteKind, IconName> = { static: "monitor", dynamic: "bolt" };

function KindCard({ kind, t }: { kind: WebsiteKind; t: TFn }) {
  const k = t.deep(websiteKinds[kind]);
  const mine = packages.filter((p) => p.kind === kind);
  const from = Math.min(...mine.map((p) => priceNow(p)));
  const dynamic = kind === "dynamic";

  return (
    <article className={`flex h-full flex-col gap-4 rounded-3xl border p-6 sm:p-7 ${dynamic ? "border-accent/50 bg-white shadow-lift" : "border-line bg-white shadow-card"}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${dynamic ? "bg-cta text-ink" : "bg-mint text-brand"}`}>
          <Icon name={icons[kind]} size={24} />
        </span>
        <div>
          <h3 className="text-xl font-bold text-brand">{k.label}</h3>
          <p className="text-sm font-semibold text-accent-text">{k.nickname}</p>
        </div>
      </div>
      <p className="text-ink-soft">{k.summary}</p>
      <ul className="flex flex-col gap-2.5 text-[15px]">
        {k.points.map((p) => (
          <li key={p} className="flex items-start gap-2.5">
            <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${dynamic ? "bg-accent-soft text-accent-text" : "bg-mint text-brand"}`}>
              <Icon name="check" size={12} strokeWidth={3.5} />
            </span>
            {p}
          </li>
        ))}
      </ul>
      <p className="rounded-xl bg-ground p-3 text-sm text-ink-soft">
        <b className="text-brand">{t("Example:")}</b> {k.example}
      </p>
      <dl className="mt-auto grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold uppercase tracking-wider text-ink-soft">{t("Good for")}</dt>
          <dd className="font-medium text-ink">{k.goodFor}</dd>
        </div>
        <div>
          <dt className="font-semibold uppercase tracking-wider text-ink-soft">{t("Our packages")}</dt>
          <dd className="font-medium text-ink">
            {mine.map((p) => t(p.name)).join(", ")}
            <span className="block text-base font-extrabold text-brand">{t("from {price}", { price: formatINR(from) })}</span>
          </dd>
        </div>
      </dl>
    </article>
  );
}

export async function WebsiteKinds() {
  const t = await getT();
  return (
    <div className="flex flex-col gap-6">
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <KindCard kind="static" t={t} />
        </Reveal>
        <Reveal delay={0.1} className="h-full">
          <KindCard kind="dynamic" t={t} />
        </Reveal>
      </div>
      <Reveal>
        <KindHelper />
      </Reveal>
      <p className="text-sm text-ink-soft">
        {t("You can start with a static website and move to a dynamic one later, when your business needs it.")}
      </p>
    </div>
  );
}
