"use client";

/** Clothing showroom: product grid with filters, sizes, wishlist, a bag with free-delivery progress and a festival discount. */
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Demo } from "@/content/demos";
import { Chips, EnquiryForm, display, inr, themeVars } from "./shared";

type Product = { id: string; name: string; group: "Women" | "Men" | "Kids"; price: number; was: number; from: string; to: string; tag?: string };

const PRODUCTS: Product[] = [
  { id: "p1", name: "Jaipuri Cotton Kurta Set", group: "Women", price: 1499, was: 1999, from: "#F9A8D4", to: "#BE185D", tag: "Bestseller" },
  { id: "p2", name: "Bandhani Dupatta", group: "Women", price: 799, was: 999, from: "#FCA5A5", to: "#B91C1C" },
  { id: "p3", name: "Block Print Saree", group: "Women", price: 2299, was: 2899, from: "#FDE68A", to: "#B45309", tag: "New" },
  { id: "p4", name: "Bridal Lehenga Choli", group: "Women", price: 5999, was: 7999, from: "#F0ABFC", to: "#7E22CE" },
  { id: "p5", name: "Leheriya Stole", group: "Women", price: 599, was: 799, from: "#A5F3FC", to: "#0E7490" },
  { id: "p6", name: "Nehru Jacket", group: "Men", price: 2499, was: 3199, from: "#C7D2FE", to: "#3730A3", tag: "New" },
  { id: "p7", name: "Cotton Kurta Pajama", group: "Men", price: 1299, was: 1699, from: "#BBF7D0", to: "#15803D" },
  { id: "p8", name: "Jodhpuri Bandhgala", group: "Men", price: 4999, was: 6499, from: "#E2E8F0", to: "#334155" },
  { id: "p9", name: "Kids Ethnic Set", group: "Kids", price: 999, was: 1299, from: "#FED7AA", to: "#C2410C", tag: "Bestseller" },
  { id: "p10", name: "Kids Lehenga", group: "Kids", price: 1199, was: 1599, from: "#FBCFE8", to: "#9D174D" },
];

const SIZES = ["S", "M", "L", "XL"] as const;
const FREE_FROM = 2000;
const FESTIVE_FROM = 3000;

