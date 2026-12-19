"use client";

/**
 * "Build your own" box on the Services page. The client ticks ideas and/or writes what
 * they need; the contact form then opens with everything filled in. Ideas: src/content/services.ts
 */
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { customIdeas } from "@/content/services";
import { Icon } from "./Icon";
import { useT } from "@/i18n/client";
import { trackEvent } from "./Analytics";

export function CustomRequest() {
  const t = useT();
  const router = useRouter();
  const uid = useId();
  const [picked, setPicked] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const toggle = (idea: string) => {
    setPicked((p) => (p.includes(idea) ? p.filter((x) => x !== idea) : [...p, idea]));
    setError(null);
  };

  function go() {
    if (!picked.length && !text.trim()) {
      setError(t("Please tick an idea or write a few words about what you need."));
      return;
    }
    const lines = ["Custom solution request:", ...picked.map((p) => `- ${p}`)];
    if (text.trim()) lines.push("", `What I need: ${text.trim().slice(0, 700)}`);
    trackEvent("custom_request", { ideas: picked.length });
    router.push(`/contact?${new URLSearchParams({ services: "custom", message: lines.join("\n") }).toString()}`);
  }

  return (
    <div className="surface-hero rounded-3xl p-6 shadow-lift sm:p-8">
      <h3 className="text-2xl font-bold">{t("Build your own: tell us what you need")}</h3>
      <p className="mt-1 max-w-2xl text-onbrand">{t("Tick what sounds right, or write it in your own words. We will call you, explain it simply, and give a written price. It is free.")}</p>

      <fieldset className="mt-5">
        <legend className="sr-only">{t("Ideas for your custom solution")}</legend>
        <div className="flex flex-wrap gap-2">
          {customIdeas.map((idea, i) => {
            const on = picked.includes(idea);
            return (
              <label
                key={idea}
                htmlFor={`${uid}-${i}`}
                className={`inline-flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-accent ${
                  on ? "border-accent bg-cta text-ink" : "border-white/25 bg-white/10 text-white hover:bg-white/15"
                }`}
              >
                <input id={`${uid}-${i}`} type="checkbox" className="sr-only" checked={on} onChange={() => toggle(idea)} />
                <Icon name={on ? "check" : "plus"} size={16} strokeWidth={on ? 3 : 2} />
                {t(idea)}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor={`${uid}-text`} className="mb-1.5 block text-sm font-semibold">{t("Anything else? (optional)")}</label>
        <textarea
          id={`${uid}-text`}
          rows={3}
          maxLength={700}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
          placeholder={t("e.g. I run a school with 300 students and want parents to see fees and attendance on their phone.")}
          className="input text-ink"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}
      <button type="button" onClick={go} className="btn btn-accent mt-5">
        {t("Ask for a free quote")} <Icon name="arrow" size={18} />
      </button>
    </div>
  );
}
