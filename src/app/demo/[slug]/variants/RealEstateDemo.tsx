"use client";

/** Property dealer: buy / rent search with filters, shortlist, an EMI calculator and a site visit request. */
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, OpenBadge, display, inr, themeVars } from "./shared";

type Prop = { id: string; title: string; area: string; deal: "Buy" | "Rent"; bhk: number; sqft: number; price: number; kind: string; tag?: string; from: string; to: string };
/** Buy: price in rupees. Rent: rupees per month. */
const PROPS: Prop[] = [
  { id: "r1", title: "3 BHK Apartment, Gated Society", area: "Vaishali Nagar", deal: "Buy", bhk: 3, sqft: 1650, price: 8500000, kind: "Apartment", tag: "Ready to move", from: "#7DD3FC", to: "#1E3A8A" },
  { id: "r2", title: "4 BHK Independent Villa", area: "Mansarovar", deal: "Buy", bhk: 4, sqft: 3200, price: 21500000, kind: "Villa", tag: "Premium", from: "#FCD34D", to: "#92400E" },
  { id: "r3", title: "2 BHK Builder Floor", area: "Malviya Nagar", deal: "Buy", bhk: 2, sqft: 1100, price: 5200000, kind: "Builder floor", from: "#A7F3D0", to: "#065F46" },
  { id: "r4", title: "2 BHK Apartment near Metro", area: "C-Scheme", deal: "Buy", bhk: 2, sqft: 1250, price: 9800000, kind: "Apartment", tag: "New launch", from: "#FBCFE8", to: "#9D174D" },
  { id: "r5", title: "3 BHK Duplex with Terrace", area: "Jagatpura", deal: "Buy", bhk: 3, sqft: 2100, price: 11200000, kind: "Duplex", from: "#DDD6FE", to: "#5B21B6" },
  { id: "r6", title: "1 BHK Furnished Flat", area: "Tonk Road", deal: "Rent", bhk: 1, sqft: 600, price: 14000, kind: "Furnished", tag: "Furnished", from: "#FED7AA", to: "#9A3412" },
  { id: "r7", title: "2 BHK Semi-furnished Flat", area: "Vaishali Nagar", deal: "Rent", bhk: 2, sqft: 1050, price: 22000, kind: "Semi-furnished", from: "#BAE6FD", to: "#075985" },
  { id: "r8", title: "3 BHK Independent Floor", area: "Malviya Nagar", deal: "Rent", bhk: 3, sqft: 1500, price: 35000, kind: "Unfurnished", from: "#D9F99D", to: "#3F6212" },
];

/** "₹85 Lakh" or "₹2.15 Crore" for buying; "₹22,000 / month" for renting. */
function money(p: Prop) {
  if (p.deal === "Rent") return `${inr(p.price)} / month`;
  return p.price >= 10000000 ? `₹${(p.price / 10000000).toFixed(2).replace(/\.?0+$/, "")} Crore` : `₹${(p.price / 100000).toFixed(0)} Lakh`;
}

function emi(loan: number, ratePct: number, years: number) {
  const r = ratePct / 12 / 100;
  const n = years * 12;
  if (loan <= 0) return 0;
  return r === 0 ? loan / n : (loan * r * (1 + r) ** n) / ((1 + r) ** n - 1);
}