export function ShopDemo({ demo }: { demo: Demo }) {
  const head = display(demo);
  const [group, setGroup] = useState<"All" | Product["group"]>("All");
  const [sort, setSort] = useState<"popular" | "low" | "high">("popular");
  const [size, setSize] = useState<Record<string, string>>({});
  const [wish, setWish] = useState<Set<string>>(new Set());
  const [bag, setBag] = useState<{ id: string; size: string; n: number }[]>([]);
  const [pay, setPay] = useState<"Cash on delivery" | "UPI on delivery">("Cash on delivery");

  const shown = useMemo(() => {
    const l = PRODUCTS.filter((p) => group === "All" || p.group === group);
    if (sort === "low") return [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [group, sort]);

  const add = (p: Product) => {
    const s = size[p.id] ?? "M";
    setBag((b) => (b.some((x) => x.id === p.id && x.size === s) ? b.map((x) => (x.id === p.id && x.size === s ? { ...x, n: x.n + 1 } : x)) : [...b, { id: p.id, size: s, n: 1 }]));
  };
  const change = (i: number, d: number) => setBag((b) => b.map((x, j) => (j === i ? { ...x, n: x.n + d } : x)).filter((x) => x.n > 0));
  const toggleWish = (id: string) => setWish((w) => { const n = new Set(w); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const items = bag.map((b) => ({ ...b, p: PRODUCTS.find((p) => p.id === b.id)! }));
  const count = items.reduce((s, i) => s + i.n, 0);
  const subtotal = items.reduce((s, i) => s + i.n * i.p.price, 0);
  const discount = subtotal >= FESTIVE_FROM ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal === 0 || subtotal >= FREE_FROM ? 0 : 99;
  const total = subtotal - discount + delivery;
  const progress = Math.min(100, Math.round((subtotal / FREE_FROM) * 100));

  return (
    <div style={themeVars(demo)} className="bg-[var(--soft)] text-[var(--ink)]">
      {/* Offer strip */}
      <div className="overflow-hidden bg-[var(--acc)] py-2 text-[13px] font-extrabold uppercase tracking-wider text-[var(--on)]">
        <div className="wrap flex justify-center gap-x-8 gap-y-1 text-center max-sm:flex-col">
          <span>Festival offer: 10% off on orders above {inr(FESTIVE_FROM)}</span>
          <span className="max-sm:hidden">Free delivery above {inr(FREE_FROM)}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <span className="text-2xl font-bold text-[var(--bg)]" style={head}>{demo.name}</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--soft)] px-3 text-sm font-bold" aria-label={`${wish.size} in wishlist`}><Icon name="heart" size={16} /> {wish.size}</span>
            <a href="#bag" className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--bg)] px-4 text-sm font-bold text-white"><Icon name="shop" size={16} /> Bag ({count})</a>
          </div>
        </div>
      </header>

      {/* Hero: split banner */}
      <section className="wrap grid gap-4 py-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative overflow-hidden rounded-3xl p-8 text-white sm:p-12" style={{ background: "linear-gradient(120deg, var(--bg), #9D174D)" }}>
          <span className="text-[13px] font-extrabold uppercase tracking-[0.2em] text-[var(--acc)]">Wedding season collection</span>
          <h1 className="mt-3 max-w-md text-[2.2rem] font-bold leading-[1.1] sm:text-5xl" style={head}>Jaipur&apos;s colours, stitched for you</h1>
          <p className="mt-3 max-w-md text-white/85">Bandhani, block print and leheriya. Pick your size, add to bag and send the order on WhatsApp.</p>
          <a href="#shop" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-[var(--bg)]">Shop now <Icon name="arrow" size={18} /></a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {(["Women", "Men", "Kids", "Offers"] as const).map((c, i) => (
            <button key={c} type="button" onClick={() => { if (c !== "Offers") setGroup(c); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }} className="flex min-h-[110px] flex-col justify-end rounded-2xl p-4 text-left text-white shadow-sm transition-transform hover:-translate-y-1" style={{ background: `linear-gradient(135deg, ${PRODUCTS[i * 2]?.from ?? "#FB7185"}, ${PRODUCTS[i * 2]?.to ?? "#9F1239"})` }}>
              <b className="text-lg" style={head}>{c === "Offers" ? "Up to 25% off" : c}</b>
              <span className="text-xs opacity-90">{c === "Offers" ? "Festival deals" : "Shop all"}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="shop" className="wrap scroll-mt-16 py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Chips label="Category" options={(["All", "Women", "Men", "Kids"] as const).map((c) => ({ value: c, label: c }))} value={group} onChange={setGroup} />
          <label className="flex items-center gap-2 text-sm font-bold">Sort
            <select className="input !min-h-10 !w-auto" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="popular">Popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((p) => (
            <li key={p.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative flex aspect-[4/5] items-end p-3" style={{ background: `linear-gradient(160deg, ${p.from}, ${p.to})` }}>
                {p.tag && <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[var(--bg)]">{p.tag}</span>}
                <button type="button" aria-pressed={wish.has(p.id)} aria-label={`${wish.has(p.id) ? "Remove" : "Save"} ${p.name} ${wish.has(p.id) ? "from" : "to"} wishlist`} onClick={() => toggleWish(p.id)} className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ${wish.has(p.id) ? "text-red-600" : "text-gray-500"}`}>
                  <Icon name="heart" size={18} className={wish.has(p.id) ? "fill-current" : ""} />
                </button>
                <span className="text-xs font-bold uppercase tracking-widest text-white/90">{p.group}</span>
              </div>
              <div className="p-3">
                <b className="block text-[15px] leading-snug">{p.name}</b>
                <div className="mt-1 flex items-baseline gap-2"><b className="tabular-nums">{inr(p.price)}</b><s className="text-sm opacity-50">{inr(p.was)}</s><span className="text-xs font-bold text-green-700">{Math.round((1 - p.price / p.was) * 100)}% off</span></div>
                <div className="mt-2 flex gap-1.5" role="group" aria-label={`Size for ${p.name}`}>
                  {SIZES.map((s) => (
                    <button key={s} type="button" aria-pressed={(size[p.id] ?? "M") === s} onClick={() => setSize((z) => ({ ...z, [p.id]: s }))} className={`h-9 min-w-9 rounded-md text-sm font-bold ring-1 ${(size[p.id] ?? "M") === s ? "bg-[var(--bg)] text-white ring-[var(--bg)]" : "ring-black/20"}`}>{s}</button>
                  ))}
                </div>
                <button type="button" onClick={() => add(p)} className="mt-3 min-h-11 w-full rounded-xl bg-[var(--acc)] font-bold text-[var(--on)] hover:brightness-105">Add to bag</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Bag */}
      <section id="bag" className="scroll-mt-16 bg-white py-12">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold" style={head}>Your bag</h2>
            <div className="mt-4 rounded-2xl bg-[var(--soft)] p-4">
              <p className="text-sm font-bold">{subtotal >= FREE_FROM ? "You have free delivery!" : `Add ${inr(FREE_FROM - subtotal)} more for free delivery`}</p>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-black/10"><div className="h-full rounded-full bg-[var(--acc)] transition-all" style={{ width: `${progress}%` }} /></div>
            </div>
            <ul className="mt-4 divide-y divide-black/10">
              {items.length === 0 && <li className="py-4 opacity-70">Your bag is empty. Add something you like.</li>}
              {items.map((it, i) => (
                <li key={it.id + it.size} className="flex items-center gap-3 py-3">
                  <span className="h-14 w-14 shrink-0 rounded-xl" style={{ background: `linear-gradient(160deg, ${it.p.from}, ${it.p.to})` }} />
                  <div className="min-w-0 flex-1"><b className="block truncate">{it.p.name}</b><span className="text-sm opacity-70">Size {it.size} · {inr(it.p.price)}</span></div>
                  <div className="flex items-center gap-1">
                    <button type="button" aria-label={`Remove one ${it.p.name}`} onClick={() => change(i, -1)} className="h-10 w-10 rounded-full border border-black/20 text-lg font-bold">−</button>
                    <output className="w-6 text-center font-bold">{it.n}</output>
                    <button type="button" aria-label={`Add one ${it.p.name}`} onClick={() => change(i, 1)} className="h-10 w-10 rounded-full bg-[var(--acc)] text-lg font-bold text-[var(--on)]">+</button>
                  </div>
                </li>
              ))}
            </ul>
            {count > 0 && (
              <dl className="mt-3 space-y-1 text-[15px]">
                <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{inr(subtotal)}</dd></div>
                {discount > 0 && <div className="flex justify-between text-green-700"><dt>Festival discount (10%)</dt><dd className="tabular-nums">− {inr(discount)}</dd></div>}
                <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery === 0 ? "Free" : inr(delivery)}</dd></div>
                <div className="flex justify-between border-t border-black/10 pt-2 text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{inr(total)}</dd></div>
              </dl>
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold" style={head}>Checkout</h2>
            <Chips className="my-4" label="Payment" options={(["Cash on delivery", "UPI on delivery"] as const).map((m) => ({ value: m, label: m }))} value={pay} onChange={setPay} />
            <EnquiryForm
              subject="Clothing order"
              className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
              fields={[{ id: "address", label: "Delivery address", type: "textarea", placeholder: "House no., street, area" }, { id: "pin", label: "Pincode", type: "text", placeholder: "302001" }]}
              lines={["Payment: " + pay, "Bag:", ...items.map((i) => `- ${i.n} x ${i.p.name} (size ${i.size}) = ${inr(i.n * i.p.price)}`), discount ? `Festival discount: -${inr(discount)}` : "", `Delivery: ${delivery === 0 ? "Free" : inr(delivery)}`, `Total: ${inr(total)}`, wish.size ? `Saved in wishlist: ${wish.size}` : ""].filter(Boolean)}
              validate={() => (count === 0 ? "Your bag is empty. Please add a product first." : null)}
              button="Place order on WhatsApp"
              buttonClass="rounded-full bg-[var(--bg)] text-white"
            />
          </div>
        </div>
      </section>
      <footer className="bg-[var(--bg)] py-6 text-sm text-white/75"><div className="wrap">© {demo.name} · {demo.place} · Sample website</div></footer>
    </div>
  );
}
