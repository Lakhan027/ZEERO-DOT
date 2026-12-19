"use client";

/**
 * Smart contact form.
 *  - variant "full": all fields (contact page)
 *  - variant "quick": name, phone, business type, message (home page)
 * Checks the fields in the browser first, then sends to /api/leads,
 * where the same checks run again.
 */
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useT } from "@/i18n/client";
import { AnimatePresence, motion } from "framer-motion";
import { HONEYPOT_FIELD, STARTED_AT_FIELD, fieldErrors, leadSchema, type LeadInput } from "@/lib/leadSchema";
import { businessTypes } from "@/content/businessTypes";
import { services } from "@/content/services";
import { budgetOptions, contactMethods } from "@/content/pricing";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Icon, WhatsAppIcon } from "./Icon";
import { trackEvent } from "./Analytics";

export type ContactFormDefaults = { businessType?: string; services?: string[]; budget?: string; message?: string };

type FormState = {
  name: string;
  phone: string;
  email: string;
  businessName: string;
  businessType: string;
  services: string[];
  budget: string;
  preferredContact: string;
  message: string;
};

export function ContactForm({
  variant = "full",
  defaults,
  formType,
  idPrefix = "cf",
}: {
  variant?: "full" | "quick";
  defaults?: ContactFormDefaults;
  formType?: LeadInput["formType"];
  /** Use a different prefix if two forms are on one page */
  idPrefix?: string;
}) {
  const pathname = usePathname();
  const t = useT();
  const empty: FormState = {
    name: "",
    phone: "",
    email: "",
    businessName: "",
    businessType: defaults?.businessType ?? "",
    services: defaults?.services ?? [],
    budget: defaults?.budget ?? "",
    preferredContact: "whatsapp",
    message: defaults?.message ?? "",
  };
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  /** Bring the success message into view and give it focus (so phones and screen readers notice it). */
  const showSuccess = () => {
    const el = successRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const id = (f: string) => `${idPrefix}-${f}`;
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };
  const toggleService = (sid: string) =>
    set("services", form.services.includes(sid) ? form.services.filter((s) => s !== sid) : [...form.services, sid]);

  const resolvedFormType = formType ?? (variant === "quick" ? "quick" : "full");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    const payload = { ...form, sourcePage: pathname, formType: resolvedFormType };
    const check = leadSchema.safeParse(payload);
    if (!check.success) {
      const errs = fieldErrors(check.error);
      setErrors(errs);
      // Move keyboard/screen-reader focus to the first problem.
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, [HONEYPOT_FIELD]: honeypot, [STARTED_AT_FIELD]: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error ?? `Something went wrong. Please WhatsApp us at ${site.phoneDisplay}.`);
        setStatus("idle");
        return;
      }
      trackEvent("generate_lead", { form_type: resolvedFormType, page: pathname });
      setStatus("done");
    } catch {
      setServerError(`No internet connection? Please try again, or WhatsApp us at ${site.phoneDisplay}.`);
      setStatus("idle");
    }
  }

  const describedBy = (f: string, hint?: boolean) =>
    [errors[f] ? id(`${f}-error`) : "", hint ? id(`${f}-hint`) : ""].filter(Boolean).join(" ") || undefined;

  const FieldError = ({ f }: { f: string }) =>
    errors[f] ? (
      <p id={id(`${f}-error`)} className="field-error">
        {t(errors[f])}
      </p>
    ) : null;

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div
            key="done"
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            onAnimationStart={showSuccess}
            className="card flex flex-col items-center gap-4 p-8 text-center outline-none"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
              <Icon name="check" size={34} strokeWidth={3} />
            </span>
            <h3 className="text-2xl font-bold text-brand">{t("Thank you, {name}!", { name: form.name.split(" ")[0] })}</h3>
            <p className="max-w-md text-ink-soft">
              {t("We have received your message.")} <b className="text-brand">{t(site.replyPromise)}</b>
              {form.email && ` ${t("We have also sent you an email.")}`}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={waLink("Hi ZERO DOT Tech, I just sent the form on your website.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <WhatsAppIcon size={20} /> {t("Can't wait? WhatsApp us")}
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setForm(empty);
                  setStatus("idle");
                  startedAt.current = Date.now();
                }}
              >
                {t("Send another message")}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            initial={false}
            exit={{ opacity: 0 }}
            className="card grid gap-5 p-5 sm:grid-cols-2 sm:p-7"
            aria-label={variant === "quick" ? t("Quick enquiry form") : t("Contact form")}
          >
            {/* Name */}
            <div>
              <label htmlFor={id("name")} className="label">
                {t("Your name")} <span className="text-red-700" aria-hidden>*</span>
              </label>
              <input
                id={id("name")}
                className="input"
                autoComplete="name"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={describedBy("name")}
                aria-required
                placeholder={t("e.g. Rahul Verma")}
              />
              <FieldError f="name" />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor={id("phone")} className="label">
                {t("Mobile number")} <span className="text-red-700" aria-hidden>*</span>
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft">+91</span>
                <input
                  id={id("phone")}
                  className="input pl-12"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={18}
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value.replace(/[^\d\s+-]/g, ""))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy("phone")}
                  aria-required
                  placeholder="98765 43210"
                />
              </div>
              <FieldError f="phone" />
            </div>

            {variant === "full" && (
              <>
                <div>
                  <label htmlFor={id("email")} className="label">
                    {t("Email")} <span className="font-normal text-ink-soft">{t("(optional)")}</span>
                  </label>
                  <input
                    id={id("email")}
                    className="input"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={describedBy("email")}
                    placeholder="you@example.com"
                  />
                  <FieldError f="email" />
                </div>
                <div>
                  <label htmlFor={id("businessName")} className="label">
                    {t("Business name")} <span className="font-normal text-ink-soft">{t("(optional)")}</span>
                  </label>
                  <input
                    id={id("businessName")}
                    className="input"
                    autoComplete="organization"
                    value={form.businessName}
                    onChange={(e) => set("businessName", e.target.value)}
                    aria-invalid={Boolean(errors.businessName)}
                    aria-describedby={describedBy("businessName")}
                    placeholder={t("e.g. Sharma Sweets")}
                  />
                  <FieldError f="businessName" />
                </div>
              </>
            )}

            {/* Business type */}
            <div className={variant === "quick" ? "sm:col-span-2" : ""}>
              <label htmlFor={id("businessType")} className="label">
                {t("Type of business")}
              </label>
              <select
                id={id("businessType")}
                className="input"
                value={form.businessType}
                onChange={(e) => set("businessType", e.target.value)}
              >
                <option value="">{t("Choose one…")}</option>
                {businessTypes.map((b) => (
                  <option key={b.id} value={b.id}>
                    {t(b.label)}
                  </option>
                ))}
              </select>
            </div>

            {variant === "full" && (
              <div>
                <label htmlFor={id("budget")} className="label">
                  {t("Budget")}
                </label>
                <select id={id("budget")} className="input" value={form.budget} onChange={(e) => set("budget", e.target.value)}>
                  <option value="">{t("Choose one…")}</option>
                  {budgetOptions.map((b) => (
                    <option key={b.value} value={b.value}>
                      {t(b.label)}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {variant === "full" && (
              <fieldset className="sm:col-span-2">
                <legend className="label">{t("What do you need? (choose any)")}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {services.map((s) => {
                    const checked = form.services.includes(s.id);
                    return (
                      <label
                        key={s.id}
                        className={`relative inline-flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-accent ${
                          checked ? "border-brand bg-brand text-white" : "border-[#BCD3D0] bg-white text-brand hover:border-brand"
                        }`}
                      >
                        <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleService(s.id)} />
                        <Icon name={checked ? "check" : s.icon} size={16} strokeWidth={checked ? 3 : 2} />
                        {t(s.title)}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {variant === "full" && (
              <fieldset className="sm:col-span-2">
                <legend className="label">{t("How should we contact you?")}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {contactMethods.map((c) => {
                    const checked = form.preferredContact === c.value;
                    return (
                      <label
                        key={c.value}
                        className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-accent ${
                          checked ? "border-accent bg-accent-soft text-brand" : "border-[#BCD3D0] bg-white text-brand hover:border-brand"
                        }`}
                      >
                        <input
                          type="radio"
                          name={id("preferredContact")}
                          className="sr-only"
                          value={c.value}
                          checked={checked}
                          onChange={() => set("preferredContact", c.value)}
                        />
                        <Icon name={c.value === "email" ? "mail" : c.value === "call" ? "call" : "chat"} size={16} />
                        {t(c.label)}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* Message */}
            <div className="sm:col-span-2">
              <label htmlFor={id("message")} className="label">
                {t("Message")} <span className="font-normal text-ink-soft">{t("(optional)")}</span>
              </label>
              <textarea
                id={id("message")}
                className="input min-h-28"
                rows={variant === "quick" ? 3 : 4}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={describedBy("message")}
                placeholder={t("Tell us a little about your business and what you need.")}
              />
              <FieldError f="message" />
            </div>

            {/* Spam trap: hidden from people, bots fill it in */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={id("hp")}>Leave this empty</label>
              <input
                id={id("hp")}
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2">
              {serverError && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800">
                  {t(serverError)}
                </div>
              )}
              <button type="submit" className="btn btn-accent w-full sm:w-fit" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand border-t-transparent" aria-hidden /> {t("Sending…")}
                  </>
                ) : (
                  <>
                    {t("Send message")} <Icon name="arrow" size={18} />
                  </>
                )}
              </button>
              <p className="text-xs text-ink-soft">
                {t("We only use your details to contact you about your enquiry. No spam, ever.")}
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
