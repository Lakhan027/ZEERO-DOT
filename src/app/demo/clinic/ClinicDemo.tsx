"use client";

/**
 * Sample clinic website: live "open now" status, time-slot booking on
 * WhatsApp and a chat assistant that answers common patient questions.
 */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const WA = "919680841772"; // On a real site: the clinic's own WhatsApp number
const TEAL = "#0B6E7F";
const TEAL_DEEP = "#08515E";
const CORAL = "#E8594A";
const MINT = "#DDF1F3";

/* Clinic timings (24h clock, India time). Sunday = 0 */
const hours = {
  weekday: [
    [9, 13],
    [17, 21],
  ],
  sunday: [[10, 13]],
} as const;

const slotsAll = [
  { label: "9:30 am", h: 9.5 },
  { label: "10:30 am", h: 10.5 },
  { label: "11:30 am", h: 11.5 },
  { label: "12:30 pm", h: 12.5 },
  { label: "5:30 pm", h: 17.5 },
  { label: "6:30 pm", h: 18.5 },
  { label: "7:30 pm", h: 19.5 },
  { label: "8:30 pm", h: 20.5 },
];
const slotsSunday = slotsAll.filter((s) => s.h >= 10 && s.h < 13);

const treatments = [
  { t: "Fever & infections", d: "Viral fever, cough, cold, throat and stomach infections." },
  { t: "BP & sugar", d: "Regular checks, medicine plan and diet advice." },
  { t: "Child health", d: "Check-ups, growth tracking and vaccination reminders." },
  { t: "Health check-up", d: "Full body check-up packages with reports on WhatsApp." },
  { t: "Lab tests", d: "Blood sample collection at the clinic or at home." },
  { t: "Dressing & injections", d: "Minor wounds, dressing and injections." },
];

const answers: { k: string[]; a: string }[] = [
  { k: ["emergency", "urgent", "serious", "chest", "breath", "accident"], a: "For an emergency, please go to the nearest hospital or call 112 right away." },
  { k: ["time", "timing", "open", "close", "kab", "khula", "hours", "samay"], a: "Clinic timings:\nMon–Sat: 9 am – 1 pm and 5 pm – 9 pm\nSunday: 10 am – 1 pm" },
  { k: ["fee", "fees", "charge", "cost", "price", "kitna", "paisa"], a: "Consultation fee is ₹300. Follow-up within 7 days is free." },
  { k: ["address", "where", "location", "kahan", "map"], a: "We are at [Clinic address], Jaipur. Parking is available in front of the clinic." },
  { k: ["book", "appointment", "slot", "milna"], a: 'You can book a time slot in the form on this page. Tap "Book a time slot" at the top, choose your time, and send it on WhatsApp.' },
  { k: ["test", "lab", "blood", "report", "sugar", "thyroid"], a: "Blood tests are done at the clinic from 9 am to 11 am. Reports come on WhatsApp the same evening. Home collection is also available." },
  { k: ["child", "baby", "bachcha", "vaccin", "teeka"], a: "Yes, we see children of all ages, and we send vaccination reminders on WhatsApp." },
  { k: ["doctor", "dr", "who"], a: "Dr. Ananya Mehta, MBBS, MD (General Medicine), with 12 years of experience." },
  { k: ["hi", "hello", "namaste", "hey"], a: "Namaste! How can I help you today?" },
];
const fallback = "I can help with timings, fees, address, booking and lab tests. For anything else, please call the clinic.";
const reply = (q: string) => {
  const s = q.toLowerCase();
  return answers.find((x) => x.k.some((k) => s.includes(k)))?.a ?? fallback;
};

/** Current day and hour in India, whatever the visitor's own time zone. */
function indiaNow() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const hour = Number(get("hour")) + Number(get("minute")) / 60;
  const iso = `${get("year")}-${get("month")}-${get("day")}`;
  return { day, hour, iso };
}
const isOpen = (day: number, hour: number) => (day === 0 ? hours.sunday : hours.weekday).some(([a, b]) => hour >= a && hour < b);
const addDaysIso = (iso: string, n: number) => {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const dayOf = (iso: string) => new Date(iso + "T00:00:00Z").getUTCDay();
const niceDate = (iso: string) => (iso ? new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }) : "");

type Msg = { who: "bot" | "me"; text: string };

