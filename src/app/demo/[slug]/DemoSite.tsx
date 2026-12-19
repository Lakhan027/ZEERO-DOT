"use client";

/**
 * One reusable sample website, styled by the data in src/content/demos.ts.
 * Works in two ways:
 *   cart: visitor adds items, sees the total, sends an order on WhatsApp
 *   pick: visitor picks a plan / course / package, sends an enquiry on WhatsApp
 */
import { useEffect, useState, type CSSProperties } from "react";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { isValidIndianMobile, normalizeIndianPhone } from "@/lib/leadSchema";
import type { Demo } from "@/content/demos";

const WA = "919680841772"; // On a real site: the business's own WhatsApp number
const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/** Current hour in India, whatever the visitor's own time zone. */
function indiaHour() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value ?? 0);
  return g("hour") + g("minute") / 60;
}

export function DemoSite({ demo }: { demo: Demo }) {
  const { theme } = demo;
  const cart = demo.mode === "cart";
  const vars = { "--bg": theme.bg, "--acc": theme.accent, "--on": theme.onAccent, "--soft": theme.soft, "--ink": theme.ink } as CSSProperties;
  const head: CSSProperties = { fontFamily: theme.font === "serif" ? "var(--font-display), Georgia, serif" : "var(--font-body), system-ui, sans-serif" };

  const [hour, setHour] = useState<number | null>(null);
  const [qty, setQty] = useState<Record<number, number>>({});
  const [picked, setPicked] = useState(0);
  const [multIdx, setMultIdx] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ text: string; link: string } | null>(null);

  useEffect(() => {
    setHour(indiaHour());
    const t = setInterval(() => setHour(indiaHour()), 60_000);
    return () => clearInterval(t);
  }, []);

  const open = demo.hours && hour !== null ? hour >= demo.hours.from && hour < demo.hours.to : null;

  /* ---------- totals ---------- */
  const list = demo.items.list;
  const cartLines = list.map((it, i) => ({ it, n: qty[i] ?? 0 })).filter((l) => l.n > 0);
  const cartCount = cartLines.reduce((s, l) => s + l.n, 0);
  const cartTotal = cartLines.reduce((s, l) => s + l.n * (l.it.price ?? 0), 0);
  const mult = demo.multiplier ? demo.multiplier.options[multIdx] : 1;
  const chosen = list[picked];
  const pickTotal = chosen?.price != null ? chosen.price * mult : null;

  const change = () => {
    setSent(null);
    setError(null);
  };
  const setQ = (i: number, d: number) => {
    setQty((q) => ({ ...q, [i]: Math.max(0, (q[i] ?? 0) + d) }));
    change();
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!isValidIndianMobile(phone)) return setError("Please enter a valid 10-digit mobile number.");
    if (cart && cartCount === 0) return setError("Please add at least one item first.");

    const lines = [`${demo.form.subject} (demo site)`, `Name: ${name.trim()}`, `Phone: ${normalizeIndianPhone(phone)}`];
    for (const f of demo.form.fields) {
      // a dropdown the visitor did not touch still shows its first option, so use that
      const v = (extra[f.id] ?? (f.type === "select" ? f.options?.[0] : "") ?? "").trim();
      if (v) lines.push(`${f.label.replace(/\?$/, "")}: ${v}`);
    }
    if (cart) {
      lines.push("Order:", ...cartLines.map((l) => `- ${l.n} x ${l.it.name} = ${inr(l.n * (l.it.price ?? 0))}`), `Total: ${inr(cartTotal)}`);
    } else {
      lines.push(`${demo.items.eyebrow}: ${chosen.name}`);
      if (demo.multiplier) lines.push(`${demo.multiplier.label}: ${mult}`);
      if (pickTotal !== null) lines.push(`Estimated total: ${inr(pickTotal)}`);
    }
    const text = lines.join("\n");
    setError(null);
    setSent({ text, link: `https://wa.me/${WA}?text=${encodeURIComponent(text)}` });
  }

  const priceOf = (it: Demo["items"]["list"][number]) => it.priceText ?? (it.price != null ? inr(it.price) : "");
  const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-bold transition-all hover:-translate-y-0.5 hover:brightness-105";

  return (
    <div style={vars} className="bg-[var(--soft)] text-[var(--ink)]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg)] text-white">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <span className="text-[22px] font-bold leading-tight sm:text-[26px]" style={head}>{demo.name}</span>
          <nav aria-label="Sections" className="hidden gap-6 text-[15px] font-semibold md:flex">
            <a href="#items" className="opacity-90 hover:underline hover:opacity-100">{demo.items.eyebrow}</a>
            <a href="#why" className="opacity-90 hover:underline hover:opacity-100">Why us</a>
            <a href="#enquire" className="opacity-90 hover:underline hover:opacity-100">{demo.form.eyebrow}</a>
          </nav>
          <a href="#enquire" className={`${btn} min-h-10 bg-[var(--acc)] px-4 text-sm text-[var(--on)]`}>{cart ? "Order now" : "Enquire now"}</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--bg)] pb-16 pt-10 text-white sm:pt-14">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--acc)] opacity-15 blur-3xl" />
        <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <span className="inline-flex flex-wrap items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.14em] text-[var(--acc)]">
              {demo.hero.eyebrow}
              {open !== null && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] tracking-wide text-white">
                  <span className={`h-2 w-2 rounded-full ${open ? "animate-pulse bg-green-400" : "bg-gray-400"}`} />
                  {open ? "Open now" : "Closed now"} · {demo.hours?.label}
                </span>
              )}
            </span>
            <h1 className="mt-3 text-[2.2rem] font-bold leading-[1.08] sm:text-5xl lg:text-[3.4rem]" style={head}>{demo.hero.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/80">{demo.hero.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#enquire" className={`${btn} bg-[var(--acc)] text-[var(--on)]`}>{demo.hero.cta} <Icon name="arrow" size={18} /></a>
              <a href="#items" className={`${btn} border-2 border-white/40 text-white hover:bg-white/10`}>{cart ? "See the menu" : "See options"}</a>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              {demo.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-2xl font-bold text-white" style={head}>{f.big}</dt>
                  <dd className="text-sm text-white/70">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mx-auto max-w-sm rounded-3xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--acc)] text-[var(--on)]"><Icon name={demo.heroIcon} size={28} /></span>
                <div className="leading-tight">
                  <b className="block text-lg" style={head}>{demo.name}</b>
                  <span className="text-sm text-white/70">{demo.place}</span>
                </div>
              </div>
              <ul className="divide-y divide-white/10 text-[15px]">
                {list.slice(0, 3).map((it) => (
                  <li key={it.name} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="min-w-0 truncate">{it.name}</span>
                    <b className="shrink-0 text-[var(--acc)]">{priceOf(it)}</b>
                  </li>
                ))}
              </ul>
              <a href="#items" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white/90 hover:underline">See all <Icon name="arrow" size={14} /></a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Items */}
      <section id="items" className="scroll-mt-20 py-14 sm:py-16">
        <div className="wrap">
          <Reveal className="mb-8 max-w-2xl">
            <span className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[var(--bg)] opacity-70">{demo.items.eyebrow}</span>
            <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl" style={head}>{demo.items.title}</h2>
            <p className="mt-2 opacity-75">{demo.items.intro}</p>
          </Reveal>

          <Stagger className={`grid gap-4 ${cart ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {list.map((it, i) =>
              cart ? (
                <StaggerItem key={it.name} className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
                  <div>
                    <b className="block text-[17px]">{it.name}</b>
                    {it.note && <span className="text-sm opacity-70">{it.note}</span>}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <b className="text-lg tabular-nums">{priceOf(it)}</b>
                    <div className="flex items-center gap-1.5" role="group" aria-label={`Quantity of ${it.name}`}>
                      <button type="button" aria-label={`Remove one ${it.name}`} onClick={() => setQ(i, -1)} disabled={!qty[i]} className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-xl font-bold disabled:opacity-35">−</button>
                      <output className="w-7 text-center text-lg font-bold tabular-nums" aria-live="polite">{qty[i] ?? 0}</output>
                      <button type="button" aria-label={`Add one ${it.name}`} onClick={() => setQ(i, 1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--acc)] text-xl font-bold text-[var(--on)]">+</button>
                    </div>
                  </div>
                </StaggerItem>
              ) : (
                <StaggerItem key={it.name}>
                  <label
                    className={`flex h-full cursor-pointer items-start gap-3 rounded-2xl border-2 bg-white p-4 shadow-sm transition-colors focus-within:ring-2 focus-within:ring-[var(--acc)] ${
                      picked === i ? "border-[var(--bg)]" : "border-transparent hover:border-black/15"
                    }`}
                  >
                    <input type="radio" name="pick" className="mt-1.5 h-5 w-5 shrink-0 accent-[var(--bg)]" checked={picked === i} onChange={() => { setPicked(i); change(); }} />
                    <span className="flex-1">
                      <b className="block text-[17px]">{it.name}</b>
                      {it.note && <span className="text-sm opacity-70">{it.note}</span>}
                    </span>
                    <span className="shrink-0 text-right">
                      <b className="block text-lg tabular-nums">{priceOf(it)}</b>
                      {it.unit && <span className="text-xs opacity-65">{it.unit}</span>}
                    </span>
                  </label>
                </StaggerItem>
              ),
            )}
          </Stagger>
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="scroll-mt-20 bg-white py-14 sm:py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl" style={head}>Why choose us</h2>
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {demo.highlights.map((h) => (
              <StaggerItem as="li" key={h.title} className="rounded-2xl bg-[var(--soft)] p-5">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--acc)]"><Icon name={h.icon} size={22} /></span>
                <b className="block text-[17px]">{h.title}</b>
                <span className="text-sm opacity-75">{h.text}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Enquiry form */}
      <section id="enquire" className="scroll-mt-20 py-14 sm:py-16">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[var(--bg)] opacity-70">{demo.form.eyebrow}</span>
            <h2 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl" style={head}>{demo.form.title}</h2>
            <p className="mt-2 opacity-75">{demo.form.intro}</p>
            <p className="mt-4 text-sm opacity-65">{demo.place}</p>
          </Reveal>

          <form noValidate onSubmit={submit} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
            <div>
              <label htmlFor="d-name" className="mb-1.5 block text-sm font-bold">Your name</label>
              <input id="d-name" className="input" autoComplete="name" placeholder="e.g. Rahul Verma" value={name} onChange={(e) => { setName(e.target.value); change(); }} />
            </div>
            <div>
              <label htmlFor="d-phone" className="mb-1.5 block text-sm font-bold">Mobile number</label>
              <input id="d-phone" className="input" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={18} placeholder="98765 43210" value={phone} onChange={(e) => { setPhone(e.target.value.replace(/[^\d\s+-]/g, "")); change(); }} />
            </div>

            {demo.form.fields.map((f) => (
              <div key={f.id} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
                <label htmlFor={`d-${f.id}`} className="mb-1.5 block text-sm font-bold">{f.label}</label>
                {f.type === "select" ? (
                  <select id={`d-${f.id}`} className="input" value={extra[f.id] ?? f.options?.[0] ?? ""} onChange={(e) => { setExtra((x) => ({ ...x, [f.id]: e.target.value })); change(); }}>
                    {f.options?.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea id={`d-${f.id}`} className="input" rows={3} placeholder={f.placeholder} value={extra[f.id] ?? ""} onChange={(e) => { setExtra((x) => ({ ...x, [f.id]: e.target.value })); change(); }} />
                ) : (
                  <input id={`d-${f.id}`} className="input" type={f.type} placeholder={f.placeholder} value={extra[f.id] ?? ""} onChange={(e) => { setExtra((x) => ({ ...x, [f.id]: e.target.value })); change(); }} />
                )}
              </div>
            ))}

            {demo.multiplier && (
              <div>
                <label htmlFor="d-mult" className="mb-1.5 block text-sm font-bold">{demo.multiplier.label}</label>
                <select id="d-mult" className="input" value={multIdx} onChange={(e) => { setMultIdx(Number(e.target.value)); change(); }}>
                  {demo.multiplier.options.map((o, i) => <option key={o} value={i}>{o}{i === demo.multiplier!.options.length - 1 ? "+" : ""} {demo.multiplier!.unit}{o > 1 ? "s" : ""}</option>)}
                </select>
              </div>
            )}

            {/* Live summary */}
            <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--soft)] px-4 py-3 sm:col-span-2" aria-live="polite">
              {cart ? (
                <>
                  <span className="text-sm">{cartCount > 0 ? `${cartCount} item${cartCount > 1 ? "s" : ""} in your order` : "No items added yet"}</span>
                  <b className="text-xl tabular-nums">{cartCount > 0 ? inr(cartTotal) : "-"}</b>
                </>
              ) : (
                <>
                  <span className="min-w-0 text-sm"><b className="block truncate">{chosen?.name}</b>{pickTotal !== null && demo.multiplier ? `${inr(chosen.price!)} × ${mult}` : chosen?.unit}</span>
                  <b className="shrink-0 text-xl tabular-nums">{pickTotal !== null ? inr(pickTotal) : chosen?.priceText}</b>
                </>
              )}
            </div>

            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800 sm:col-span-2">{error}</p>}

            <button type="submit" className={`${btn} bg-[var(--bg)] text-white sm:col-span-2`}>{demo.form.button}</button>

            {sent && (
              <div role="status" className="flex flex-col gap-3 rounded-xl bg-[var(--soft)] p-4 text-sm sm:col-span-2">
                <pre className="whitespace-pre-wrap font-[inherit] text-[14px] leading-relaxed">{sent.text}</pre>
                <a className={`${btn} w-fit bg-[#25D366] text-[#063B1C]`} href={sent.link} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Open WhatsApp</a>
                <span className="opacity-70">On a real site this goes to the business&apos;s own WhatsApp number.</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75">
        <div className="wrap">© {demo.name} · {demo.place} · Sample website</div>
      </footer>
    </div>
  );
}
