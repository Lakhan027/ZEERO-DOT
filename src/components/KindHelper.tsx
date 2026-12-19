"use client";

/**
 * "Which one do I need?" helper. The visitor ticks what they want and
 * sees straight away whether a static or dynamic website fits, with the
 * matching package. Questions live in src/content/packages.ts.
 */
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { defaultSuggestion, formatINR, kindQuestions, packages, priceNow, websiteKinds } from "@/content/packages";
import { Icon } from "./Icon";
import { useT } from "@/i18n/client";
import { trackEvent } from "./Analytics";

export function KindHelper() {
  const t = useT();
  const [ticked, setTicked] = useState<string[]>([]);
  const toggle = (id: string) => setTicked((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  // The last ticked question in the list decides the package.
  const winner = [...kindQuestions].reverse().find((q) => ticked.includes(q.id));
  const pkg = packages.find((p) => p.id === (winner?.suggest ?? defaultSuggestion))!;
  const kind = t.deep(websiteKinds[pkg.kind]);
  const dynamic = pkg.kind === "dynamic";

  return (
    <div className="card grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <fieldset>
        <legend className="text-xl font-bold text-brand">{t("Not sure? Tick what you want")}</legend>
        <p className="mb-4 mt-1 text-sm text-ink-soft">{t("Nothing ticked means a simple static website is enough.")}</p>
        <div className="flex flex-col gap-2.5">
          {kindQuestions.map((q) => {
            const on = ticked.includes(q.id);
            return (
              <label
                key={q.id}
                htmlFor={`kind-${q.id}`}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-[15px] font-medium transition-colors focus-within:ring-2 focus-within:ring-accent ${
                  on ? "border-accent bg-accent-soft/70 text-ink" : "border-line bg-white text-ink hover:border-brand/40"
                }`}
              >
                <input id={`kind-${q.id}`} type="checkbox" checked={on} onChange={() => toggle(q.id)} className="h-5 w-5 shrink-0 accent-[#B93815]" />
                {t(q.text)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`flex flex-col gap-3 rounded-2xl p-5 sm:p-6 ${dynamic ? "surface-hero shadow-lift" : "bg-mint text-ink"}`}
          >
            <span className={`text-[12px] font-bold uppercase tracking-wider ${dynamic ? "text-accent-light" : "text-brand"}`}>{t("You need a")}</span>
            <p className="text-2xl font-extrabold leading-tight">{kind.label}</p>
            <p className={`text-[15px] ${dynamic ? "text-onbrand" : "text-ink-soft"}`}>{kind.summary}</p>
            <div className={`mt-1 flex flex-wrap items-end justify-between gap-3 border-t pt-4 ${dynamic ? "border-white/15" : "border-brand/15"}`}>
              <div>
                <div className={`text-[12px] font-semibold uppercase tracking-wider ${dynamic ? "text-onbrand" : "text-ink-soft"}`}>{t("Best match")}</div>
                <div className="text-lg font-bold">
                  {t(pkg.name)} <span className="font-semibold">· {t("from {price}", { price: formatINR(priceNow(pkg)) })}</span>
                </div>
              </div>
              <Link
                href={`/contact?package=${pkg.id}`}
                onClick={() => trackEvent("kind_helper", { kind: pkg.kind, package: pkg.id })}
                className={`btn btn-sm ${dynamic ? "btn-accent" : "btn-brand"}`}
              >
                {t("Get a free demo")} <Icon name="arrow" size={16} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
