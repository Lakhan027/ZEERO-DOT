"use client";

/**
 * Interactive price calculator.
 * All the rates come from src/content/pricing.ts.
 * "Send me this quote" opens the contact form with everything pre-filled.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useT } from "@/i18n/client";
import { useRouter } from "next/navigation";
import { animate, useReducedMotion } from "framer-motion";
import { businessTypes } from "@/content/businessTypes";
import { budgetForAmount, calculator as C } from "@/content/pricing";
import { formatINR, websiteKinds, type WebsiteKind } from "@/content/packages";
import { Icon } from "./Icon";
import { trackEvent } from "./Analytics";

type AppChoice = "none" | "android" | "both";

const round500 = (n: number) => Math.round(n / 500) * 500;

/** Number that counts smoothly to its new value. */
function AnimatedINR({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = formatINR(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.45,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = formatINR(Math.round(v / 100) * 100)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, reduce]);
  return <span ref={ref}>{formatINR(value)}</span>;
}

/** Checkbox styled as a card. Defined at top level so focus is kept while toggling. */
function Check({ checked, onChange, label, hint, id }: { checked: boolean; onChange: () => void; label: string; hint?: string; id: string }) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors focus-within:ring-2 focus-within:ring-accent ${
        checked ? "border-accent bg-accent-soft/60" : "border-line bg-white hover:border-brand/40"
      }`}
    >
      <input id={id} type="checkbox" checked={checked} onChange={onChange} className="mt-1 h-5 w-5 shrink-0 accent-[#B93815]" />
      <span>
        <span className="block font-semibold text-brand">{label}</span>
        {hint && <span className="block text-sm text-ink-soft">{hint}</span>}
      </span>
    </label>
  );
}

export function PriceCalculator() {
  const t = useT();
  const router = useRouter();
  const [businessType, setBusinessType] = useState("hotel");
  const [website, setWebsite] = useState(true);
  const [pages, setPages] = useState(5);
  const [addons, setAddons] = useState<string[]>(["maps"]);
  const [app, setApp] = useState<AppChoice>("none");
  const [ads, setAds] = useState(false);
  const [support, setSupport] = useState(false);

  const toggleAddon = (id: string) => setAddons((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const result = useMemo(() => {
    const factor = businessTypes.find((b) => b.id === businessType)?.priceFactor ?? 1;
    const lines: { label: string; tLabel: string; low: number; high: number }[] = [];

    if (website) {
      const label = `Website (${pages} page${pages > 1 ? "s" : ""})`;
      const tl = pages > 1 ? t("Website ({n} pages)", { n: pages }) : t("Website ({n} page)", { n: pages });
      if (pages <= C.starter.maxPages) {
        // Starter website price for very small sites
        lines.push({ label: `${label} · Starter`, tLabel: `${tl} · ${t("Starter")}`, low: C.starter.low, high: C.starter.high });
      } else {
        const extra = Math.max(0, pages - C.website.includedPages);
        lines.push({
          label,
          tLabel: tl,
          low: C.website.low + extra * C.website.perExtraPage.low,
          high: C.website.high + extra * C.website.perExtraPage.high,
        });
      }
    }
    for (const a of C.addons) if (addons.includes(a.id)) lines.push({ label: a.label, tLabel: t(a.label), low: a.low, high: a.high });
    if (app !== "none") {
      lines.push({ label: "Android app", tLabel: t("Android app"), low: C.app.low, high: C.app.high });
      if (app === "both") lines.push({ label: "iPhone app", tLabel: t("iPhone app"), low: C.app.iosExtra.low, high: C.app.iosExtra.high });
    }

    const low = round500(lines.reduce((s, l) => s + l.low, 0) * factor);
    const high = round500(lines.reduce((s, l) => s + l.high, 0) * factor);
    const mLow = (ads ? C.ads.low : 0) + (support ? C.support.low : 0);
    const mHigh = (ads ? C.ads.high : 0) + (support ? C.support.high : 0);
    // A website becomes "dynamic" when it takes bookings/orders/payments or has a chat assistant.
    const kind: WebsiteKind | null = !website ? null : addons.some((a) => C.dynamicAddons.includes(a)) ? "dynamic" : "static";
    return { lines, low, high, mLow, mHigh, factor, kind };
  }, [businessType, website, pages, addons, app, ads, support, t]);

  const nothingChosen = result.lines.length === 0 && result.mLow === 0;

  function sendQuote() {
    const serviceIds = new Set<string>();
    if (website) serviceIds.add("website");
    for (const a of C.addons) if (addons.includes(a.id)) serviceIds.add(a.serviceId);
    if (app !== "none") serviceIds.add("app");
    if (ads) serviceIds.add("ads");
    if (support) serviceIds.add("support");

    const bt = businessTypes.find((b) => b.id === businessType)?.label ?? "";
    const summary = [
      `Price calculator quote for my ${bt}:`,
      ...result.lines.map((l) => `- ${l.label}`),
      ads ? "- Social media ads (monthly)" : "",
      support ? "- Support plan (monthly)" : "",
      result.kind ? `Type: ${websiteKinds[result.kind].label}` : "",
      result.high > 0 ? `Estimated one-time: ${formatINR(result.low)} – ${formatINR(result.high)}` : "",
      result.mHigh > 0 ? `Estimated monthly: ${formatINR(result.mLow)} – ${formatINR(result.mHigh)} + ad budget` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const params = new URLSearchParams({
      from: "calculator",
      businessType,
      services: [...serviceIds].join(","),
      message: summary,
    });
    if (result.high > 0) params.set("budget", budgetForAmount(result.high));
    trackEvent("calculator_quote", { business_type: businessType, high: result.high });
    router.push(`/contact?${params.toString()}`);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
      {/* ---------- Choices ---------- */}
      <div className="card flex flex-col gap-7 p-5 sm:p-7">
        <div>
          <label htmlFor="calc-bt" className="label text-base">{t("1. Your type of business")}</label>
          <select id="calc-bt" className="input" value={businessType} onChange={(e) => setBusinessType(e.target.value)}>
            {businessTypes.map((b) => (
              <option key={b.id} value={b.id}>{t(b.label)}</option>
            ))}
          </select>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="label mb-2 text-base">{t("2. Website")}</legend>
          <Check id="calc-web" checked={website} onChange={() => setWebsite((w) => !w)} label={t("Business website")} hint={t("Works on every phone, with call & WhatsApp buttons")} />
          {website && (
            <div className="rounded-xl bg-ground p-4">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="calc-pages" className="font-semibold text-brand">{t("Number of pages")}</label>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label={t("Fewer pages")} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-xl font-bold hover:border-brand" onClick={() => setPages((p) => Math.max(1, p - 1))}>−</button>
                  <output htmlFor="calc-pages" className="w-8 text-center text-xl font-bold tabular-nums" aria-live="polite">{pages}</output>
                  <button type="button" aria-label={t("More pages")} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-xl font-bold hover:border-brand" onClick={() => setPages((p) => Math.min(C.website.maxPages, p + 1))}>+</button>
                </div>
              </div>
              <input
                id="calc-pages"
                type="range"
                min={1}
                max={C.website.maxPages}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="mt-3 w-full accent-[#FF7A59]"
              />
              <p className="mt-1 text-sm text-ink-soft">
                {t("{a} pages or less: Starter price. Up to {b} pages: Basic price (e.g. Home, About, Services, Gallery, Contact).", { a: C.starter.maxPages, b: C.website.includedPages })}
              </p>
            </div>
          )}
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="label mb-2 text-base">{t("3. Extra features")}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {C.addons.map((a) => (
              <Check key={a.id} id={`calc-${a.id}`} checked={addons.includes(a.id)} onChange={() => toggleAddon(a.id)} label={t(a.label)} hint={t(a.hint)} />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label mb-2 text-base">{t("4. Mobile app")}</legend>
          <div className="grid gap-2 sm:grid-cols-3" role="radiogroup">
            {([
              ["none", "No app"],
              ["android", "Android app"],
              ["both", "Android + iPhone"],
            ] as [AppChoice, string][]).map(([v, l]) => (
              <label
                key={v}
                className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-3 text-center font-semibold transition-colors focus-within:ring-2 focus-within:ring-accent ${
                  app === v ? "border-brand bg-brand text-white" : "border-line bg-white text-brand hover:border-brand/40"
                }`}
              >
                <input type="radio" name="calc-app" value={v} checked={app === v} onChange={() => setApp(v)} className="sr-only" />
                {t(l)}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="label mb-2 text-base">{t("5. Monthly services")}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <Check id="calc-ads" checked={ads} onChange={() => setAds((v) => !v)} label={t("Social media ads, managed monthly")} hint={t("Facebook & Instagram ads (ad budget extra)")} />
            <Check id="calc-support" checked={support} onChange={() => setSupport((v) => !v)} label={t("Support plan")} hint={t("Hosting, updates and help")} />
          </div>
        </fieldset>
      </div>

      {/* ---------- Result ---------- */}
      <aside className="lg:sticky lg:top-24" aria-labelledby="calc-result">
        <div className="overflow-hidden rounded-2xl bg-brand text-white shadow-lift">
          <div className="p-6">
            <h2 id="calc-result" className="text-sm font-bold uppercase tracking-[0.15em] text-accent-light">{t("Your estimate")}</h2>
            <div aria-live="polite" aria-atomic="true">
              {nothingChosen ? (
                <p className="mt-3 text-onbrand">{t("Choose at least one service to see the price.")}</p>
              ) : (
                <>
                  {result.kind && (
                    <p className="mt-3 text-sm text-onbrand">
                      <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-white/20">
                        <Icon name={result.kind === "dynamic" ? "bolt" : "monitor"} size={12} strokeWidth={2.5} />
                        {t(websiteKinds[result.kind].label)}
                      </span>
                      {t(websiteKinds[result.kind].nickname)}
                    </p>
                  )}
                  {result.high > 0 && (
                    <div className="mt-3">
                      <div className="text-sm text-onbrand">{t("One-time cost")}</div>
                      <div className="text-3xl font-extrabold tabular-nums sm:text-4xl">
                        <AnimatedINR value={result.low} /> <span className="text-accent-light">–</span> <AnimatedINR value={result.high} />
                      </div>
                    </div>
                  )}
                  {result.mHigh > 0 && (
                    <div className="mt-4">
                      <div className="text-sm text-onbrand">{t("Every month")}</div>
                      <div className="text-2xl font-bold tabular-nums">
                        <AnimatedINR value={result.mLow} /> – <AnimatedINR value={result.mHigh} />
                        {ads && <span className="text-sm font-medium text-onbrand"> {t("+ ad budget")}</span>}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {result.lines.length > 0 && (
            <ul className="border-t border-white/10 bg-brand-light/50 px-6 py-4 text-sm">
              {result.lines.map((l) => (
                <li key={l.label} className="flex items-start gap-2 py-1 text-onbrand">
                  <Icon name="check" size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent-light" /> {l.tLabel}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-3 p-6">
            <button type="button" className="btn btn-accent w-full" onClick={sendQuote} disabled={nothingChosen}>
              {t("Send me this quote")} <Icon name="arrow" size={18} />
            </button>
            <p className="text-xs leading-relaxed text-onbrand">
              {t("This is an estimate. The final price depends on your exact needs, and we always tell you before we start. Free demo first. 50% advance, rest when you are happy.")}
            </p>
            <p className="border-t border-white/15 pt-3 text-sm text-onbrand">
              {t("Need something that is not in this list?")}{" "}
              <Link href="/services#custom" className="font-semibold text-accent-light underline underline-offset-2">
                {t("Ask for a custom solution")}
              </Link>
              .
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
