"use client";

/** Gym: dark and bold. Live "how busy" meter, plan length with savings, add-ons, BMI check, weekly class timetable and a free trial. */
import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { EnquiryForm, OpenBadge, inr, themeVars, useIndiaNow } from "./shared";

const PLANS = [
  { months: 1, label: "1 month", total: 1500 },
  { months: 3, label: "3 months", total: 3900 },
  { months: 6, label: "6 months", total: 6600 },
  { months: 12, label: "12 months", total: 10800 },
] as const;

const ADDONS = [
  { id: "pt", label: "Personal trainer", price: 2500, unit: "per month", monthly: true },
  { id: "diet", label: "Diet chart by dietician", price: 999, unit: "one time", monthly: false },
  { id: "sauna", label: "Steam and sauna", price: 500, unit: "per month", monthly: true },
] as const;

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const SLOTS = ["6:00 am", "7:30 am", "6:00 pm", "7:30 pm"] as const;
const TIMETABLE: Record<(typeof DAYS)[number], string[]> = {
  Mon: ["HIIT", "Yoga", "Strength", "Zumba"],
  Tue: ["Strength", "Zumba", "CrossFit", "Yoga"],
  Wed: ["Yoga", "HIIT", "Zumba", "Strength"],
  Thu: ["CrossFit", "Strength", "HIIT", "Yoga"],
  Fri: ["Zumba", "HIIT", "Strength", "CrossFit"],
  Sat: ["Strength", "Yoga", "Zumba", "Open gym"],
};

const TRAINERS = [
  { n: "Vikram Singh", r: "Head coach · Strength and fat loss" },
  { n: "Pooja Rawat", r: "Yoga and mobility" },
  { n: "Aditya Joshi", r: "CrossFit and HIIT" },
];

/** A rough "how busy is the gym now" pattern. A real site can use check-in data. */
function crowd(hour: number) {
  if (hour < 5 || hour >= 22) return { label: "Closed", pct: 0, tip: "We open at 5 am." };
  if ((hour >= 6 && hour < 8.5) || (hour >= 18 && hour < 21)) return { label: "Busy", pct: 85, tip: "Peak hours. Mid-day is quieter." };
  if ((hour >= 5 && hour < 6) || (hour >= 16 && hour < 18) || (hour >= 21 && hour < 22)) return { label: "Moderate", pct: 55, tip: "A good time to train." };
  return { label: "Quiet", pct: 25, tip: "Plenty of free machines." };
}

function bmi(h: number, w: number) {
  const v = w / ((h / 100) ** 2);
  if (v < 18.5) return { v, cat: "Underweight", tip: "Muscle-gain plan with a diet chart" };
  if (v < 25) return { v, cat: "Healthy range", tip: "Strength and fitness plan" };
  if (v < 30) return { v, cat: "Overweight", tip: "Fat-loss plan with HIIT and a diet chart" };
  return { v, cat: "Obese range", tip: "Guided fat-loss plan with a personal trainer" };
}

