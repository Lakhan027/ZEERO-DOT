"use client";

/**
 * Two forms for bigger projects:
 *  1. QuoteForm  - short form to ask for a quotation (step 1)
 *  2. BriefForm  - full project details, sent after the client likes the quotation (step 2)
 * Both save a normal lead (so they show up in your admin panel and email) with the
 * page name in "source" and a clear title at the top of the message.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HONEYPOT_FIELD, STARTED_AT_FIELD, fieldErrors, leadSchema } from "@/lib/leadSchema";
import { site } from "@/content/site";
import { contactMethods } from "@/content/pricing";
import { briefQuestions, budgetRanges, neededIn, platformOptions, projectTypes, userCounts, whoUses } from "@/content/bigProjects";
import { waLink } from "@/lib/whatsapp";
import { useT } from "@/i18n/client";
import { Icon, WhatsAppIcon } from "./Icon";
import { trackEvent } from "./Analytics";

type SendResult = { ok: true } | { ok: false; error: string };

/** Sends the lead to /api/leads (same endpoint, spam checks and emails as the contact form). */
function useLeadSender() {
  const startedAt = useRef(0);
  const [honeypot, setHoneypot] = useState("");
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function send(payload: Record<string, unknown>): Promise<SendResult> {
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, [HONEYPOT_FIELD]: honeypot, [STARTED_AT_FIELD]: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) return { ok: false, error: data.error ?? `Something went wrong. Please WhatsApp us at ${site.phoneDisplay}.` };
      return { ok: true };
    } catch {
      return { ok: false, error: `No internet connection? Please try again, or WhatsApp us at ${site.phoneDisplay}.` };
    }
  }
  return { send, honeypot, setHoneypot };
}

/** Hidden spam trap: people never see it, bots fill it in. */
function Honeypot({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={id}>Leave this empty</label>
      <input id={id} tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  const t = useT();
  return msg ? (
    <p id={`${id}-error`} className="field-error">
      {t(msg)}
    </p>
  ) : null;
}

/** Thank-you screen. `next` is the suggestion shown under the message. */
function Done({ name, next }: { name: string; next?: React.ReactNode }) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="card flex flex-col items-center gap-4 p-8 text-center outline-none">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
        <Icon name="check" size={34} strokeWidth={3} />
      </span>
      <h3 className="text-2xl font-bold text-brand">{t("Thank you, {name}!", { name: name.split(" ")[0] })}</h3>
      <p className="max-w-md text-ink-soft">
        {t("We have received your message.")} <b className="text-brand">{t(site.replyPromise)}</b>
      </p>
      {next}
      <a href={waLink("Hi ZERO DOT Tech, I just sent a project request on your website.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
        <WhatsAppIcon size={20} /> {t("Can't wait? WhatsApp us")}
      </a>
    </div>
  );
}

/** Name, phone and (optional) email: shared by both forms. */
function ContactFields({
  p,
  v,
  set,
  errors,
  withEmail = true,
}: {
  p: string;
  v: { name: string; phone: string; email?: string };
  set: (k: string, val: string) => void;
  errors: Record<string, string>;
  withEmail?: boolean;
}) {
  const t = useT();
  return (
    <>
      <div>
        <label htmlFor={`${p}-name`} className="label">
          {t("Your name")} <span className="text-red-700" aria-hidden>*</span>
        </label>
        <input id={`${p}-name`} className="input" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} aria-required placeholder={t("e.g. Rahul Verma")} />
        <ErrorText id={`${p}-name`} msg={errors.name} />
      </div>
      <div>
        <label htmlFor={`${p}-phone`} className="label">
          {t("Mobile number")} <span className="text-red-700" aria-hidden>*</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft">+91</span>
          <input id={`${p}-phone`} className="input pl-12" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={18} value={v.phone} onChange={(e) => set("phone", e.target.value.replace(/[^\d\s+-]/g, ""))} aria-invalid={Boolean(errors.phone)} aria-required placeholder="98765 43210" />
        </div>
        <ErrorText id={`${p}-phone`} msg={errors.phone} />
      </div>
      {withEmail && (
        <div className="sm:col-span-2">
          <label htmlFor={`${p}-email`} className="label">
            {t("Email")} <span className="font-normal text-ink-soft">{t("(optional)")}</span>
          </label>
          <input id={`${p}-email`} className="input" type="email" autoComplete="email" value={v.email ?? ""} onChange={(e) => set("email", e.target.value)} aria-invalid={Boolean(errors.email)} placeholder="you@example.com" />
          <ErrorText id={`${p}-email`} msg={errors.email} />
        </div>
      )}
    </>
  );
}

