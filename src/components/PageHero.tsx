import type { ReactNode } from "react";
import { Reveal } from "./motion";

/** Teal banner at the top of inner pages. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text?: ReactNode; children?: ReactNode }) {
  return (
    <section className="surface-hero pb-14 pt-12 sm:pb-16 sm:pt-16">
      <Reveal className="wrap relative max-w-3xl">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-onbrand">{text}</p>}
        {children && <div className="mt-6">{children}</div>}
      </Reveal>
    </section>
  );
}