export function GymDemo({ demo }: { demo: Demo }) {
  const now = useIndiaNow();
  const [pi, setPi] = useState(2);
  const [add, setAdd] = useState<Record<string, boolean>>({});
  const [h, setH] = useState("170");
  const [w, setW] = useState("70");

  const plan = PLANS[pi];
  const addTotal = ADDONS.filter((a) => add[a.id]).reduce((s, a) => s + (a.monthly ? a.price * plan.months : a.price), 0);
  const total = plan.total + addTotal;
  const perMonth = plan.total / plan.months;
  const save = PLANS[0].total * plan.months - plan.total;
  const c = now ? crowd(now.hour) : null;
  const res = Number(h) >= 100 && Number(h) <= 230 && Number(w) >= 25 && Number(w) <= 250 ? bmi(Number(h), Number(w)) : null;
  const eyebrow = "text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--acc)]";

  return (
    <div style={themeVars(demo)} className="bg-[var(--bg)] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--bg)]/95 backdrop-blur">
        <div className="wrap flex items-center justify-between py-3">
          <span className="flex items-center gap-2 text-2xl font-black uppercase tracking-tight"><Icon name="dumbbell" className="text-[var(--acc)]" size={28} /> Flex<span className="text-[var(--acc)]">Zone</span></span>
          <a href="#trial" className="inline-flex min-h-10 items-center bg-[var(--acc)] px-5 text-sm font-black uppercase tracking-wide text-[var(--on)] [clip-path:polygon(8px_0,100%_0,calc(100%-8px)_100%,0_100%)]">Free trial</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute -right-20 top-0 h-full w-1/2 -skew-x-12 bg-[var(--acc)]/10" />
        <div className="wrap relative grid items-center gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <OpenBadge hours={demo.hours} />
            <h1 className="mt-4 text-[2.6rem] font-black uppercase leading-[0.98] tracking-tight sm:text-7xl">Train hard.<br /><span className="text-[var(--acc)]">Get strong.</span></h1>
            <p className="mt-4 max-w-md text-lg text-white/75">Modern machines, certified trainers and classes every day. Open 5 am to 10 pm in Mansarovar.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#plans" className="inline-flex min-h-12 items-center gap-2 bg-[var(--acc)] px-7 font-black uppercase tracking-wide text-[var(--on)]">See plans <Icon name="arrow" size={18} /></a>
              <a href="#bmi" className="inline-flex min-h-12 items-center gap-2 border-2 border-white/30 px-7 font-black uppercase tracking-wide">Check my BMI</a>
            </div>
          </div>
          {/* Live meter */}
          <div className="border border-white/15 bg-white/5 p-6">
            <span className={eyebrow}>Right now at the gym</span>
            <b className="mt-2 block text-4xl font-black uppercase">{c ? c.label : "Checking…"}</b>
            <div className="mt-3 h-3 overflow-hidden bg-white/10" role="img" aria-label={c ? `Gym is ${c.label.toLowerCase()}` : "Loading"}><div className="h-full bg-[var(--acc)] transition-all duration-700" style={{ width: `${c?.pct ?? 0}%` }} /></div>
            <p className="mt-2 text-sm text-white/70">{c?.tip ?? "Loading the live clock."}</p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="scroll-mt-16 bg-[var(--soft)] py-14 text-[var(--ink)]">
        <div className="wrap">
          <h2 className="text-4xl font-black uppercase tracking-tight">Choose your plan</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-4" role="group" aria-label="Plan length">
            {PLANS.map((p, i) => (
              <button key={p.months} type="button" aria-pressed={pi === i} onClick={() => setPi(i)} className={`relative p-4 text-left transition-all ${pi === i ? "-translate-y-1 bg-[var(--bg)] text-white shadow-xl" : "bg-white shadow-sm hover:-translate-y-0.5"}`}>
                {p.months === 12 && <span className="absolute right-0 top-0 bg-[var(--acc)] px-2 py-0.5 text-[10px] font-black uppercase text-[var(--on)]">Best value</span>}
                <span className="text-sm font-bold uppercase opacity-70">{p.label}</span>
                <b className="mt-1 block text-3xl font-black tabular-nums">{inr(p.total)}</b>
                <span className="text-sm opacity-75">{inr(p.total / p.months)} / month</span>
              </button>
            ))}
          </div>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
            <div className="bg-white p-5 shadow-sm">
              <b className="text-lg">Add extras</b>
              <ul className="mt-3 divide-y divide-black/10">
                {ADDONS.map((a) => (
                  <li key={a.id}>
                    <label className="flex cursor-pointer items-center gap-3 py-3">
                      <input type="checkbox" className="h-5 w-5 accent-[var(--bg)]" checked={!!add[a.id]} onChange={(e) => setAdd((x) => ({ ...x, [a.id]: e.target.checked }))} />
                      <span className="flex-1">{a.label}<span className="block text-xs opacity-60">{inr(a.price)} {a.unit}</span></span>
                      <b className="tabular-nums">{inr(a.monthly ? a.price * plan.months : a.price)}</b>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[var(--bg)] p-6 text-white">
              <span className={eyebrow}>Your total</span>
              <b className="mt-1 block text-5xl font-black tabular-nums">{inr(total)}</b>
              <p className="mt-2 text-sm text-white/75">{plan.label} · about {inr(perMonth + addTotal / plan.months)} per month{save > 0 ? ` · you save ${inr(save)} against monthly payments` : ""}</p>
            </div>
          </div>
        </div>
      </section>

      {/* BMI */}
      <section id="bmi" className="scroll-mt-16 py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className={eyebrow}>Free tool</span>
            <h2 className="mt-1 text-4xl font-black uppercase tracking-tight">Check your BMI</h2>
            <div className="mt-4 grid max-w-sm grid-cols-2 gap-3 text-[var(--ink)]">
              <label className="text-sm font-bold text-white">Height (cm)<input className="input mt-1" inputMode="numeric" value={h} onChange={(e) => setH(e.target.value.replace(/\D/g, "").slice(0, 3))} /></label>
              <label className="text-sm font-bold text-white">Weight (kg)<input className="input mt-1" inputMode="numeric" value={w} onChange={(e) => setW(e.target.value.replace(/\D/g, "").slice(0, 3))} /></label>
            </div>
          </div>
          <div className="border border-white/15 bg-white/5 p-6" aria-live="polite">
            {res ? (<><span className={eyebrow}>Your BMI</span><b className="block text-6xl font-black tabular-nums">{res.v.toFixed(1)}</b><b className="text-xl text-[var(--acc)]">{res.cat}</b><p className="mt-2 text-white/75">Suggested: {res.tip}. This is a general guide, not medical advice.</p></>) : <p className="text-white/70">Enter a valid height and weight to see your BMI.</p>}
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section className="bg-white py-14 text-[var(--ink)]">
        <div className="wrap">
          <h2 className="text-4xl font-black uppercase tracking-tight">Weekly classes</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] border-separate border-spacing-1.5 text-center text-sm">
              <thead><tr><th />{SLOTS.map((s) => <th key={s} className="pb-1 text-xs font-bold uppercase opacity-60">{s}</th>)}</tr></thead>
              <tbody>
                {DAYS.map((d) => (
                  <tr key={d}>
                    <th scope="row" className={`px-2 text-left font-black uppercase ${now?.weekday === d ? "text-[var(--bg)] underline decoration-[var(--acc)] decoration-4" : ""}`}>{d}{now?.weekday === d ? " · today" : ""}</th>
                    {TIMETABLE[d].map((c, i) => <td key={i} className={`py-3 font-bold ${now?.weekday === d ? "bg-[var(--acc)] text-[var(--on)]" : "bg-[var(--soft)]"}`}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="wrap py-14">
        <h2 className="text-4xl font-black uppercase tracking-tight">Your coaches</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {TRAINERS.map((t) => (
            <li key={t.n} className="flex items-center gap-4 border border-white/15 p-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-[var(--acc)] text-lg font-black text-[var(--on)]">{t.n.split(" ").map((x) => x[0]).join("")}</span>
              <div><b className="block">{t.n}</b><span className="text-sm text-white/65">{t.r}</span></div>
            </li>
          ))}
        </ul>
      </section>

      {/* Trial */}
      <section id="trial" className="scroll-mt-16 bg-[var(--acc)] py-14 text-[var(--on)]">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div><h2 className="text-4xl font-black uppercase leading-tight tracking-tight">Start with a free 1-day trial</h2><p className="mt-2 font-semibold opacity-80">Try the machines and a class. Then pick your plan.</p></div>
          <EnquiryForm
            subject="Gym trial / join"
            className="bg-white p-5 text-[var(--ink)] shadow-xl"
            fields={[{ id: "goal", label: "Your goal", type: "select", options: ["Lose weight", "Build muscle", "Stay fit", "Yoga and flexibility", "Not sure"] }, { id: "time", label: "Preferred time", type: "select", options: ["Morning", "Afternoon", "Evening"] }]}
            lines={[`Plan: ${plan.label} (${inr(plan.total)})`, ...ADDONS.filter((a) => add[a.id]).map((a) => `Add-on: ${a.label}`), `Total: ${inr(total)}`, res ? `BMI: ${res.v.toFixed(1)} (${res.cat})` : ""].filter(Boolean)}
            button="Book my free trial"
            buttonClass="bg-[var(--bg)] text-white uppercase tracking-wide"
          />
        </div>
      </section>
      <footer className="py-6 text-sm text-white/65"><div className="wrap">© {demo.name} · {demo.place} · Sample website</div></footer>
    </div>
  );
}
