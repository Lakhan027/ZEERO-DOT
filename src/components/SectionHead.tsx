import type { ReactNode } from "react";
import { Reveal } from "./motion";

/** Small heading block used at the top of each section. */
export function SectionHead({
  eyebrow,
  title,
  text,
  tone = "dark",
  as: H = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Reveal className={`mb-8 flex max-w-3xl flex-col gap-2 ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${tone === "light" ? "eyebrow-light" : ""}`}>
          {eyebrow}
        </span>
      )}
      <H className={`text-balance text-3xl font-bold leading-tight sm:text-4xl ${tone === "light" ? "text-white" : "text-brand"}`}>
        {title}
      </H>
      {text && <p className={`text-base sm:text-lg ${tone === "light" ? "text-onbrand" : "text-ink-soft"}`}>{text}</p>}
    </Reveal>
  );
}
