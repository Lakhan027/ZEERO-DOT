"use client";

/** Travel agent: pick a tour from the list (left), see its day-by-day plan, what is included and the price for your group (right). */
import { useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, OpenBadge, display, inr, themeVars } from "./shared";

type Tour = { id: string; name: string; type: string; days: number; price: number; from: string; to: string; plan: string[]; incl: string[] };

const TOURS: Tour[] = [
  { id: "t1", name: "Udaipur City Break", type: "City", days: 3, price: 8500, from: "#FDBA74", to: "#9A3412", plan: ["Pick-up from Jaipur, drive to Udaipur, Lake Pichola sunset boat ride", "City Palace, Jagdish Temple and Saheliyon ki Bari", "Breakfast, local market shopping, return to Jaipur"], incl: ["AC cab", "Hotel stay", "Breakfast", "Boat ride ticket"] },
  { id: "t2", name: "Jaisalmer Desert Camp", type: "Desert", days: 3, price: 10500, from: "#FDE68A", to: "#B45309", plan: ["Travel to Jaisalmer, Gadisar Lake and Patwon ki Haveli", "Sam sand dunes, camel safari, folk music and dinner under the stars", "Sunrise at the dunes, Jaisalmer Fort, return"], incl: ["AC cab", "Desert camp", "Camel safari", "Dinner and breakfast"] },
  { id: "t3", name: "Manali Snow Escape", type: "Hills", days: 5, price: 16900, from: "#BAE6FD", to: "#1E40AF", plan: ["Volvo to Manali, check in and rest", "Solang Valley snow activities", "Rohtang or Atal Tunnel side trip (weather permitting)", "Hadimba Temple, Mall Road, Vashisht hot springs", "Check out and return journey"], incl: ["Volvo tickets", "3-star hotel", "Breakfast and dinner", "Sightseeing cab"] },
  { id: "t4", name: "Goa Beach Holiday", type: "Beach", days: 4, price: 14500, from: "#99F6E4", to: "#0F766E", plan: ["Flight to Goa, check in, evening at Baga Beach", "North Goa forts and beaches, sunset cruise", "South Goa churches and quiet beaches", "Free morning, airport drop"], incl: ["Flights from Jaipur", "Beach resort", "Breakfast", "Airport transfers"] },
  { id: "t5", name: "Vaishno Devi Yatra", type: "Pilgrimage", days: 4, price: 11900, from: "#FECACA", to: "#991B1B", plan: ["Train to Jammu, transfer to Katra", "Darshan trek (pony and helicopter options)", "Rest, Bhairon Ghati and local market", "Return to Jammu and train home"], incl: ["Train tickets", "Katra hotel", "Meals", "Yatra slip help"] },
  { id: "t6", name: "Kerala Backwaters", type: "Beach", days: 6, price: 24900, from: "#BBF7D0", to: "#166534", plan: ["Fly to Kochi, drive to Munnar", "Tea gardens and Eravikulam", "Drive to Thekkady, spice walk, Periyar", "Alleppey houseboat stay", "Kovalam beach", "Airport drop"], incl: ["Flights from Jaipur", "Hotels and houseboat", "Breakfast and dinner", "Private cab"] },
];

const TYPES = ["All", "City", "Desert", "Hills", "Beach", "Pilgrimage"] as const;
const INCL_ICON: IconName[] = ["check", "check", "check", "check"];

