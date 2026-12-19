"use client";

/** English / हिंदी / राजस्थानी / मुंबईया switch in the header. Remembers the choice in a cookie. */
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { setLanguage } from "@/i18n/actions";
import { useLang } from "@/i18n/client";
import type { Lang } from "@/i18n/core";

const options: { lang: Lang; label: string; aria: string }[] = [
  { lang: "en", label: "EN", aria: "English" },
  { lang: "hi", label: "हिं", aria: "हिंदी" },
  { lang: "raj", label: "राज", aria: "राजस्थानी" },
  { lang: "mum", label: "मुं", aria: "मुंबईया" },
];

export function LangSwitch({ className = "" }: { className?: string }) {
  const current = useLang();
  const router = useRouter();
  const [pending, start] = useTransition();

  function pick(lang: Lang) {
    if (lang === current) return;
    start(async () => {
      await setLanguage(lang);
      router.refresh();
    });
  }

  return (
    <div role="group" aria-label="Language / भाषा" className={`inline-flex rounded-full bg-white/10 p-0.5 ring-1 ring-white/15 ${pending ? "opacity-70" : ""} ${className}`}>
      {options.map((o) => (
        <button
          key={o.lang}
          type="button"
          lang={o.lang}
          aria-label={o.aria}
          aria-pressed={current === o.lang}
          onClick={() => pick(o.lang)}
          className={`min-h-9 min-w-10 rounded-full px-3 text-sm font-bold transition-colors ${
            current === o.lang ? "bg-white text-brand" : "text-white/85 hover:bg-white/10"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
