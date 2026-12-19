/** "Without a website" vs "With ZERO DOT Tech" cards. Text lives in src/content/process.ts. */
import { getT } from "@/i18n/server";
import Link from "next/link";
import { comparison } from "@/content/process";
import { Icon } from "../Icon";
import { Reveal } from "../motion";

export async function Comparison() {
  const t = await getT();
  const c = t.deep(comparison);
  return (
    <div className="grid items-stretch gap-5 md:grid-cols-2">
      <Reveal className="h-full">
        <div className="flex h-full flex-col gap-4 rounded-3xl border border-line bg-ground p-6 sm:p-8">
          <h3 className="flex items-center gap-3 text-xl font-bold text-ink-soft">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EAE9] text-ink-soft">
              <Icon name="close" size={20} strokeWidth={2.5} />
            </span>
            {c.without.title}
          </h3>
          <ul className="flex flex-col gap-3.5">
            {c.without.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-ink-soft">
                <Icon name="close" size={18} strokeWidth={2.5} className="mt-1 shrink-0 text-red-700/70" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="h-full">
        <div className="surface-hero flex h-full flex-col gap-4 rounded-3xl p-6 shadow-lift sm:p-8">
          <h3 className="flex items-center gap-3 text-xl font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cta text-ink">
              <Icon name="check" size={20} strokeWidth={3} />
            </span>
            {c.with.title}
          </h3>
          <ul className="flex flex-col gap-3.5">
            {c.with.points.map((p) => (
              <li key={p} className="flex items-start gap-3 font-medium">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-accent-light">
                  <Icon name="check" size={14} strokeWidth={3.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-accent mt-auto w-fit">
            {t("Get my free demo")} <Icon name="arrow" size={18} />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