export function TravelDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [sel, setSel] = useState("t2");
  const [people, setPeople] = useState(2);
  const [open, setOpen] = useState(0);

  const list = TOURS.filter((t) => type === "All" || t.type === type);
  const tour = TOURS.find((t) => t.id === sel) ?? TOURS[0];
  const base = tour.price * people;
  const groupOff = people >= 4 ? Math.round(base * 0.05) : 0;
  const total = base - groupOff;

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] text-[var(--ink)]">
      <header className="bg-white shadow-sm">
        <div className="wrap flex items-center justify-between py-3">
          <span className="flex items-center gap-2 text-xl font-extrabold text-[var(--bg)]"><Icon name="plane" className="text-[var(--acc)]" /> {demo.name}</span>
          <a href="#plan" className="inline-flex min-h-10 items-center rounded-full bg-[var(--acc)] px-4 text-sm font-extrabold text-[var(--on)]">Plan my trip</a>
        </div>
      </header>

      {/* Hero with horizon */}
      <section className="relative overflow-hidden text-white" style={{ background: "linear-gradient(180deg, var(--bg) 0%, #1B7A9A 70%, #FFB45E 100%)" }}>
        <div aria-hidden className="absolute -bottom-24 left-1/2 h-48 w-[140%] -translate-x-1/2 rounded-[100%] bg-[var(--soft)]" />
        <div className="wrap relative pb-28 pt-12 text-center">
          <OpenBadge hours={demo.hours} />
          <h1 className="mx-auto mt-3 max-w-3xl text-[2.2rem] font-extrabold leading-[1.1] sm:text-6xl">Where do you want to wake up next week?</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">Hand-picked trips from Jaipur. Flights, hotels, cabs and sightseeing, all in one price.</p>
          <div className="mt-6"><Chips className="justify-center" label="Trip type" options={TYPES.map((t) => ({ value: t, label: t }))} value={type} onChange={(t) => { setType(t); const first = TOURS.find((x) => t === "All" || x.type === t); if (first) { setSel(first.id); setOpen(0); } }} activeClass="bg-white text-[var(--bg)]" idleClass="bg-white/15 text-white hover:bg-white/25" /></div>
        </div>
      </section>

      {/* Master / detail */}
      <section id="plan" className="wrap scroll-mt-4 grid items-start gap-6 pb-14 lg:grid-cols-[0.9fr_1.1fr]">
        <ul className="space-y-3" aria-label="Tours">
          {list.map((t) => (
            <li key={t.id}>
              <button type="button" aria-pressed={sel === t.id} onClick={() => { setSel(t.id); setOpen(0); }} className={`flex w-full items-center gap-4 rounded-2xl bg-white p-3 text-left shadow-sm transition-all ${sel === t.id ? "ring-2 ring-[var(--bg)]" : "hover:-translate-y-0.5"}`}>
                <span className="flex h-20 w-24 shrink-0 items-end rounded-xl p-2 text-[11px] font-extrabold uppercase tracking-wider text-white" style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}>{t.type}</span>
                <span className="min-w-0 flex-1"><b className="block text-[17px] leading-snug">{t.name}</b><span className="text-sm opacity-70">{t.days} days · {t.days - 1} nights</span></span>
                <span className="text-right"><span className="block text-xs opacity-60">from</span><b className="tabular-nums">{inr(t.price)}</b></span>
              </button>
            </li>
          ))}
        </ul>

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg" aria-live="polite">
          <div className="p-6 text-white" style={{ background: `linear-gradient(135deg, ${tour.from}, ${tour.to})` }}>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] opacity-90">{tour.type} · {tour.days} days</span>
            <h2 className="mt-1 text-3xl font-extrabold" style={head}>{tour.name}</h2>
          </div>
          <div className="p-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider opacity-60">Day by day</h3>
            <ol className="mt-2 divide-y divide-black/10">
              {tour.plan.map((p, i) => (
                <li key={i}>
                  <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex min-h-12 w-full items-start gap-3 py-3 text-left">
                    <span className="flex h-8 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--bg)] text-xs font-bold text-white">Day {i + 1}</span>
                    <span className={`flex-1 text-[15px] ${open === i ? "" : "line-clamp-1"}`}>{p}</span>
                  </button>
                </li>
              ))}
            </ol>
            <h3 className="mt-4 text-sm font-extrabold uppercase tracking-wider opacity-60">Included</h3>
            <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">{tour.incl.map((x, i) => <li key={x} className="flex items-center gap-2"><Icon name={INCL_ICON[i]} size={16} className="text-green-700" /> {x}</li>)}</ul>

            <div className="mt-5 rounded-2xl bg-[var(--soft)] p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">Travellers</span>
                <div className="flex items-center gap-1" role="group" aria-label="Number of travellers">
                  <button type="button" aria-label="One less traveller" onClick={() => setPeople((n) => Math.max(1, n - 1))} className="h-10 w-10 rounded-full border border-black/20 text-lg font-bold">−</button>
                  <output className="w-8 text-center text-lg font-bold">{people}</output>
                  <button type="button" aria-label="One more traveller" onClick={() => setPeople((n) => Math.min(12, n + 1))} className="h-10 w-10 rounded-full bg-[var(--acc)] text-lg font-bold text-[var(--on)]">+</button>
                </div>
              </div>
              <dl className="mt-3 space-y-1 text-[15px]">
                <div className="flex justify-between"><dt>{inr(tour.price)} × {people}</dt><dd className="tabular-nums">{inr(base)}</dd></div>
                {groupOff > 0 && <div className="flex justify-between text-green-700"><dt>Group discount (4 or more, 5%)</dt><dd className="tabular-nums">− {inr(groupOff)}</dd></div>}
                <div className="flex justify-between border-t border-black/10 pt-2 text-xl font-bold"><dt>Estimated total</dt><dd className="tabular-nums">{inr(total)}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="enquire-wrap" className="bg-white py-12">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div><h2 className="text-3xl font-extrabold" style={head}>Like it? Let&apos;s plan it.</h2><p className="mt-2 opacity-75">Tell us when you want to go. We confirm the final price and hold your seats.</p></div>
          <EnquiryForm
            subject="Tour enquiry"
            className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
            fields={[{ id: "date", label: "Travel date", type: "date" }, { id: "from", label: "Starting from", type: "select", options: ["Jaipur", "Delhi", "Other city"] }]}
            lines={[`Tour: ${tour.name} (${tour.days} days)`, `Travellers: ${people}`, groupOff ? `Group discount: -${inr(groupOff)}` : "", `Estimated total: ${inr(total)}`].filter(Boolean)}
            button="Send enquiry on WhatsApp"
            buttonClass="rounded-full bg-[var(--bg)] text-white"
          />
        </div>
      </section>
      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website. Tours and prices are examples.</div></footer>
    </div>
  );
}