export function ClinicDemo() {
  const [now, setNow] = useState<{ day: number; hour: number; iso: string } | null>(null);
  const [pname, setPname] = useState("");
  const [age, setAge] = useState("");
  const [day, setDay] = useState("");
  const [reason, setReason] = useState("Fever / cold");
  const [slot, setSlot] = useState("10:30 am");
  const [result, setResult] = useState<null | "ok" | "noname" | "noslot">(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // chat
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const msgsRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const n = indiaNow();
    setNow(n);
    setDay(addDaysIso(n.iso, 1));
    const t = setInterval(() => setNow(indiaNow()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    msgsRef.current?.scrollTo({ top: msgsRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, botTyping]);

  const open = now ? isOpen(now.day, now.hour) : null;
  const daySlots = day && dayOf(day) === 0 ? slotsSunday : slotsAll;
  const isToday = now && day === now.iso;
  const slotDisabled = (h: number) => Boolean(isToday && now && h <= now.hour);

  // If the chosen slot is not available on the chosen day, clear it.
  useEffect(() => {
    const s = daySlots.find((x) => x.label === slot);
    if (!s || slotDisabled(s.h)) setSlot("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [day]);

  function openChat() {
    setChatOpen(true);
    setMsgs((m) => (m.length ? m : [{ who: "bot", text: "Namaste! I am the CareWell assistant. Ask me about timings, fees, booking or tests." }]));
    setTimeout(() => inputRef.current?.focus(), 50);
  }
  function closeChat() {
    setChatOpen(false);
    chatBtnRef.current?.focus();
  }
  function ask(q: string) {
    setMsgs((m) => [...m, { who: "me", text: q }]);
    setBotTyping(true);
    setTimeout(() => {
      setBotTyping(false);
      setMsgs((m) => [...m, { who: "bot", text: reply(q) }]);
    }, 600);
  }

  const waMsg = [
    "Appointment request (demo site)",
    `Patient: ${pname.trim()}`,
    `Age: ${age || "-"}`,
    `Day: ${niceDate(day)}`,
    `Time: ${slot}`,
    `Reason: ${reason}`,
  ].join("\n");

  return (
    <div className="bg-[#F3F8F9] text-[#0B2A33]">
      <header className="sticky top-0 z-40 border-b border-[#D6E4E7] bg-white">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <span className="flex items-center gap-2.5 whitespace-nowrap text-lg font-extrabold sm:text-xl" style={{ color: TEAL_DEEP }}>
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px]" style={{ background: TEAL }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z" /></svg>
            </span>
            CareWell Clinic
          </span>
          <nav aria-label="Clinic" className="hidden gap-6 text-[15px] font-semibold md:flex">
            <a href="#services" className="hover:text-[#0B6E7F]">Services</a>
            <a href="#doctor" className="hover:text-[#0B6E7F]">Doctor</a>
            <a href="#appointment" className="hover:text-[#0B6E7F]">Appointment</a>
          </nav>
          <a href="#appointment" className="btn btn-sm whitespace-nowrap rounded-xl text-white" style={{ background: CORAL }}>
            Book<span className="hidden sm:inline">&nbsp;appointment</span>
          </a>
        </div>
      </header>

      {/* Hero + timings */}
      <section className="py-12 sm:py-14">
        <div className="wrap grid items-center gap-9 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold" style={{ background: MINT, color: TEAL_DEEP }}>
              <span className={`h-2 w-2 rounded-full ${open === null ? "bg-gray-400" : open ? "animate-pulse bg-green-600" : "bg-gray-400"}`} />
              {open === null ? "Checking timings…" : open ? "Open now" : "Closed now · book for later"}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Family doctor for your whole family, close to home</h1>
            <p className="mt-3 max-w-xl text-lg text-[#47636B]">Fever, BP, sugar, child health and regular check-ups. Book a time slot online and skip the waiting line.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#appointment" className="btn rounded-xl text-white" style={{ background: CORAL }}>Book a time slot</a>
              <button type="button" onClick={openChat} className="btn rounded-xl border-2 bg-white" style={{ borderColor: TEAL, color: TEAL_DEEP }}>Ask a question</button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <aside aria-labelledby="timings" className="flex flex-col gap-3 rounded-2xl border border-[#D6E4E7] bg-white p-5">
              <h2 id="timings" className="text-xl font-bold">Clinic timings</h2>
              <table className="w-full text-[15px] tabular-nums">
                <tbody>
                  {[
                    { d: "Monday – Saturday (morning)", t: "9:00 am – 1:00 pm", sun: false },
                    { d: "Monday – Saturday (evening)", t: "5:00 pm – 9:00 pm", sun: false },
                    { d: "Sunday", t: "10:00 am – 1:00 pm", sun: true },
                  ].map((r) => {
                    const today = now ? (now.day === 0) === r.sun : false;
                    return (
                      <tr key={r.d} className="border-b border-[#D6E4E7]" style={today ? { color: TEAL_DEEP } : undefined}>
                        <td className="py-2.5">{r.d}{today && <span className="ml-2 rounded-full px-2 py-0.5 text-xs font-bold" style={{ background: MINT }}>Today</span>}</td>
                        <td className="py-2.5 text-right font-bold">{r.t}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="flex justify-between rounded-xl px-4 py-3 font-bold" style={{ background: MINT }}>
                <span>Consultation fee</span><span>₹300</span>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <section id="services" className="section scroll-mt-20 bg-white">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold sm:text-4xl">What we treat</h2>
          <p className="mb-7 mt-1 text-[#47636B]">Most check-ups take 15 minutes. Basic tests are done at the clinic.</p>
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((x) => (
              <StaggerItem key={x.t} className="rounded-2xl border border-[#D6E4E7] bg-white p-5 transition-shadow hover:shadow-lift">
                <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: MINT }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={TEAL} strokeWidth="2" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4" /></svg>
                </span>
                <h3 className="text-lg font-bold">{x.t}</h3>
                <p className="text-[15px] text-[#47636B]">{x.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="doctor" className="section scroll-mt-20 text-white" style={{ background: TEAL_DEEP }}>
        <Reveal className="wrap grid items-center gap-7 sm:grid-cols-[auto_1fr]">
          <div aria-hidden className="flex h-28 w-28 items-center justify-center rounded-full text-4xl font-extrabold" style={{ background: TEAL }}>AM</div>
          <div>
            <h2 className="text-3xl font-extrabold">Dr. Ananya Mehta</h2>
            <p className="mt-1 text-[#CBE5E9]">MBBS, MD (General Medicine). 12 years of experience as a family physician.</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {["Hindi", "English", "Rajasthani"].map((l) => (
                <li key={l} className="rounded-full px-3 py-1 text-sm font-semibold" style={{ background: TEAL }}>{l}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section id="appointment" className="section scroll-mt-20">
        <div className="wrap grid items-start gap-9 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Book a time slot</h2>
            <p className="mt-2 text-[#47636B]">Choose a day and time. Your request opens in WhatsApp, and the clinic confirms your slot.</p>
          </Reveal>
          <form
            noValidate
            className="grid gap-4 rounded-2xl border border-[#D6E4E7] bg-white p-5 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!pname.trim()) {
                setResult("noname");
                nameRef.current?.focus();
              } else if (!slot) setResult("noslot");
              else setResult("ok");
            }}
          >
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold">Patient name</label>
              <input id="c-name" ref={nameRef} className="input" autoComplete="name" placeholder="e.g. Sunita Sharma" value={pname}
                aria-invalid={result === "noname"} onChange={(e) => { setPname(e.target.value); setResult(null); }} />
            </div>
            <div>
              <label htmlFor="c-age" className="mb-1.5 block text-sm font-bold">Age</label>
              <input id="c-age" className="input" type="number" min={0} max={120} inputMode="numeric" placeholder="e.g. 45" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div>
              <label htmlFor="c-day" className="mb-1.5 block text-sm font-bold">Day</label>
              <input id="c-day" className="input" type="date" min={now?.iso} value={day} onChange={(e) => { setDay(e.target.value); setResult(null); }} />
            </div>
            <div>
              <label htmlFor="c-reason" className="mb-1.5 block text-sm font-bold">Reason</label>
              <select id="c-reason" className="input" value={reason} onChange={(e) => setReason(e.target.value)}>
                {["Fever / cold", "BP / sugar check", "Child check-up", "Health check-up", "Other"].map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <span id="slot-label" className="mb-1.5 block text-sm font-bold">Time {day && <span className="font-normal text-[#47636B]">· {niceDate(day)}</span>}</span>
              <div role="group" aria-labelledby="slot-label" className="flex flex-wrap gap-2">
                {daySlots.map((s) => {
                  const disabled = slotDisabled(s.h);
                  const picked = slot === s.label;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      disabled={disabled}
                      aria-pressed={picked}
                      onClick={() => { setSlot(s.label); setResult(null); }}
                      className={`min-h-10 rounded-[10px] border px-3.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                        picked ? "border-[#0B6E7F] bg-[#0B6E7F] text-white" : "border-[#BFD3D8] bg-white hover:border-[#0B6E7F]"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <button type="submit" className="btn rounded-xl text-white sm:col-span-2" style={{ background: CORAL }}>Request appointment on WhatsApp</button>
            {result && (
              <div role={result === "ok" ? "status" : "alert"} className="flex flex-col gap-3 rounded-xl p-4 text-[15px] sm:col-span-2" style={{ background: MINT }}>
                {result === "noname" && <b className="text-red-800">Please enter the patient name.</b>}
                {result === "noslot" && <b className="text-red-800">Please choose a time slot.</b>}
                {result === "ok" && (
                  <>
                    <span><b>{pname.trim()}</b>, {niceDate(day)} at {slot}</span>
                    <a className="btn btn-whatsapp w-fit rounded-xl" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${WA}?text=${encodeURIComponent(waMsg)}`}>Send on WhatsApp</a>
                    <span className="text-sm text-[#47636B]">On a real site this goes to the clinic&apos;s own WhatsApp number.</span>
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-[#D6E4E7] bg-white py-6 text-sm text-[#47636B]">
        <div className="wrap">CareWell Family Clinic · [Clinic address], Jaipur · [Clinic phone]</div>
      </footer>

      {/* -------- Chat assistant -------- */}
      <button
        ref={chatBtnRef}
        type="button"
        aria-expanded={chatOpen}
        aria-controls="clinic-chat"
        onClick={() => (chatOpen ? closeChat() : openChat())}
        className="fixed bottom-[calc(18px+env(safe-area-inset-bottom))] right-[calc(18px+env(safe-area-inset-right))] z-50 inline-flex min-h-14 items-center gap-2.5 rounded-full px-5 font-extrabold text-white shadow-lift"
        style={{ background: TEAL }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></svg>
        {chatOpen ? "Close" : "Ask CareWell"}
      </button>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            id="clinic-chat"
            role="dialog"
            aria-label="CareWell clinic assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onKeyDown={(e) => e.key === "Escape" && closeChat()}
            className="fixed bottom-[calc(86px+env(safe-area-inset-bottom))] right-[calc(18px+env(safe-area-inset-right))] z-50 flex h-[min(480px,calc(100dvh-140px))] w-[min(360px,calc(100vw-36px))] flex-col overflow-hidden rounded-2xl border border-[#D6E4E7] bg-white shadow-lift"
          >
            <div className="flex items-center justify-between px-4 py-3 text-white" style={{ background: TEAL }}>
              <div>
                <b className="block">CareWell Assistant</b>
                <small className="opacity-85">Replies instantly, day and night</small>
              </div>
              <button type="button" onClick={closeChat} aria-label="Close chat" className="flex h-11 w-11 items-center justify-center rounded-full text-2xl hover:bg-white/10">×</button>
            </div>
            <div ref={msgsRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-[#F3F8F9] p-3.5" aria-live="polite">
              {msgs.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2.5 text-sm leading-normal ${
                    m.who === "bot" ? "self-start border border-[#D6E4E7] bg-white" : "self-end text-white"
                  }`}
                  style={m.who === "me" ? { background: TEAL } : undefined}
                >
                  {m.text}
                </div>
              ))}
              {botTyping && (
                <div className="flex gap-1 self-start rounded-2xl border border-[#D6E4E7] bg-white px-3 py-3" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-black/50" style={{ animationDelay: `${d * 0.15}s` }} />)}
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 bg-white px-3 pt-2.5">
              {["Timings", "Fees", "Book appointment", "Lab tests", "Address"].map((q) => (
                <button key={q} type="button" onClick={() => ask(q)} className="min-h-8 rounded-full border px-3 text-[13px] font-semibold" style={{ borderColor: TEAL, color: TEAL_DEEP }}>
                  {q}
                </button>
              ))}
            </div>
            <form
              className="flex gap-2 bg-white p-3"
              onSubmit={(e) => {
                e.preventDefault();
                const q = input.trim();
                if (!q) return;
                setInput("");
                ask(q);
              }}
            >
              <label htmlFor="chat-in" className="sr-only">Type your question</label>
              <input id="chat-in" ref={inputRef} className="input min-h-11" placeholder="Type your question…" autoComplete="off" value={input} onChange={(e) => setInput(e.target.value)} />
              <button type="submit" aria-label="Send" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-white" style={{ background: CORAL }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