function SelectField({ id, label, value, options, onChange }: { id: string; label: string; value: string; options: readonly string[]; onChange: (v: string) => void }) {
  const t = useT();
  return (
    <div>
      <label htmlFor={id} className="label">
        {t(label)}
      </label>
      <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {t(o)}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ================================================================== */
/*  Step 1: quotation request                                          */
/* ================================================================== */
export function QuoteForm({ defaultType }: { defaultType?: string }) {
  const t = useT();
  const { send, honeypot, setHoneypot } = useLeadSender();
  const [v, setV] = useState({
    name: "",
    phone: "",
    email: "",
    org: "",
    type: defaultType && (projectTypes as readonly string[]).includes(defaultType) ? defaultType : projectTypes[0],
    idea: "",
    who: whoUses[0] as string,
    count: userCounts[0] as string,
    timeline: neededIn[1] as string,
    budget: budgetRanges[4] as string,
    contact: "call",
  });
  const [platforms, setPlatforms] = useState<string[]>(["Website"]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const set = (k: string, val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };
  const togglePlatform = (p: string) => setPlatforms((x) => (x.includes(p) ? x.filter((y) => y !== p) : [...x, p]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    // The message is written in English so it is easy for you to read in your email and admin panel.
    const message = [
      "BIG PROJECT QUOTATION REQUEST",
      `Project type: ${v.type}`,
      `Idea: ${v.idea.trim()}`,
      `Who will use it: ${v.who}`,
      `Number of users: ${v.count}`,
      `Platforms: ${platforms.join(", ") || "Not decided"}`,
      `Needed in: ${v.timeline}`,
      `Budget range: ${v.budget}`,
    ]
      .join("\n")
      .slice(0, 1990);
    const payload = {
      name: v.name,
      phone: v.phone,
      email: v.email,
      businessName: v.org,
      services: ["custom"],
      budget: v.budget.startsWith("Not sure") ? "not_sure" : "50k_plus",
      preferredContact: v.contact,
      message,
      sourcePage: "/big-projects",
      formType: "full",
    };
    const check = leadSchema.safeParse(payload);
    const errs: Record<string, string> = check.success ? {} : fieldErrors(check.error);
    if (v.idea.trim().length < 20) errs.idea = "Please tell us a little about your idea (at least 20 characters)";
    if (Object.keys(errs).length) {
      setErrors(errs);
      document.getElementById(`bq-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    const res = await send(payload);
    if (res.ok) {
      trackEvent("generate_lead", { form_type: "big_project_quote" });
      setStatus("done");
    } else {
      setError(res.error);
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <Done
        name={v.name}
        next={
          <p className="max-w-md rounded-xl bg-accent-soft p-3.5 text-sm text-brand">
            {t("Liked our quotation? Then send your full project details here.")}{" "}
            <Link href="/big-projects/brief" className="font-semibold underline underline-offset-2">
              {t("Send full project details")}
            </Link>
          </p>
        }
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card relative grid gap-5 p-5 sm:grid-cols-2 sm:p-7" aria-label={t("Quotation request form")}>
      <ContactFields p="bq" v={v} set={set} errors={errors} />
      <div className="sm:col-span-2">
        <label htmlFor="bq-org" className="label">
          {t("Business or organisation name")} <span className="font-normal text-ink-soft">{t("(optional)")}</span>
        </label>
        <input id="bq-org" className="input" autoComplete="organization" value={v.org} onChange={(e) => set("org", e.target.value)} placeholder={t("e.g. Sharma Public School")} />
      </div>

      <div className="sm:col-span-2">
        <SelectField id="bq-type" label="What do you want to build?" value={v.type} options={projectTypes} onChange={(x) => set("type", x)} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="bq-idea" className="label">
          {t("Tell us your idea in a few lines")} <span className="text-red-700" aria-hidden>*</span>
        </label>
        <textarea id="bq-idea" rows={4} maxLength={900} className="input" value={v.idea} onChange={(e) => set("idea", e.target.value)} aria-invalid={Boolean(errors.idea)} aria-required placeholder={t("e.g. I run a school with 500 students. I want fees, attendance and results in one app, and parents should see it on their phone.")} />
        <ErrorText id="bq-idea" msg={errors.idea} />
      </div>

      <SelectField id="bq-who" label="Who will use it?" value={v.who} options={whoUses} onChange={(x) => set("who", x)} />
      <SelectField id="bq-count" label="How many people will use it?" value={v.count} options={userCounts} onChange={(x) => set("count", x)} />

      <fieldset className="sm:col-span-2">
        <legend className="label">{t("Where should it work? (choose any)")}</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {platformOptions.map((p) => {
            const on = platforms.includes(p);
            return (
              <label key={p} className={`relative inline-flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-accent ${on ? "border-brand bg-brand text-white" : "border-[#BCD3D0] bg-white text-brand hover:border-brand"}`}>
                <input type="checkbox" className="sr-only" checked={on} onChange={() => togglePlatform(p)} />
                <Icon name={on ? "check" : "plus"} size={16} strokeWidth={on ? 3 : 2} />
                {t(p)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <SelectField id="bq-timeline" label="When do you need it?" value={v.timeline} options={neededIn} onChange={(x) => set("timeline", x)} />
      <SelectField id="bq-budget" label="Rough budget" value={v.budget} options={budgetRanges} onChange={(x) => set("budget", x)} />

      <fieldset className="sm:col-span-2">
        <legend className="label">{t("How should we contact you?")}</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {contactMethods.map((c) => {
            const on = v.contact === c.value;
            return (
              <label key={c.value} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-accent ${on ? "border-accent bg-accent-soft text-brand" : "border-[#BCD3D0] bg-white text-brand hover:border-brand"}`}>
                <input type="radio" name="bq-contact" className="sr-only" value={c.value} checked={on} onChange={() => set("contact", c.value)} />
                {t(c.label)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <Honeypot id="bq-hp" value={honeypot} onChange={setHoneypot} />

      <div className="flex flex-col gap-3 sm:col-span-2">
        {error && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800">
            {t(error)}
          </div>
        )}
        <button type="submit" className="btn btn-accent w-full sm:w-fit" disabled={status === "sending"}>
          {status === "sending" ? t("Sending…") : <>{t("Ask for a free quotation")} <Icon name="arrow" size={18} /></>}
        </button>
        <p className="text-xs text-ink-soft">{t("Free, no obligation. We only use your details to send the quotation.")}</p>
      </div>
    </form>
  );
}

/* ================================================================== */
/*  Step 2: full project details                                       */
/* ================================================================== */
export function BriefForm() {
  const t = useT();
  const { send, honeypot, setHoneypot } = useLeadSender();
  const [v, setV] = useState({ name: "", phone: "", ref: "" });
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const set = (k: string, val: string) => {
    setV((s) => ({ ...s, [k]: val }));
    setErrors((e) => ({ ...e, [k]: "" }));
    setError(null);
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const filled = briefQuestions.filter((q) => (answers[q.id] ?? "").trim());
    const message = [
      "BIG PROJECT: FULL DETAILS (after quotation)",
      v.ref.trim() && `Quotation or project name: ${v.ref.trim()}`,
      ...filled.map((q) => `${q.label}\n${answers[q.id].trim()}`),
    ]
      .filter(Boolean)
      .join("\n\n")
      .slice(0, 1990);
    const payload = { name: v.name, phone: v.phone, services: ["custom"], preferredContact: "whatsapp", message, sourcePage: "/big-projects/brief", formType: "full" };
    const check = leadSchema.safeParse(payload);
    const errs: Record<string, string> = check.success ? {} : fieldErrors(check.error);
    if (!filled.length) errs.answers = "Please answer at least one question.";
    if (Object.keys(errs).length) {
      setErrors(errs);
      document.getElementById(errs.name ? "bb-name" : errs.phone ? "bb-phone" : "bb-answers")?.focus();
      return;
    }
    setStatus("sending");
    const res = await send(payload);
    if (res.ok) {
      trackEvent("generate_lead", { form_type: "big_project_brief" });
      setStatus("done");
    } else {
      setError(res.error);
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <Done
        name={v.name}
        next={<p className="max-w-md rounded-xl bg-accent-soft p-3.5 text-sm text-brand">{t("You can also send documents, designs and photos on WhatsApp or email.")}</p>}
      />
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card relative grid gap-5 p-5 sm:grid-cols-2 sm:p-7" aria-label={t("Full project details form")}>
      <ContactFields p="bb" v={v} set={set} errors={errors} withEmail={false} />
      <div className="sm:col-span-2">
        <label htmlFor="bb-ref" className="label">
          {t("Quotation or project name")} <span className="font-normal text-ink-soft">{t("(optional)")}</span>
        </label>
        <input id="bb-ref" className="input" value={v.ref} onChange={(e) => set("ref", e.target.value)} placeholder={t("e.g. School management system quotation")} />
      </div>

      <p className="text-sm text-ink-soft sm:col-span-2">{t("Short points are enough. Skip what you do not know yet, we will ask.")}</p>

      {briefQuestions.map((q, i) => (
        <div key={q.id} className="sm:col-span-2">
          <label htmlFor={i === 0 ? "bb-answers" : `bb-${q.id}`} className="label">
            {i + 1}. {t(q.label)}
          </label>
          <textarea
            id={i === 0 ? "bb-answers" : `bb-${q.id}`}
            rows={2}
            maxLength={220}
            className="input"
            value={answers[q.id] ?? ""}
            onChange={(e) => {
              setAnswers((a) => ({ ...a, [q.id]: e.target.value }));
              setErrors((x) => ({ ...x, answers: "" }));
            }}
            placeholder={t(q.placeholder)}
          />
        </div>
      ))}
      <ErrorText id="bb-answers" msg={errors.answers} />

      <Honeypot id="bb-hp" value={honeypot} onChange={setHoneypot} />

      <div className="flex flex-col gap-3 sm:col-span-2">
        {error && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800">
            {t(error)}
          </div>
        )}
        <button type="submit" className="btn btn-accent w-full sm:w-fit" disabled={status === "sending"}>
          {status === "sending" ? t("Sending…") : <>{t("Send project details")} <Icon name="arrow" size={18} /></>}
        </button>
      </div>
    </form>
  );
}
