"use client";

/** Wedding planner: elegant "save the date" look, a countdown, a budget builder (guests, package, venue, events) and a mood gallery. */
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, display, inr, themeVars } from "./shared";

const PACKAGES = [
  { id: "Silver", rate: 1200, text: "Classic decor, vegetarian buffet, DJ, basic photography" },
  { id: "Gold", rate: 1800, text: "Theme decor, 3 cuisines, live counters, photo and video, emcee" },
  { id: "Royal", rate: 2800, text: "Designer mandap, 5 cuisines, live band, cinematic film, guest hospitality" },
] as const;
const VENUES = [
  { id: "Hotel banquet", price: 60000 },
  { id: "Heritage haveli", price: 150000 },
  { id: "Garden lawn", price: 40000 },
] as const;
const EVENTS = ["Haldi", "Mehendi", "Sangeet", "Reception"] as const;
const EVENT_COST = 35000;

const TIMELINE = [
  { t: "12 months before", d: "Fix the date, set a budget, book the venue" },
  { t: "6 months before", d: "Finalise decor theme, caterer, photographer" },
  { t: "3 months before", d: "Invitations, guest list, outfits, rooms for guests" },
  { t: "1 month before", d: "Tastings, schedule for each function, final headcount" },
  { t: "Wedding week", d: "We run everything on the ground. You enjoy." },
];

const MOODS = [
  { n: "Mandap", a: "#FBBF24", b: "#9A3412" },
  { n: "Mehendi", a: "#86EFAC", b: "#166534" },
  { n: "Sangeet", a: "#F0ABFC", b: "#6B21A8" },
  { n: "Varmala", a: "#FDA4AF", b: "#9F1239" },
  { n: "Haveli dinner", a: "#FDE68A", b: "#78350F" },
  { n: "Baraat", a: "#93C5FD", b: "#1E3A8A" },
];

function daysTo(date: string) {
  const d = new Date(date + "T00:00:00+05:30").getTime();
  return Math.max(0, Math.ceil((d - Date.now()) / 86_400_000));
}

