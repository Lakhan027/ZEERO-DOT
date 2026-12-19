"use client";

/**
 * Small helpers shared by the sample websites (one design per business type).
 * Each demo in this folder has its own layout and its own feature;
 * this file only holds the common pieces: price format, "open now" clock,
 * and the enquiry form that sends the details on WhatsApp.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/Icon";
import { isValidIndianMobile, normalizeIndianPhone } from "@/lib/leadSchema";
import type { Demo, DemoField } from "@/content/demos";

/** On a real site this is the business's own WhatsApp number. */
export const WA = "919680841772";

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function indiaNow() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  return { hour: Number(g("hour")) + Number(g("minute")) / 60, weekday: g("weekday") };
}

/** Current hour (and weekday) in India. null until the page has loaded in the browser. */
export function useIndiaNow() {
  const [now, setNow] = useState<{ hour: number; weekday: string } | null>(null);
  useEffect(() => {
    setNow(indiaNow());
    const t = setInterval(() => setNow(indiaNow()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function useOpen(hours?: Demo["hours"]) {
  const now = useIndiaNow();
  return hours && now ? now.hour >= hours.from && now.hour < hours.to : null;
}

export const themeVars = (d: Demo) =>
  ({ "--bg": d.theme.bg, "--acc": d.theme.accent, "--on": d.theme.onAccent, "--soft": d.theme.soft, "--ink": d.theme.ink }) as CSSProperties;

export const display = (d: Demo): CSSProperties => ({
  fontFamily: d.theme.font === "serif" ? "var(--font-display), Georgia, serif" : "var(--font-body), system-ui, sans-serif",
});

export function OpenBadge({ hours, className = "" }: { hours?: Demo["hours"]; className?: string }) {
  const open = useOpen(hours);
  if (open === null || !hours) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white ${className}`}>
      <span className={`h-2 w-2 rounded-full ${open ? "animate-pulse bg-green-400" : "bg-gray-400"}`} />
      {open ? "Open now" : "Closed now"} · {hours.label}
    </span>
  );
}

/**
 * Enquiry form: name + mobile + a few extra fields. On submit it builds a
 * WhatsApp message from `lines` (what the visitor chose on the page).
 */
export function EnquiryForm({
  subject,
  fields = [],
  lines,
  validate,
  button,
  summary,
  className = "",
  buttonClass = "rounded-full bg-[var(--bg)] text-white",
  id = "enquire",
}: {
  subject: string;
  fields?: DemoField[];
  lines: string[];
  validate?: () => string | null;
  button: string;
  summary?: ReactNode;
  className?: string;
  buttonClass?: string;
  id?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ text: string; link: string } | null>(null);
  const key = lines.join("|");

  // anything the visitor changes on the page makes an old message out of date
  useEffect(() => {
    setSent(null);
    setError(null);
  }, [key]);

  const touch = () => {
    setSent(null);
    setError(null);
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!isValidIndianMobile(phone)) return setError("Please enter a valid 10-digit mobile number.");
    const problem = validate?.();
    if (problem) return setError(problem);
    const out = [`${subject} (demo site)`, `Name: ${name.trim()}`, `Phone: ${normalizeIndianPhone(phone)}`];
    for (const f of fields) {
      const v = (extra[f.id] ?? (f.type === "select" ? f.options?.[0] : "") ?? "").trim();
      if (v) out.push(`${f.label.replace(/\?$/, "")}: ${v}`);
    }
    out.push(...lines);
    const text = out.join("\n");
    setError(null);
    setSent({ text, link: `https://wa.me/${WA}?text=${encodeURIComponent(text)}` });
  }

  const upd = (k: string, v: string) => {
    setExtra((x) => ({ ...x, [k]: v }));
    touch();
  };

  return (
    <form id={id} noValidate onSubmit={submit} className={`grid scroll-mt-24 gap-4 sm:grid-cols-2 ${className}`}>
      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-bold">Your name</label>
        <input id={`${id}-name`} className="input" autoComplete="name" placeholder="e.g. Rahul Verma" value={name} onChange={(e) => { setName(e.target.value); touch(); }} />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className="mb-1.5 block text-sm font-bold">Mobile number</label>
        <input id={`${id}-phone`} className="input" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={18} placeholder="98765 43210" value={phone} onChange={(e) => { setPhone(e.target.value.replace(/[^\d\s+-]/g, "")); touch(); }} />
      </div>
      {fields.map((f) => (
        <div key={f.id} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
          <label htmlFor={`${id}-${f.id}`} className="mb-1.5 block text-sm font-bold">{f.label}</label>
          {f.type === "select" ? (
            <select id={`${id}-${f.id}`} className="input" value={extra[f.id] ?? f.options?.[0] ?? ""} onChange={(e) => upd(f.id, e.target.value)}>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea id={`${id}-${f.id}`} className="input" rows={3} placeholder={f.placeholder} value={extra[f.id] ?? ""} onChange={(e) => upd(f.id, e.target.value)} />
          ) : (
            <input id={`${id}-${f.id}`} className="input" type={f.type} placeholder={f.placeholder} value={extra[f.id] ?? ""} onChange={(e) => upd(f.id, e.target.value)} />
          )}
        </div>
      ))}
      {summary && <div className="rounded-xl bg-[var(--soft)] px-4 py-3 sm:col-span-2" aria-live="polite">{summary}</div>}
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800 sm:col-span-2">{error}</p>}
      <button type="submit" className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 text-[15px] font-bold transition-all hover:-translate-y-0.5 hover:brightness-110 sm:col-span-2 ${buttonClass}`}>{button}</button>
      {sent && (
        <div role="status" className="flex flex-col gap-3 rounded-xl bg-[var(--soft)] p-4 text-sm sm:col-span-2">
          <pre className="whitespace-pre-wrap font-[inherit] text-[14px] leading-relaxed">{sent.text}</pre>
          <a className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[15px] font-bold text-[#063B1C]" href={sent.link} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> Open WhatsApp</a>
          <span className="opacity-70">On a real site this goes to the business&apos;s own WhatsApp number.</span>
        </div>
      )}
    </form>
  );
}

/** Rounded pill button group used for filters and tabs. */
export function Chips<T extends string | number>({
  options,
  value,
  onChange,
  label,
  className = "",
  activeClass = "bg-[var(--bg)] text-white",
  idleClass = "bg-white text-[var(--ink)] ring-1 ring-black/10 hover:ring-black/30",
  shape = "rounded-full",
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
  activeClass?: string;
  idleClass?: string;
  shape?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((o) => (
        <button key={String(o.value)} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)} className={`min-h-10 px-4 text-sm font-bold transition-colors ${shape} ${value === o.value ? activeClass : idleClass}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
