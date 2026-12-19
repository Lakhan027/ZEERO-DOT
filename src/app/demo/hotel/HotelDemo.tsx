"use client";

/**
 * Sample hotel website: rooms, restaurant menu, and a booking form that
 * works out the total price and sends the booking on WhatsApp.
 */
import { useEffect, useMemo, useState } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const WA = "919680841772"; // On a real site: the hotel's own WhatsApp number
const TEAL = "#0F3D3E";
const SAFFRON = "#E39B2D";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

const rooms = [
  { name: "Standard Room", price: 1800, bg: "#2F6F6E", points: ["Double bed, sleeps 2", "Courtyard view"] },
  { name: "Deluxe Jharokha", price: 2900, bg: TEAL, points: ["King bed, sleeps 2 + child", "Window seat over the old city"] },
  { name: "Family Suite", price: 4500, bg: "#9A5B0C", points: ["2 rooms, sleeps 4", "Private sitting area"] },
];

const menu = [
  { name: "Rajasthani Thali", note: "Dal baati churma, gatte ki sabzi, ker sangri, roti", price: 450 },
  { name: "Pyaaz Kachori & Chai", note: "Breakfast favourite", price: 120 },
  { name: "Laal Maas style Paneer", note: "Smoky red chilli gravy", price: 320 },
  { name: "Ghewar", note: "Seasonal sweet", price: 150 },
];

const amenities = ["Free Wi-Fi", "Breakfast included", "Free parking", "Airport pickup", "24×7 front desk", "City tours"];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
/** yyyy-mm-dd in the visitor's local time zone */
const isoLocal = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const nicedate = (iso: string) =>
  iso ? new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";

function BedIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 14h18M6 10V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3M3 18v2M21 18v2" />
    </svg>
  );
}