export function WeddingDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [guests, setGuests] = useState(250);
  const [pkg, setPkg] = useState<(typeof PACKAGES)[number]["id"]>("Gold");
  const [venue, setVenue] = useState<(typeof VENUES)[number]["id"]>("Heritage haveli");
  const [events, setEvents] = useState<string[]>(["Sangeet"]);
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => setDays(daysTo("2027-02-14")), []);

  const rate = PACKAGES.find((p) => p.id === pkg)!.rate;
  const food = guests * rate;
  const place = VENUES.find((v) => v.id === venue)!.price;
  const extra = events.length * EVENT_COST;
  const total = food + place + extra;
  const parts = [{ l: "Food, decor and team", v: food, c: "var(--acc)" }, { l: "Venue", v: place, c: "#F9A8D4" }, { l: "Extra functions", v: extra, c: "#FDE68A" }];
  const toggle = (e: string) => setEvents((x) => (x.includes(e) ? x.filter((y) => y !== e) : [...x, e]));

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] text-[var(--ink)]">
      <header className="bg-[var(--bg)] text-center text-white">
        <div className="wrap py-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-[var(--acc)]">Weddings · Events · Jaipur</span>
          <div className="text-3xl font-bold italic sm:text-4xl" style={head}>{demo.name}</div>
        </div>
      </header>

      {/* Hero: invitation card */}
      <section className="relative overflow-hidden bg-[var(--bg)] pb-16 pt-6 text-white">
        <div aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, var(--acc) 0, transparent 30%), radial-gradient(circle at 85% 70%, var(--acc) 0, transparent 28%)" }} />
        <div className="wrap relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h1 className="text-[2.3rem] font-bold leading-[1.1] sm:text-5xl" style={head}>Your wedding, planned like a story</h1>
            <p className="mt-4 max-w-md text-lg text-white/85">From the first call to the last guest&apos;s farewell, one team looks after every function. Build your estimate below.</p>
            <a href="#builder" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--acc)] px-7 font-bold text-[var(--on)]">Build my wedding <Icon name="arrow" size={18} /></a>
          </div>
          <div className="mx-auto w-full max-w-sm rounded-t-[140px] rounded-b-3xl border-4 border-double border-[var(--acc)] bg-[var(--soft)] px-6 pb-8 pt-12 text-center text-[var(--ink)] shadow-2xl">
            <Icon name="heart" className="mx-auto text-[#9F1239]" size={30} />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em] opacity-70">Save the date</p>
            <p className="mt-2 text-4xl italic" style={head}>Aarav &amp; Meera</p>
            <p className="mt-1 text-sm opacity-75">14 February 2027 · Jaipur</p>
            <div className="mt-4 rounded-2xl bg-[var(--bg)] py-3 text-white"><b className="block text-4xl tabular-nums">{days ?? "…"}</b><span className="text-xs uppercase tracking-widest opacity-80">days to go (sample)</span></div>
          </div>
        </div>
      </section>

      {/* Builder */}
      <section id="builder" className="wrap scroll-mt-4 py-14">
        <h2 className="text-center text-3xl font-bold sm:text-4xl" style={head}>Build your wedding estimate</h2>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl bg-white p-6 shadow-sm">
            <div>
              <label className="flex justify-between font-bold" htmlFor="guests"><span>Number of guests</span><span className="tabular-nums">{guests}</span></label>
              <input id="guests" type="range" min={50} max={800} step={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="mt-2 w-full accent-[var(--bg)]" />
            </div>
            <div>
              <b>Package</b>
              <div className="mt-2 grid gap-2" role="radiogroup" aria-label="Package">
                {PACKAGES.map((p) => (
                  <label key={p.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 ${pkg === p.id ? "border-[var(--bg)] bg-[var(--soft)]" : "border-black/10"}`}>
                    <input type="radio" name="pkg" className="mt-1 h-5 w-5 accent-[var(--bg)]" checked={pkg === p.id} onChange={() => setPkg(p.id)} />
                    <span className="flex-1"><b>{p.id}</b><span className="block text-sm opacity-70">{p.text}</span></span>
                    <b className="tabular-nums">{inr(p.rate)}<span className="block text-right text-[11px] font-normal opacity-60">per guest</span></b>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <b>Venue</b>
              <Chips className="mt-2" label="Venue" options={VENUES.map((v) => ({ value: v.id, label: v.id }))} value={venue} onChange={setVenue} />
            </div>
            <div>
              <b>Extra functions</b> <span className="text-sm opacity-60">(wedding day is included)</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {EVENTS.map((e) => (
                  <label key={e} className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-bold ring-1 ${events.includes(e) ? "bg-[var(--bg)] text-white ring-[var(--bg)]" : "ring-black/20"}`}>
                    <input type="checkbox" className="sr-only" checked={events.includes(e)} onChange={() => toggle(e)} />{events.includes(e) ? "✓ " : "+ "}{e}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[var(--bg)] p-6 text-white shadow-xl" aria-live="polite">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--acc)]">Estimated budget</span>
            <b className="block text-5xl tabular-nums" style={head}>{inr(total)}</b>
            <div className="mt-4 flex h-4 overflow-hidden rounded-full bg-white/10" role="img" aria-label="Budget split">{parts.map((p) => <span key={p.l} style={{ width: `${(p.v / total) * 100}%`, background: p.c }} />)}</div>
            <ul className="mt-4 space-y-2 text-[15px]">
              {parts.map((p) => <li key={p.l} className="flex items-center justify-between gap-3"><span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: p.c }} />{p.l}</span><b className="tabular-nums">{inr(p.v)}</b></li>)}
            </ul>
            <p className="mt-4 text-xs text-white/65">A starting estimate. The final quote depends on your choices and is confirmed after we meet.</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-14">
        <div className="wrap">
          <h2 className="text-center text-3xl font-bold" style={head}>Moods we create</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {MOODS.map((m, i) => (
              <li key={m.n} className={`flex items-end rounded-2xl p-4 text-white ${i % 4 === 0 ? "h-56 sm:row-span-2 sm:h-auto" : "h-36"}`} style={{ background: `linear-gradient(160deg, ${m.a}, ${m.b})` }}><b className="text-xl italic" style={head}>{m.n}</b></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section className="wrap py-14">
        <h2 className="text-center text-3xl font-bold" style={head}>How we plan with you</h2>
        <ol className="relative mx-auto mt-8 max-w-2xl border-l-2 border-[var(--acc)] pl-6">
          {TIMELINE.map((t) => (
            <li key={t.t} className="relative pb-6 last:pb-0"><span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-[var(--soft)] bg-[var(--bg)]" /><b>{t.t}</b><p className="opacity-75">{t.d}</p></li>
          ))}
        </ol>
      </section>

      <section id="enquire-wrap" className="bg-[var(--bg)] py-14 text-white">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div><h2 className="text-3xl font-bold sm:text-4xl" style={head}>Let&apos;s meet over chai</h2><p className="mt-2 text-white/80">Share your date and we will visit you with ideas and a detailed quote.</p></div>
          <EnquiryForm
            subject="Wedding / event enquiry"
            className="rounded-2xl bg-white p-5 text-[var(--ink)] shadow-xl"
            fields={[{ id: "date", label: "Event date", type: "date" }, { id: "city", label: "Where?", type: "select", options: ["Jaipur", "Udaipur", "Jodhpur", "Destination wedding"] }]}
            lines={[`Guests: ${guests}`, `Package: ${pkg}`, `Venue: ${venue}`, `Extra functions: ${events.length ? events.join(", ") : "none"}`, `Estimated budget: ${inr(total)}`]}
            button="Ask for a call"
            buttonClass="rounded-full bg-[var(--bg)] text-white"
          />
        </div>
      </section>
      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website. Prices are examples.</div></footer>
    </div>
  );
}
