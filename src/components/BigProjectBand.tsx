/** "Planning a bigger project?" band. It links to /big-projects (quotation first). */
import Link from "next/link";
import { getT } from "@/i18n/server";
import { Icon } from "./Icon";
import { Reveal } from "./motion";

export async function BigProjectBand() {
  const t = await getT();
  return (
    <Reveal className="surface-hero rounded-3xl shadow-lift">
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cta text-ink">
          <Icon name="building" size={28} />
        </span>
        <div className="flex-1">
          <h3 className="text-xl font-bold sm:text-2xl">{t("Planning a bigger project?")}</h3>
          <p className="mt-1 text-onbrand">
            {t("School systems, marketplaces, company software and more. Tell us your idea and get a free written quotation first.")}
          </p>
        </div>
        <Link href="/big-projects" className="btn btn-accent shrink-0 self-start sm:self-center">
          {t("See big projects")} <Icon name="arrow" size={18} />
        </Link>
      </div>
    </Reveal>
  );
}
