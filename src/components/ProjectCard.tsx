import Link from "next/link";
import { getT } from "@/i18n/server";
import type { Project } from "@/content/projects";
import { Icon } from "./Icon";

/** Simple illustration for a project card (no photos needed). */
function ProjectArt({ kind, bg, icon }: Project["art"]) {
  return (
    <div className="flex h-44 items-center justify-center" style={{ background: bg }}>
      {kind === "hotel" && (
        <svg width="150" height="120" viewBox="0 0 150 120" aria-hidden="true">
          <path d="M25 120V65a50 50 0 0 1 100 0v55Z" fill="#E39B2D" />
          <path d="M40 120V68a35 35 0 0 1 70 0v52Z" fill="#F6C977" />
          <circle cx="75" cy="80" r="18" fill="#FFF1D6" />
        </svg>
      )}
      {kind === "clinic" && (
        <svg width="110" height="110" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#DDF1F3" />
          <path d="M10 6h4v4h4v4h-4v4h-4v-4H6v-4h4Z" fill="#E8594A" />
        </svg>
      )}
      {(kind === "shop" || kind === "food" || kind === "generic") && (
        <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 text-white ring-1 ring-white/25">
          <Icon name={icon ?? "monitor"} size={52} strokeWidth={1.5} />
        </span>
      )}
    </div>
  );
}

export async function ProjectCard({ project }: { project: Project }) {
  const t = await getT();
  const external = /^https?:\/\//.test(project.demoUrl);
  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <ProjectArt {...project.art} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-text">{t(project.businessType)}</span>
          {project.isSample && (
            <span className="rounded-full bg-ground px-2.5 py-0.5 text-xs font-medium text-ink-soft">{t("Sample site")}</span>
          )}
        </div>
        <h3 className="text-xl font-bold text-brand">{project.title}</h3>
        <p className="text-[15px] text-ink-soft">{t(project.description)}</p>
        <ul className="flex flex-col gap-1.5 text-sm">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Icon name="check" size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-accent-text" /> {t(f)}
            </li>
          ))}
        </ul>
        {external ? (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-brand btn-sm mt-auto w-fit">
            {t("View demo")} <Icon name="external" size={16} />
          </a>
        ) : (
          <Link href={project.demoUrl} className="btn btn-brand btn-sm mt-auto w-fit">
            {t("View demo")} <Icon name="arrow" size={16} />
          </Link>
        )}
      </div>
    </article>
  );
}
