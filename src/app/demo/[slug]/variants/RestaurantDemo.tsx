"use client";

/** Restaurant: category menu with veg filter, quantity buttons, a sticky order bar, and dine-in / takeaway / delivery. */
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, OpenBadge, display, inr, themeVars } from "./shared";

type Dish = { name: string; note: string; price: number; veg: boolean; cat: string };

const CATS = ["Starters", "Mains", "Breads & Rice", "Desserts", "Drinks"] as const;

const MENU: Dish[] = [
  { cat: "Starters", name: "Paneer Tikka", note: "Smoky, char-grilled with mint chutney", price: 260, veg: true },
  { cat: "Starters", name: "Hara Bhara Kebab", note: "Spinach and peas, crisp outside", price: 220, veg: true },
  { cat: "Starters", name: "Chicken Tikka", note: "Overnight marinated, tandoor cooked", price: 320, veg: false },
  { cat: "Mains", name: "Dal Baati Churma", note: "Rajasthani classic with ghee and garlic chutney", price: 340, veg: true },
  { cat: "Mains", name: "Laal Maas", note: "Fiery mutton curry, Mathania chilli", price: 480, veg: false },
  { cat: "Mains", name: "Paneer Butter Masala", note: "Rich tomato-cashew gravy", price: 310, veg: true },
  { cat: "Mains", name: "Butter Chicken", note: "Creamy, mild and buttery", price: 420, veg: false },
  { cat: "Breads & Rice", name: "Butter Naan", note: "Fresh from the tandoor", price: 60, veg: true },
  { cat: "Breads & Rice", name: "Missi Roti", note: "Gram flour and spices", price: 50, veg: true },
  { cat: "Breads & Rice", name: "Veg Biryani", note: "Dum-cooked, with raita", price: 260, veg: true },
  { cat: "Breads & Rice", name: "Chicken Biryani", note: "Long-grain basmati, with raita", price: 340, veg: false },
  { cat: "Desserts", name: "Ghewar", note: "Jaipur's festive sweet, with rabri", price: 150, veg: true },
  { cat: "Desserts", name: "Gulab Jamun (2 pcs)", note: "Served warm", price: 110, veg: true },
  { cat: "Desserts", name: "Kulfi Falooda", note: "Pistachio kulfi, rose syrup", price: 160, veg: true },
  { cat: "Drinks", name: "Masala Chai", note: "Kulhad tea", price: 50, veg: true },
  { cat: "Drinks", name: "Cold Coffee", note: "Thick and chilled", price: 140, veg: true },
  { cat: "Drinks", name: "Mango Lassi", note: "Made with fresh curd", price: 120, veg: true },
];

const SPECIAL = "Dal Baati Churma";