export function RealEstateDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [deal, setDeal] = useState<"Buy" | "Rent">("Buy");
  const [bhk, setBhk] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [price, setPrice] = useState(8500000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const list = useMemo(() => PROPS.filter((p) => p.deal === deal && (bhk === 0 || p.bhk === bhk)), [deal, bhk]);
  const savedProps = PROPS.filter((p) => saved.includes(p.id));
  const toggle = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const loan = price * (1 - down / 100);
  const m = emi(loan, rate, years);
  const interest = m * years * 12 - loan;

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] text-[var(--ink)]">
      <header className="bg-[var(--bg)] text-white">
        <div className="wrap flex items-center justify-between py-4">
          <span className="flex items-center gap-2 text-2xl font-bold" style={head}><Icon name="building" className="text-[var(--acc)]" /> {demo.name}</span>
          <a href="#visit" className="inline-flex min-h-10 items-center rounded-md bg-[var(--acc)] px-4 text-sm font-bold text-[var(--on)]">Book a site visit{saved.length ? ` (${saved.length})` : ""}</a>
        </div>
      </header>

      {/* Hero with search panel */}
      <section className="bg-[var(--bg)] pb-16 pt-8 text-white">
        <div className="wrap">
          <OpenBadge hours={demo.hours} />
          <h1 className="mt-3 max-w-2xl text-[2.2rem] font-bold leading-[1.1] sm:text-5xl" style={head}>Find a home you will love in Jaipur</h1>
          <p className="mt-3 max-w-xl text-white/80">Verified listings, honest prices and free site visits across C-Scheme, Vaishali Nagar, Mansarovar and Malviya Nagar.</p>
        </div>
      </section>
      <div className="wrap relative z-10 -mt-9">
          <div className="flex flex-wrap items-end gap-4 rounded-2xl bg-white p-4 text-[var(--ink)] shadow-2xl sm:p-5">
            <div><span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider opacity-60">I want to</span><Chips label="Buy or rent" options={(["Buy", "Rent"] as const).map((d) => ({ value: d, label: d }))} value={deal} onChange={setDeal} shape="rounded-md" /></div>
            <div><span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider opacity-60">Bedrooms</span><Chips label="Bedrooms" options={[{ value: 0, label: "Any" }, { value: 1, label: "1 BHK" }, { value: 2, label: "2 BHK" }, { value: 3, label: "3 BHK" }, { value: 4, label: "4 BHK" }]} value={bhk} onChange={setBhk} shape="rounded-md" /></div>
            <b className="ml-auto text-sm opacity-70">{list.length} propert{list.length === 1 ? "y" : "ies"} found</b>
          </div>
      </div>

      {/* Listings */}
      <section className="wrap pb-12 pt-8">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative flex h-44 items-center justify-center" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}>
                <Icon name="building" size={64} className="text-white/70" />
                {p.tag && <span className="absolute left-3 top-3 rounded-md bg-[var(--acc)] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[var(--on)]">{p.tag}</span>}
                <button type="button" aria-pressed={saved.includes(p.id)} aria-label={`${saved.includes(p.id) ? "Remove" : "Shortlist"} ${p.title}`} onClick={() => toggle(p.id)} className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ${saved.includes(p.id) ? "text-red-600" : "text-gray-500"}`}><Icon name="heart" size={18} className={saved.includes(p.id) ? "fill-current" : ""} /></button>
              </div>
              <div className="p-4">
                <b className="block text-2xl" style={head}>{money(p)}</b>
                <span className="block text-[15px] font-semibold">{p.title}</span>
                <span className="mt-1 flex items-center gap-1 text-sm opacity-70"><Icon name="pin" size={14} /> {p.area}, Jaipur</span>
                <div className="mt-3 flex gap-2 text-xs font-bold">
                  <span className="rounded-md bg-[var(--soft)] px-2.5 py-1">{p.bhk} BHK</span><span className="rounded-md bg-[var(--soft)] px-2.5 py-1">{p.sqft} sq ft</span><span className="rounded-md bg-[var(--soft)] px-2.5 py-1">{p.kind}</span>
                </div>
                {p.deal === "Buy" && <button type="button" onClick={() => { setPrice(p.price); document.getElementById("emi")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-3 text-sm font-bold text-[var(--bg)] underline underline-offset-2">Calculate EMI for this</button>}
              </div>
            </li>
          ))}
          {list.length === 0 && <li className="rounded-2xl bg-white p-6 opacity-75 sm:col-span-2 lg:col-span-3">No properties match. Try &ldquo;Any&rdquo; bedrooms.</li>}
        </ul>
      </section>

      {/* EMI */}
      <section id="emi" className="scroll-mt-4 bg-white py-12">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold" style={head}>Home loan EMI calculator</h2>
            <div className="mt-5 space-y-5">
              {[
                { l: "Property price", v: inr(price), min: 1000000, max: 50000000, step: 100000, val: price, set: setPrice },
                { l: "Down payment", v: `${down}%`, min: 10, max: 50, step: 5, val: down, set: setDown },
                { l: "Interest rate (per year)", v: `${rate}%`, min: 6.5, max: 12, step: 0.1, val: rate, set: setRate },
                { l: "Loan period", v: `${years} years`, min: 5, max: 30, step: 1, val: years, set: setYears },
              ].map((s) => (
                <label key={s.l} className="block">
                  <span className="flex justify-between text-sm font-bold"><span>{s.l}</span><span>{s.v}</span></span>
                  <input type="range" min={s.min} max={s.max} step={s.step} value={s.val} onChange={(e) => s.set(Number(e.target.value))} className="mt-1 w-full accent-[var(--bg)]" />
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[var(--bg)] p-6 text-white" aria-live="polite">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--acc)]">Monthly EMI</span>
            <b className="block text-5xl tabular-nums" style={head}>{inr(m)}</b>
            <dl className="mt-4 space-y-2 text-[15px]">
              <div className="flex justify-between"><dt className="opacity-75">Loan amount</dt><dd className="tabular-nums">{inr(loan)}</dd></div>
              <div className="flex justify-between"><dt className="opacity-75">Total interest</dt><dd className="tabular-nums">{inr(interest)}</dd></div>
              <div className="flex justify-between border-t border-white/20 pt-2 font-bold"><dt>Total you repay</dt><dd className="tabular-nums">{inr(loan + interest)}</dd></div>
            </dl>
            <p className="mt-3 text-xs text-white/60">An estimate only. Your bank decides the final rate.</p>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="wrap grid scroll-mt-4 items-start gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-bold" style={head}>Book a free site visit</h2>
          <p className="mt-2 opacity-75">We take you to the properties you shortlisted, with a car pick-up from your area.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {savedProps.length === 0 ? <li className="opacity-65">Tap the heart on a property to shortlist it.</li> : savedProps.map((p) => <li key={p.id} className="flex items-center gap-2"><Icon name="check" size={16} /> {p.title} · {money(p)}</li>)}
          </ul>
        </div>
        <EnquiryForm
          subject="Site visit request"
          className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
          fields={[{ id: "date", label: "Preferred visit date", type: "date" }, { id: "need", label: "Looking to", type: "select", options: ["Buy a home", "Rent a home", "Invest"] }]}
          lines={[savedProps.length ? "Shortlisted properties:" : "No property shortlisted yet", ...savedProps.map((p) => `- ${p.title}, ${p.area} (${money(p)})`), `EMI idea: ${inr(m)} per month on ${inr(price)} over ${years} years`]}
          button="Request site visit"
          buttonClass="rounded-md bg-[var(--bg)] text-white"
        />
      </section>
      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website. Listings are examples.</div></footer>
    </div>
  );
}
