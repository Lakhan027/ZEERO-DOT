"use client";

/** Chartered accountant: services and fees by client type, an interactive document checklist, usual due dates and a consultation request. */
import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, OpenBadge, display, inr, themeVars } from "./shared";

type Service = { id: string; name: string; fee: number; unit: string; docs: string[] };
const WHO = ["Salaried and individuals", "Shops and businesses", "Companies and startups"] as const;
type Who = (typeof WHO)[number];

const SERVICES: Record<Who, Service[]> = {
  "Salaried and individuals": [
    { id: "itr1", name: "Income tax return (salary, house property)", fee: 999, unit: "per return", docs: ["PAN and Aadhaar", "Form 16 from employer", "Bank statements and interest certificates", "Investment proofs (80C, 80D)", "Rent receipts or home loan statement"] },
    { id: "itr2", name: "Return with capital gains or share trading", fee: 2499, unit: "per return", docs: ["PAN and Aadhaar", "Broker's capital gains statement", "Form 16 / salary slips", "Bank statements", "Property sale or purchase papers (if any)"] },
    { id: "notice", name: "Income tax notice reply", fee: 1999, unit: "from", docs: ["Copy of the notice", "PAN and Aadhaar", "Return filed earlier", "Related bank statements"] },
  ],
  "Shops and businesses": [
    { id: "gstreg", name: "GST registration", fee: 1500, unit: "one time", docs: ["PAN and Aadhaar of owner", "Shop address proof and rent agreement", "Bank account details", "Passport-size photo"] },
    { id: "gstret", name: "Monthly GST returns", fee: 800, unit: "per month", docs: ["Sales bills / invoices of the month", "Purchase bills", "Bank statement", "Expense details"] },
    { id: "books", name: "Accounts and bookkeeping", fee: 2000, unit: "per month", docs: ["Sales and purchase bills", "Bank statements", "Cash expense list", "Stock details (if any)"] },
  ],
  "Companies and startups": [
    { id: "pvt", name: "Private limited company registration", fee: 6999, unit: "one time", docs: ["PAN and Aadhaar of all directors", "Address proof of directors", "Registered office proof and NOC", "Passport photos", "Proposed company names"] },
    { id: "audit", name: "Annual accounts and audit", fee: 15000, unit: "per year", docs: ["All bank statements", "Sales and purchase ledgers", "Loan and asset details", "GST and TDS returns filed", "Previous year's balance sheet"] },
    { id: "roc", name: "Yearly ROC filing", fee: 4999, unit: "per year", docs: ["Audited financial statements", "Director and shareholder details", "Board meeting minutes", "DIN and DSC details"] },
  ],
};

const DATES = [
  { d: "7th of every month", t: "TDS payment for the previous month" },
  { d: "11th of every month", t: "GSTR-1 (sales return), regular filers" },
  { d: "20th of every month", t: "GSTR-3B (tax summary and payment)" },
  { d: "15 Jun, 15 Sep, 15 Dec, 15 Mar", t: "Advance tax instalments" },
  { d: "31 July", t: "Income tax return, individuals without audit" },
];

