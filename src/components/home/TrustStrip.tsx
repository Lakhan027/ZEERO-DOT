/** White strip of trust points under the hero. Edit the items in src/content/site.ts (trustStrip). */
import { getT } from "@/i18n/server";
import { trustStrip } from "@/content/site";
import { Icon } from "../Icon";

export async function TrustStrip() {
  const t = await getT();
  return (
    <section aria-label={t("Why business owners trust ZERO DOT Tech")} className="border-b border-line bg-white">
      <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-5 py-6 lg:grid-cols-4">
        {trustStrip.map((it) => (
          <li key={it.label} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-brand">
              <Icon name={it.icon} size={20} />
            </span>
            <span className="leading-tight">
              {it.value && <b className="block text-xl font-extrabold text-brand">{it.value}</b>}
              <span className={it.value ? "text-sm text-ink-soft" : "text-[15px] font-semibold text-brand"}>{t(it.label)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
