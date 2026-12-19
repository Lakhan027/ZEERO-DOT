"use client";

/** Coaching institute: pick an exam to see batches with seats left, a fee and scholarship calculator, sample results, faculty and a free demo class. */
import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, OpenBadge, display, inr, themeVars } from "./shared";

type Batch = { name: string; time: string; days: string; seats: number; of: number; fee: number; duration: string };
const EXAMS = ["Class 9-10", "Class 11-12 Science", "JEE", "NEET"] as const;
type Exam = (typeof EXAMS)[number];

const BATCHES: Record<Exam, Batch[]> = {
  "Class 9-10": [
    { name: "Foundation Morning", time: "7:00 – 9:00 am", days: "Mon – Sat", seats: 9, of: 40, fee: 24000, duration: "1 year" },
    { name: "Foundation Evening", time: "4:30 – 6:30 pm", days: "Mon – Sat", seats: 17, of: 40, fee: 24000, duration: "1 year" },
  ],
  "Class 11-12 Science": [
    { name: "PCM Regular", time: "8:00 am – 12:00 pm", days: "Mon – Sat", seats: 6, of: 35, fee: 48000, duration: "1 year" },
    { name: "PCB Regular", time: "2:00 – 6:00 pm", days: "Mon – Sat", seats: 14, of: 35, fee: 48000, duration: "1 year" },
  ],
  JEE: [
    { name: "JEE Main Target", time: "7:30 am – 1:30 pm", days: "Mon – Sat", seats: 4, of: 30, fee: 85000, duration: "2 years" },
    { name: "JEE Dropper Batch", time: "9:00 am – 3:00 pm", days: "Mon – Sat", seats: 11, of: 30, fee: 72000, duration: "1 year" },
  ],
  NEET: [
    { name: "NEET Target", time: "8:00 am – 2:00 pm", days: "Mon – Sat", seats: 8, of: 30, fee: 80000, duration: "2 years" },
    { name: "NEET Dropper Batch", time: "9:00 am – 3:00 pm", days: "Mon – Sat", seats: 15, of: 30, fee: 68000, duration: "1 year" },
  ],
};

const SCHOLAR = [
  { label: "90% or more", off: 30 },
  { label: "75% to 89%", off: 20 },
  { label: "60% to 74%", off: 10 },
  { label: "Below 60%", off: 0 },
] as const;

const FACULTY = [
  { n: "Dr. R. K. Sharma", r: "Physics · 18 years" },
  { n: "Neha Agarwal", r: "Chemistry · 12 years" },
  { n: "S. P. Rathore", r: "Mathematics · 15 years" },
  { n: "Dr. Kavita Jain", r: "Biology · 10 years" },
];

const RESULTS = [
  { big: "AIR 412", sub: "JEE Main, sample result" },
  { big: "682 / 720", sub: "NEET, sample result" },
  { big: "97.4%", sub: "Class 10 board, sample result" },
];