export function CaDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [who, setWho] = useState<Who>("Salaried and individuals");
  const [sid, setSid] = useState(SERVICES["Salaried and individuals"][0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});

  const list = SERVICES[who];
  const svc = list.find((s) => s.id === sid) ?? list[0];
  const ticked = svc.docs.filter((d) => done[svc.id + d]);
  const pct = Math.round((ticked.length / svc.docs.length) * 100);
  const missing = svc.docs.filter((d) => !done[svc.id + d]);

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] text-[var(--ink)]">
      <header className="border-b-4 border-[var(--acc)] bg-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
          <div><span className="block text-2xl font-bold text-[var(--bg)]" style={head}>{demo.name}</span><span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">Chartered Accountants · Est. 2008</span></div>
          <a href="#consult" className="inline-flex min-h-10 items-center rounded-md bg-[var(--bg)] px-4 text-sm font-bold text-white">Book a consultation</a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[var(--bg)] py-12 text-white">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <OpenBadge hours={demo.hours} />
            <h1 className="mt-3 text-[2.1rem] font-bold leading-[1.15] sm:text-5xl" style={head}>Tax, GST and accounts handled, so you can run your business</h1>
            <p className="mt-3 max-w-xl text-lg text-white/80">Clear fees, on-time filing and a reminder before every due date. Tell us who you are to see what we do.</p>
          </div>
          <ul className="grid grid-cols-3 gap-3 text-center">
            {[["15+", "years"], ["2,000+", "returns filed"], ["0", "missed dates"]].map(([b, l]) => <li key={l} className="rounded-xl bg-white/10 p-4"><b className="block text-2xl text-[var(--acc)]" style={head}>{b}</b><span className="text-xs text-white/75">{l}</span></li>)}
          </ul>
        </div>
      </section>

      {/* Services by who you are */}
      <section className="wrap py-12">
        <h2 className="text-3xl font-bold" style={head}>I am a…</h2>
        <Chips className="mt-4" label="Who are you?" options={WHO.map((w) => ({ value: w, label: w }))} value={who} onChange={(w) => { setWho(w); setSid(SERVICES[w][0].id); }} shape="rounded-md" />
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
          <ul className="space-y-3" aria-label="Services">
            {list.map((s) => (
              <li key={s.id}>
                <button type="button" aria-pressed={sid === s.id} onClick={() => setSid(s.id)} className={`flex w-full items-center justify-between gap-4 rounded-xl border-2 bg-white p-4 text-left transition-colors ${sid === s.id ? "border-[var(--bg)]" : "border-transparent hover:border-black/15"}`}>
                  <span className="font-bold">{s.name}</span>
                  <span className="shrink-0 text-right"><b className="block tabular-nums">{inr(s.fee)}</b><span className="text-xs opacity-60">{s.unit}</span></span>
                </button>
              </li>
            ))}
          </ul>

          {/* Checklist */}
          <div className="rounded-2xl bg-white p-5 shadow-sm" aria-live="polite">
            <b className="text-lg">Documents to keep ready</b>
            <p className="text-sm opacity-65">For: {svc.name}</p>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-black/10"><div className="h-full rounded-full bg-[var(--bg)] transition-all" style={{ width: `${pct}%` }} /></div>
            <p className="mt-1 text-sm font-bold">{ticked.length} of {svc.docs.length} ready{pct === 100 ? ". You are all set!" : ""}</p>
            <ul className="mt-2 divide-y divide-black/10">
              {svc.docs.map((d) => (
                <li key={d}><label className="flex min-h-12 cursor-pointer items-center gap-3 py-2"><input type="checkbox" className="h-5 w-5 accent-[var(--bg)]" checked={!!done[svc.id + d]} onChange={(e) => setDone((x) => ({ ...x, [svc.id + d]: e.target.checked }))} /><span className={done[svc.id + d] ? "line-through opacity-55" : ""}>{d}</span></label></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Due dates */}
      <section className="bg-white py-12">
        <div className="wrap">
          <h2 className="text-3xl font-bold" style={head}>Dates you should not miss</h2>
          <p className="mt-1 text-sm opacity-65">Usual dates, shown as examples. Dates can change, so we confirm them every year and remind you before each one.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {DATES.map((x) => <li key={x.t} className="flex items-start gap-3 rounded-xl bg-[var(--soft)] p-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--bg)] text-[var(--acc)]"><Icon name="calendar" size={20} /></span><div><b className="block">{x.d}</b><span className="text-sm opacity-75">{x.t}</span></div></li>)}
          </ul>
        </div>
      </section>

      {/* Consultation */}
      <section id="consult" className="wrap grid scroll-mt-4 items-start gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-bold" style={head}>Book a consultation</h2>
          <p className="mt-2 opacity-75">A 20-minute first call is free. We tell you exactly what is needed and what it will cost.</p>
          <p className="mt-4 flex items-center gap-2 text-sm font-bold"><Icon name="lock" size={16} /> Your documents and details stay private.</p>
        </div>
        <EnquiryForm
          subject="CA consultation"
          className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
          fields={[{ id: "mode", label: "How would you like to talk?", type: "select", options: ["Visit the office", "Phone call", "Video call"] }, { id: "time", label: "Preferred day and time", type: "text", placeholder: "e.g. Saturday 11 am" }]}
          lines={[`I am: ${who}`, `Service: ${svc.name} (${inr(svc.fee)} ${svc.unit})`, `Documents ready: ${ticked.length} of ${svc.docs.length}`, missing.length ? `Still to arrange: ${missing.join(", ")}` : "All documents are ready"]}
          button="Request a call back"
          buttonClass="rounded-md bg-[var(--bg)] text-white"
        />
      </section>
      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website. Fees are examples.</div></footer>
    </div>
  );
}
