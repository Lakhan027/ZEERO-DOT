import Link from "next/link";
import { getT } from "@/i18n/server";
import { site } from "@/content/site";
import { Reveal } from "./motion";

/** Short "about the founder" block. */
export async function FounderCard({ showLink = true }: { showLink?: boolean }) {
  const t = await getT();
  return (
    <Reveal className="grid items-center gap-7 sm:grid-cols-[auto_1fr]">
      <div
        aria-hidden
        className="flex h-28 w-28 items-center justify-center rounded-full bg-brand text-4xl font-extrabold text-white ring-4 ring-accent-soft sm:h-32 sm:w-32"
      >
        LS
      </div>
      <div>
        <span className="eyebrow">{t("Founder")}</span>
        <h2 className="mt-1 text-3xl font-bold text-brand">{t(site.founder)}</h2>
        <p className="mt-2 max-w-2xl text-ink-soft">
          {t("I am a software developer from Jaipur. I build websites, apps and smart tools that help local businesses get more customers and save time.")}{" "}
          <b className="text-brand">{t("You talk directly to me, from the first meeting to after launch.")}</b>
        </p>
        {showLink && (
          <Link href="/about" className="mt-4 inline-flex font-semibold text-accent-text underline underline-offset-2">
            {t("More about me")}
          </Link>
        )}
      </div>
    </Reveal>
  );
}
