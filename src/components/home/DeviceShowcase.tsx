/**
 * "Your business on every screen": a laptop + phone showing a sample
 * hotel website (drawn in HTML, no images, so it stays sharp and fast),
 * next to the list of benefits every website includes.
 */
import { getT } from "@/i18n/server";
import Link from "next/link";
import { benefits } from "@/content/site";
import { Icon } from "../Icon";
import { Reveal, Stagger, StaggerItem } from "../motion";

const TEAL = "#0F3D3E";
const SAFFRON = "#E39B2D";

/** Tiny version of the Sunrise Haveli demo site. */
function MiniSite({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full flex-col bg-[#F6F5F1] text-[#16302F]">
      <div className="flex items-center justify-between px-[6%] py-[3%]" style={{ background: TEAL }}>
        <span className="font-serif text-[9px] font-bold text-white sm:text-[11px]">Sunrise Haveli</span>
        {compact ? (
          <span className="flex flex-col gap-[2px]">
            {[0, 1, 2].map((i) => <span key={i} className="block h-[1.5px] w-2.5 bg-white/80" />)}
          </span>
        ) : (
          <span className="flex gap-2 text-[6px] text-white/80 sm:text-[7px]">
            <span>Rooms</span><span>Restaurant</span><span>Book</span>
            <span className="rounded-full px-1.5 font-bold text-[#2B1A02]" style={{ background: SAFFRON }}>Book a room</span>
          </span>
        )}
      </div>
      <div className={`grid flex-1 ${compact ? "" : "grid-cols-[1.3fr_1fr]"} items-center gap-[4%] px-[6%] py-[4%]`} style={{ background: TEAL }}>
        <div>
          <div className="text-[5px] font-bold uppercase tracking-wider sm:text-[6px]" style={{ color: SAFFRON }}>Heritage stay · Jaipur</div>
          <div className={`font-serif font-bold leading-tight text-white ${compact ? "text-[11px]" : "text-[11px] sm:text-[15px]"}`}>Wake up to Jaipur from a 100-year-old haveli</div>
          <span className="mt-1.5 inline-block rounded-full px-2 py-[2px] text-[6px] font-bold text-[#2B1A02] sm:text-[7px]" style={{ background: SAFFRON }}>Check prices &amp; book</span>
        </div>
        {!compact && (
          <svg viewBox="0 0 100 90" className="h-full max-h-24 w-full" aria-hidden="true">
            <path d="M15 90V45a35 35 0 0 1 70 0v45Z" fill={SAFFRON} />
            <path d="M25 90V47a25 25 0 0 1 50 0v43Z" fill="#F6C977" />
            <circle cx="50" cy="60" r="12" fill="#FFF1D6" />
          </svg>
        )}
      </div>
      <div className={`grid gap-[3%] px-[6%] py-[4%] ${compact ? "grid-cols-1" : "grid-cols-3"}`}>
        {(compact ? [["Deluxe Jharokha", "₹2,900"]] : [["Standard", "₹1,800"], ["Deluxe", "₹2,900"], ["Family Suite", "₹4,500"]]).map(([n, p]) => (
          <div key={n} className="overflow-hidden rounded-[3px] border border-[#E2E0D8] bg-white">
            <div className="h-3 sm:h-4" style={{ background: "#2F6F6E" }} />
            <div className="flex items-center justify-between px-1 py-[3px] text-[5.5px] sm:text-[6.5px]">
              <b className="font-serif">{n}</b>
              <span className="font-bold">{p}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function DeviceShowcase() {
  const t = await getT();
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <Reveal>
        <div
          role="img"
          aria-label={t("A sample hotel website shown on a laptop and on a mobile phone")}
          className="relative mx-auto max-w-[560px] pb-6 pr-6 sm:pr-10"
        >
          {/* Laptop */}
          <div aria-hidden className="rounded-t-xl border-[6px] border-b-0 border-[#1B1F27] bg-[#1B1F27] shadow-lift sm:border-[8px]">
            <div className="aspect-[16/10] overflow-hidden rounded-[3px]">
              <MiniSite />
            </div>
          </div>
          <div aria-hidden className="relative mx-[-6%] h-3 rounded-b-xl bg-gradient-to-b from-[#C9CED6] to-[#9AA1AC] sm:h-4">
            <span className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b-md bg-[#7E8590]" />
          </div>

          {/* Phone */}
          <div aria-hidden className="absolute bottom-0 right-0 w-[26%] min-w-[92px] rounded-[18px] border-[4px] border-[#1B1F27] bg-[#1B1F27] shadow-lift sm:rounded-[22px] sm:border-[5px]">
            <div className="aspect-[9/18] overflow-hidden rounded-[14px] sm:rounded-[17px]">
              <MiniSite compact />
            </div>
          </div>

          {/* Notification bubble */}
          <div aria-hidden className="absolute bottom-10 left-1 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-lift sm:-left-6">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-whatsapp text-whatsapp-ink">
              <Icon name="check" size={16} strokeWidth={3} />
            </span>
            <span className="leading-tight">
              <b className="block text-[12px] text-ink">{t("New booking request")}</b>
              <span className="text-[11px] text-ink-soft">{t("Deluxe room · 2 nights")}</span>
            </span>
          </div>
        </div>
      </Reveal>

      <div>
        <Reveal className="mb-6">
          <span className="eyebrow">{t("Every website includes")}</span>
          <h2 className="mt-1 text-3xl font-bold leading-tight text-brand sm:text-4xl">{t("Your business, on every screen")}</h2>
          <p className="mt-2 text-ink-soft">{t("Customers find you on Google, see your prices and photos, and contact you in one tap.")}</p>
        </Reveal>
        <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
          {t.deep(benefits).map((b) => (
            <StaggerItem as="li" key={b.label} className="flex items-start gap-3 rounded-xl bg-white p-3.5 shadow-card">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint text-brand">
                <Icon name={b.icon} size={20} />
              </span>
              <span>
                <b className="block text-[15px] text-brand">{b.label}</b>
                <span className="text-sm text-ink-soft">{b.text}</span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
        <Link href="/demo/hotel" className="btn btn-brand mt-6">
          {t("See a live sample site")} <Icon name="arrow" size={18} />
        </Link>
      </div>
    </div>
  );
}