export function CoachingDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [exam, setExam] = useState<Exam>("JEE");
  const [bi, setBi] = useState(0);
  const [scholar, setScholar] = useState(0);
  const [parts, setParts] = useState<1 | 3>(1);

  const batches = BATCHES[exam];
  const batch = batches[Math.min(bi, batches.length - 1)];
  const off = SCHOLAR[scholar].off;
  const discount = Math.round((batch.fee * off) / 100);
  const payable = batch.fee - discount;

  const pickExam = (e: Exam) => {
    setExam(e);
    setBi(0);
  };

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] text-[var(--ink)]">
      <header className="bg-white shadow-sm">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg)] text-[var(--acc)]"><Icon name="school" size={24} /></span>
            <div className="leading-tight"><b className="block text-lg text-[var(--bg)]">{demo.name}</b><span className="text-xs opacity-70">{demo.place}</span></div>
          </div>
          <a href="#demo-class" className="inline-flex min-h-10 items-center rounded-lg bg-[var(--acc)] px-4 text-sm font-extrabold text-[var(--on)]">Book free demo class</a>
        </div>
      </header>

      {/* Hero: exam picker */}
      <section className="bg-[var(--bg)] pb-14 pt-10 text-white">
        <div className="wrap">
          <OpenBadge hours={demo.hours} />
          <h1 className="mt-3 max-w-3xl text-[2.1rem] font-extrabold leading-[1.1] sm:text-5xl">Study with teachers who know your exam</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">Small batches, weekly tests and a doubt-solving hour every day. Pick your exam to see batches and fees.</p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4" role="group" aria-label="Choose your exam">
            {EXAMS.map((e) => (
              <button key={e} type="button" aria-pressed={exam === e} onClick={() => pickExam(e)} className={`min-h-16 rounded-2xl p-3 text-left font-bold transition-all ${exam === e ? "bg-[var(--acc)] text-[var(--on)] shadow-lg" : "bg-white/10 hover:bg-white/20"}`}>
                <span className="block text-xs font-semibold uppercase tracking-wider opacity-70">Preparing for</span>{e}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Batches */}
      <section className="wrap py-12">
        <h2 className="text-3xl font-extrabold">{exam} batches</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead className="bg-[var(--bg)] text-sm text-white"><tr>{["", "Batch", "Timing", "Seats left", "Duration", "Fee"].map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr></thead>
            <tbody>
              {batches.map((b, i) => (
                <tr key={b.name} className={`border-t border-black/10 ${bi === i ? "bg-[var(--soft)]" : ""}`}>
                  <td className="px-4 py-3"><input type="radio" name="batch" aria-label={`Choose ${b.name}`} className="h-5 w-5 accent-[var(--bg)]" checked={bi === i} onChange={() => setBi(i)} /></td>
                  <td className="px-4 py-3"><b>{b.name}</b><span className="block text-xs opacity-65">{b.days}</span></td>
                  <td className="px-4 py-3">{b.time}</td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="h-2 w-20 overflow-hidden rounded-full bg-black/10"><span className="block h-full bg-[var(--acc)]" style={{ width: `${((b.of - b.seats) / b.of) * 100}%` }} /></span><b className={b.seats <= 6 ? "text-red-700" : ""}>{b.seats}</b></div></td>
                  <td className="px-4 py-3">{b.duration}</td>
                  <td className="px-4 py-3 font-bold tabular-nums">{inr(b.fee)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fee + scholarship calculator */}
      <section className="bg-white py-12">
        <div className="wrap grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold">Fee and scholarship</h2>
            <p className="mt-2 opacity-75">Students who give our entrance test get a scholarship. Choose the score you expect to see the fee. (Sample rules.)</p>
            <Chips className="mt-4" label="Entrance test score" options={SCHOLAR.map((s, i) => ({ value: i, label: s.label }))} value={scholar} onChange={setScholar} shape="rounded-lg" />
            <Chips className="mt-3" label="Payment" options={[{ value: 1 as 1 | 3, label: "Pay in full" }, { value: 3 as 1 | 3, label: "3 instalments" }]} value={parts} onChange={setParts} shape="rounded-lg" />
          </div>
          <div className="rounded-2xl bg-[var(--bg)] p-6 text-white">
            <b className="text-lg">{batch.name}</b>
            <dl className="mt-4 space-y-2 text-[15px]">
              <div className="flex justify-between"><dt className="opacity-75">Course fee</dt><dd className="tabular-nums">{inr(batch.fee)}</dd></div>
              <div className="flex justify-between"><dt className="opacity-75">Scholarship ({off}%)</dt><dd className="tabular-nums text-[var(--acc)]">− {inr(discount)}</dd></div>
              <div className="flex justify-between border-t border-white/20 pt-2 text-xl font-bold"><dt>You pay</dt><dd className="tabular-nums">{inr(payable)}</dd></div>
              {parts === 3 && <div className="flex justify-between text-[var(--acc)]"><dt>3 instalments of</dt><dd className="font-bold tabular-nums">{inr(payable / 3)}</dd></div>}
            </dl>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="wrap py-12">
        <h2 className="text-3xl font-extrabold">Our students&apos; results</h2>
        <p className="mt-1 text-sm opacity-65">Sample numbers for this demo site. A real site shows your own toppers with their photos.</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {RESULTS.map((r) => (
            <li key={r.big} className="rounded-2xl border-l-8 border-[var(--acc)] bg-white p-5 shadow-sm"><b className="block text-4xl text-[var(--bg)]">{r.big}</b><span className="text-sm opacity-70">{r.sub}</span></li>
          ))}
        </ul>
      </section>

      {/* Faculty */}
      <section className="bg-white py-12">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold">Meet your teachers</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FACULTY.map((f) => (
              <li key={f.n} className="rounded-2xl bg-[var(--soft)] p-4 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg)] text-xl font-bold text-[var(--acc)]">{f.n.replace(/^Dr\. /, "").split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                <b className="mt-3 block">{f.n}</b><span className="text-sm opacity-70">{f.r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Demo class */}
      <section id="demo-class" className="wrap grid scroll-mt-4 items-start gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-extrabold" style={head}>Try a free demo class</h2>
          <p className="mt-2 opacity-75">Sit in a real class, meet the teacher, then decide. No fee, no pressure.</p>
        </div>
        <EnquiryForm
          subject="Free demo class"
          className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
          fields={[{ id: "cls", label: "Student's class", type: "select", options: ["Class 9", "Class 10", "Class 11", "Class 12", "12th pass (dropper)"] }, { id: "date", label: "Preferred date", type: "date" }]}
          lines={[`Exam: ${exam}`, `Batch: ${batch.name} (${batch.time})`, `Scholarship slab: ${SCHOLAR[scholar].label} (${off}%)`, `Fee after scholarship: ${inr(payable)}`]}
          button="Book my demo class"
          buttonClass="rounded-lg bg-[var(--bg)] text-white"
        />
      </section>
      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website</div></footer>
    </div>
  );
}