export function HotelDemo() {
  const [today, setToday] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [room, setRoom] = useState(1);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [showResult, setShowResult] = useState(false);

  // Set default dates in the browser (tomorrow → 2 nights).
  useEffect(() => {
    const t = new Date();
    setToday(isoLocal(t));
    setCheckin(isoLocal(addDays(t, 1)));
    setCheckout(isoLocal(addDays(t, 3)));
  }, []);

  const nights = useMemo(() => {
    if (!checkin || !checkout) return 0;
    return Math.round((new Date(checkout + "T00:00:00").getTime() - new Date(checkin + "T00:00:00").getTime()) / 86400000);
  }, [checkin, checkout]);

  const r = rooms[room];
  const total = nights > 0 ? nights * r.price : 0;
  const message = [
    "Booking request (demo site)",
    `Name: ${name.trim() || "Guest"}`,
    `Room: ${r.name}`,
    `Check-in: ${nicedate(checkin)}`,
    `Check-out: ${nicedate(checkout)}`,
    `Guests: ${guests}`,
    `Nights: ${nights}`,
    `Total: ${inr(total)}`,
  ].join("\n");

  return (
    <div className="bg-[#F6F5F1] text-[#16302F]">
      {/* Header */}
      <header className="sticky top-0 z-40 text-white" style={{ background: TEAL }}>
        <div className="wrap flex items-center justify-between gap-4 py-3.5">
          <span className="text-[26px] font-bold tracking-wide" style={display}>Sunrise Haveli</span>
          <nav aria-label="Hotel" className="hidden gap-6 text-[15px] font-semibold md:flex">
            {[["#rooms", "Rooms"], ["#food", "Restaurant"], ["#book", "Book"], ["#find", "Contact"]].map(([h, l]) => (
              <a key={h} href={h} className="opacity-90 hover:underline hover:opacity-100">{l}</a>
            ))}
          </nav>
          <a href="#book" className="btn btn-sm font-extrabold text-[#2B1A02]" style={{ background: SAFFRON }}>Book a room</a>
        </div>
      </header>

      {/* Hero */}
      <section className="overflow-hidden pb-16 pt-12 text-white" style={{ background: TEAL }}>
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="text-[13px] font-extrabold uppercase tracking-[0.15em]" style={{ color: SAFFRON }}>Heritage stay · Old City, Jaipur</span>
            <h1 className="mt-2 text-5xl font-bold leading-[1.05] sm:text-6xl" style={display}>Wake up to Jaipur from a 100-year-old haveli</h1>
            <p className="mt-4 max-w-xl text-lg text-[#D3E2E0]">
              Clean, comfortable rooms, a pure-veg rooftop restaurant and a 5-minute walk to Hawa Mahal. Book directly on WhatsApp and get the best price.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#book" className="btn font-extrabold text-[#2B1A02]" style={{ background: SAFFRON }}>Check prices &amp; book</a>
              <a href="#rooms" className="btn btn-outline-light">See rooms</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-8 text-sm text-[#D3E2E0]">
              {[["18", "rooms"], ["24×7", "front desk"], ["Free", "Wi-Fi & parking"]].map(([b, t]) => (
                <div key={t}><b className="block text-2xl text-white" style={display}>{b}</b>{t}</div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <svg viewBox="0 0 400 420" role="img" aria-label="Illustration of a haveli arch with a rising sun" className="mx-auto h-auto w-full max-w-[360px]">
              <rect width="400" height="420" rx="24" fill="#164E4F" />
              <path d="M60 420V200a140 140 0 0 1 280 0v220Z" fill={SAFFRON} />
              <path d="M90 420V205a110 110 0 0 1 220 0v215Z" fill="#F6C977" />
              <circle cx="200" cy="250" r="56" fill="#FFF1D6" />
              <rect x="90" y="330" width="220" height="90" fill={TEAL} />
              <g fill="#164E4F"><rect x="110" y="345" width="30" height="75" rx="15" /><rect x="185" y="345" width="30" height="75" rx="15" /><rect x="260" y="345" width="30" height="75" rx="15" /></g>
              <g fill={SAFFRON}><circle cx="60" cy="200" r="10" /><circle cx="340" cy="200" r="10" /><circle cx="200" cy="60" r="10" /></g>
            </svg>
          </Reveal>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="section scroll-mt-28">
        <div className="wrap">
          <span className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#7A4B07]">Rooms</span>
          <h2 className="text-4xl font-bold sm:text-5xl" style={display}>Pick your room</h2>
          <p className="mb-8 mt-1 text-[#4A5E5C]">All rooms have AC, hot water, TV and daily housekeeping. Prices are per night, including breakfast.</p>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {rooms.map((rm, i) => (
              <StaggerItem as="article" key={rm.name} className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E0D8] bg-white transition-shadow hover:shadow-lift">
                <div className="flex h-36 items-end p-4" style={{ background: rm.bg }}><BedIcon /></div>
                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <h3 className="text-3xl font-bold" style={display}>{rm.name}</h3>
                  <ul className="list-disc pl-5 text-[15px] text-[#4A5E5C]">{rm.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="mt-auto flex items-baseline justify-between border-t border-[#E2E0D8] pt-3">
                    <span><b className="text-2xl tabular-nums">{inr(rm.price)}</b> <span className="text-sm text-[#4A5E5C]">per night</span></span>
                    <a href="#book" onClick={() => setRoom(i)} className="text-sm font-bold underline" style={{ color: TEAL }}>Book this</a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Food */}
      <section id="food" className="section scroll-mt-28 bg-white">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <Reveal>
            <span className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#7A4B07]">Rooftop restaurant</span>
            <h2 className="text-4xl font-bold sm:text-5xl" style={display}>Rajasthani thali with a fort view</h2>
            <p className="mb-4 mt-1 text-[#4A5E5C]">Open 7 am to 10:30 pm, for guests and walk-in visitors.</p>
            <ul>
              {menu.map((m) => (
                <li key={m.name} className="flex justify-between gap-4 border-b border-dashed border-[#E2E0D8] py-3.5">
                  <div>
                    <span className="relative mr-2 inline-block h-3 w-3 rounded-sm border-2 border-green-700 align-[-1px]" aria-label="Veg">
                      <span className="absolute inset-[2px] rounded-full bg-green-700" />
                    </span>
                    <b>{m.name}</b>
                    <small className="block text-sm text-[#4A5E5C]">{m.note}</small>
                  </div>
                  <b className="whitespace-nowrap tabular-nums">{inr(m.price)}</b>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 self-start rounded-2xl bg-[#F6F5F1] p-6">
            <h3 className="text-3xl font-bold" style={display}>Included with every stay</h3>
            <ul className="grid gap-3 font-semibold sm:grid-cols-2">
              {amenities.map((a) => (
                <li key={a} className="flex items-center gap-2.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={TEAL} strokeWidth="3" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="section scroll-mt-28">
        <div className="wrap grid items-start gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-[#7A4B07]">Book direct</span>
            <h2 className="text-4xl font-bold sm:text-5xl" style={display}>Book in 1 minute on WhatsApp</h2>
            <p className="mt-2 text-[#4A5E5C]">Fill your dates, tap the button, and your booking request opens in WhatsApp. Our team confirms within 15 minutes.</p>
          </Reveal>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setShowResult(true);
            }}
            className="grid gap-4 rounded-2xl border border-[#E2E0D8] bg-white p-6 sm:grid-cols-2"
          >
            <div>
              <label htmlFor="h-in" className="mb-1.5 block text-sm font-bold">Check-in</label>
              <input id="h-in" type="date" className="input" min={today} value={checkin}
                onChange={(e) => { setCheckin(e.target.value); setShowResult(false); }} required />
            </div>
            <div>
              <label htmlFor="h-out" className="mb-1.5 block text-sm font-bold">Check-out</label>
              <input id="h-out" type="date" className="input" min={checkin || today} value={checkout}
                onChange={(e) => { setCheckout(e.target.value); setShowResult(false); }} required />
            </div>
            <div>
              <label htmlFor="h-room" className="mb-1.5 block text-sm font-bold">Room</label>
              <select id="h-room" className="input" value={room} onChange={(e) => { setRoom(Number(e.target.value)); setShowResult(false); }}>
                {rooms.map((rm, i) => <option key={rm.name} value={i}>{rm.name} · {inr(rm.price)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="h-guests" className="mb-1.5 block text-sm font-bold">Guests</label>
              <select id="h-guests" className="input" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                {[1, 2, 3, 4].map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="h-name" className="mb-1.5 block text-sm font-bold">Your name</label>
              <input id="h-name" className="input" autoComplete="name" placeholder="e.g. Rahul Verma" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            {/* Live price */}
            <div className="flex items-center justify-between rounded-xl bg-[#ECF3F2] px-4 py-3 sm:col-span-2" aria-live="polite">
              <span className="text-sm">{nights > 0 ? `${nights} night${nights > 1 ? "s" : ""} × ${inr(r.price)}` : "Choose your dates"}</span>
              <b className="text-xl tabular-nums">{nights > 0 ? inr(total) : "-"}</b>
            </div>

            <button type="submit" className="btn font-extrabold text-[#2B1A02] sm:col-span-2" style={{ background: SAFFRON }}>
              Get price &amp; book on WhatsApp
            </button>

            {showResult && (
              <div role="status" className="flex flex-col gap-3 rounded-xl bg-[#ECF3F2] p-4 text-sm sm:col-span-2">
                {nights > 0 ? (
                  <>
                    <b className="text-base">{nights} night{nights > 1 ? "s" : ""} × {inr(r.price)} = {inr(total)}</b>
                    <a className="btn btn-whatsapp w-fit" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${WA}?text=${encodeURIComponent(message)}`}>
                      Send booking on WhatsApp
                    </a>
                    <span className="text-[#4A5E5C]">On a real site this goes to the hotel&apos;s own WhatsApp number.</span>
                  </>
                ) : (
                  <span className="font-semibold text-red-800">Please choose a check-out date after your check-in date.</span>
                )}
              </div>
            )}
          </form>
        </div>
      </section>

      <section id="find" className="section scroll-mt-28 bg-white">
        <div className="wrap">
          <h2 className="mb-4 text-4xl font-bold" style={display}>Find us</h2>
          <dl className="grid gap-2 text-base sm:grid-cols-[auto_1fr] sm:gap-x-6">
            <dt className="font-bold">Address</dt><dd>[Hotel address], Old City, Jaipur, Rajasthan</dd>
            <dt className="font-bold">Phone / WhatsApp</dt><dd>[Hotel number]</dd>
            <dt className="font-bold">Timings</dt><dd>Check-in 12 noon · Check-out 11 am</dd>
          </dl>
        </div>
      </section>
      <footer className="py-6 text-sm text-[#D3E2E0]" style={{ background: TEAL }}>
        <div className="wrap">© Sunrise Haveli, Jaipur</div>
      </footer>
    </div>
  );
}