function VegDot({ veg }: { veg: boolean }) {
  return (
    <span aria-label={veg ? "Vegetarian" : "Non-vegetarian"} className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border-2 ${veg ? "border-green-600" : "border-red-600"}`}>
      <span className={`h-2 w-2 rounded-full ${veg ? "bg-green-600" : "bg-red-600"}`} />
    </span>
  );
}

export function RestaurantDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [cat, setCat] = useState<(typeof CATS)[number]>("Starters");
  const [vegOnly, setVegOnly] = useState(false);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [mode, setMode] = useState<"Dine-in" | "Takeaway" | "Delivery">("Dine-in");

  const shown = useMemo(() => MENU.filter((d) => d.cat === cat && (!vegOnly || d.veg)), [cat, vegOnly]);
  const lines = MENU.filter((d) => (qty[d.name] ?? 0) > 0).map((d) => ({ d, n: qty[d.name] }));
  const count = lines.reduce((s, l) => s + l.n, 0);
  const subtotal = lines.reduce((s, l) => s + l.n * l.d.price, 0);
  const fee = mode === "Delivery" && subtotal > 0 && subtotal < 500 ? 40 : 0;
  const total = subtotal + fee;
  const set = (name: string, d: number) => setQty((q) => ({ ...q, [name]: Math.max(0, (q[name] ?? 0) + d) }));
  const special = MENU.find((d) => d.name === SPECIAL)!;

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] pb-24 text-[var(--ink)]">
      {/* Header: centred name, like a printed menu */}
      <header className="bg-[var(--bg)] text-white">
        <div className="wrap flex flex-col items-center gap-1 py-5 text-center">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.3em] text-[var(--acc)]">Since 2014 · {demo.place}</span>
          <span className="text-3xl font-bold sm:text-4xl" style={head}>{demo.name}</span>
          <OpenBadge hours={demo.hours} className="mt-1" />
        </div>
      </header>

      {/* Hero: today's special */}
      <section className="relative overflow-hidden bg-[var(--bg)] pb-14 text-white">
        <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(var(--acc) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="wrap relative grid items-center gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <h1 className="text-[2.2rem] font-bold leading-[1.1] sm:text-5xl" style={head}>Fresh food, hot from our kitchen to your table</h1>
            <p className="mt-4 max-w-lg text-lg text-white/80">Dine in, take away, or get it delivered across Malviya Nagar and nearby areas. Order here and send it on WhatsApp.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#menu" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--acc)] px-6 font-bold text-[var(--on)]">See the menu <Icon name="arrow" size={18} /></a>
              <a href="#order" className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/40 px-6 font-bold">Your order{count > 0 ? ` (${count})` : ""}</a>
            </div>
          </div>
          <div className="rounded-[28px] bg-[var(--soft)] p-6 text-[var(--ink)] shadow-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--acc)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[var(--on)]"><Icon name="star" size={14} /> Chef&apos;s special today</span>
            <h2 className="mt-3 text-2xl font-bold" style={head}>{special.name}</h2>
            <p className="mt-1 text-sm opacity-75">{special.note}</p>
            <div className="mt-4 flex items-center justify-between">
              <b className="text-2xl tabular-nums">{inr(special.price)}</b>
              <button type="button" onClick={() => set(special.name, 1)} className="min-h-11 rounded-full bg-[var(--bg)] px-5 font-bold text-white">Add to order</button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-4 py-12">
        <div className="wrap">
          <div className="sticky top-0 z-30 -mx-4 mb-6 flex flex-wrap items-center justify-between gap-3 bg-[var(--soft)]/95 px-4 py-3 backdrop-blur">
            <Chips label="Menu section" options={CATS.map((c) => ({ value: c, label: c }))} value={cat} onChange={setCat} activeClass="bg-[var(--acc)] text-[var(--on)]" />
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold">
              <input type="checkbox" className="h-5 w-5 accent-green-600" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
              <VegDot veg /> Veg only
            </label>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {shown.map((d) => (
              <li key={d.name} className="flex items-start gap-3 border-b border-dashed border-black/20 py-4">
                <VegDot veg={d.veg} />
                <div className="min-w-0 flex-1">
                  <b className="block text-[17px]" style={head}>{d.name}</b>
                  <span className="text-sm opacity-70">{d.note}</span>
                  <b className="mt-1 block tabular-nums">{inr(d.price)}</b>
                </div>
                {(qty[d.name] ?? 0) === 0 ? (
                  <button type="button" onClick={() => set(d.name, 1)} className="min-h-11 shrink-0 rounded-lg border-2 border-[var(--bg)] px-5 text-sm font-extrabold uppercase tracking-wide text-[var(--bg)] hover:bg-[var(--bg)] hover:text-white">Add</button>
                ) : (
                  <div className="flex shrink-0 items-center overflow-hidden rounded-lg bg-[var(--bg)] text-white" role="group" aria-label={`Quantity of ${d.name}`}>
                    <button type="button" aria-label={`Remove one ${d.name}`} onClick={() => set(d.name, -1)} className="h-11 w-11 text-xl font-bold">−</button>
                    <output className="w-6 text-center font-bold tabular-nums">{qty[d.name]}</output>
                    <button type="button" aria-label={`Add one ${d.name}`} onClick={() => set(d.name, 1)} className="h-11 w-11 text-xl font-bold">+</button>
                  </div>
                )}
              </li>
            ))}
            {shown.length === 0 && <li className="py-6 opacity-70">No veg dishes in this section yet.</li>}
          </ul>
        </div>
      </section>

      {/* Order */}
      <section id="order" className="scroll-mt-4 bg-white py-12">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold" style={head}>Your order</h2>
            <Chips className="mt-4" label="How do you want it?" options={(["Dine-in", "Takeaway", "Delivery"] as const).map((m) => ({ value: m, label: m }))} value={mode} onChange={setMode} />
            <ul className="mt-5 divide-y divide-black/10 rounded-2xl bg-[var(--soft)] px-4 text-[15px]">
              {lines.length === 0 && <li className="py-4 opacity-70">Nothing added yet. Pick dishes from the menu above.</li>}
              {lines.map((l) => (
                <li key={l.d.name} className="flex justify-between gap-3 py-3"><span>{l.n} × {l.d.name}</span><b className="tabular-nums">{inr(l.n * l.d.price)}</b></li>
              ))}
              {fee > 0 && <li className="flex justify-between py-3 opacity-80"><span>Delivery fee (orders under ₹500)</span><b>{inr(fee)}</b></li>}
              {lines.length > 0 && <li className="flex justify-between py-3 text-lg"><span>Total</span><b className="tabular-nums">{inr(total)}</b></li>}
            </ul>
          </div>
          <EnquiryForm
            id="enquire"
            subject={`${mode} order`}
            className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
            fields={
              mode === "Dine-in"
                ? [{ id: "table", label: "How many people?", type: "select", options: ["1 person", "2 people", "3 to 4 people", "5 to 8 people", "9 or more"] }, { id: "time", label: "Arrival time", type: "text", placeholder: "e.g. Today 8:30 pm" }]
                : mode === "Takeaway"
                  ? [{ id: "pickup", label: "Pick-up time", type: "text", placeholder: "e.g. 7:45 pm" }]
                  : [{ id: "address", label: "Delivery address", type: "textarea", placeholder: "House no., street, landmark" }]
            }
            lines={["Order type: " + mode, "Order:", ...lines.map((l) => `- ${l.n} x ${l.d.name} = ${inr(l.n * l.d.price)}`), `Total: ${inr(total)}`]}
            validate={() => (count === 0 ? "Please add at least one dish first." : null)}
            button={`Send ${mode.toLowerCase()} order on WhatsApp`}
            buttonClass="rounded-xl bg-[var(--bg)] text-white"
          />
        </div>
      </section>

      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website</div></footer>

      {/* Sticky order bar */}
      {count > 0 && (
        <a href="#order" className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl items-center justify-between rounded-2xl bg-[var(--acc)] px-5 py-3.5 font-bold text-[var(--on)] shadow-2xl">
          <span>{count} item{count > 1 ? "s" : ""} · {inr(subtotal)}</span>
          <span className="inline-flex items-center gap-1">View order <Icon name="arrow" size={18} /></span>
        </a>
      )}
    </div>
  );
}
