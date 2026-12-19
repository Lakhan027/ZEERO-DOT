import Link from "next/link";
import { getT } from "@/i18n/server";
import { Logo } from "./Logo";
import { Icon, WhatsAppIcon } from "./Icon";
import { navLinks, site } from "@/content/site";
import { services } from "@/content/services";
import { waLink } from "@/lib/whatsapp";

export async function Footer() {
  const t = await getT();
  const svc = t.deep(services);
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-dark pb-[72px] text-onbrand-muted md:pb-0">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo background="dark" height={52} />
          <p className="text-[13px] font-semibold tracking-wide text-accent-light">{site.tagline}</p>
          <p className="text-sm leading-relaxed">
            {t("Websites, apps and online growth for local businesses in {city}. Simple, fair price, full support.", { city: t(site.city) })}
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">{t("Pages")}</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="footer-link" href="/">{t("Home")}</Link></li>
            {navLinks.map((l) => (
              <li key={l.href}><Link className="footer-link" href={l.href}>{t(l.label)}</Link></li>
            ))}
            <li><Link className="footer-link" href="/big-projects">{t("Big Projects")}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">{t("Services")}</h2>
          <ul className="space-y-2 text-sm">
            {svc.map((s) => (
              <li key={s.id}><Link className="footer-link" href={`/services#${s.id}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">{t("Talk to us")}</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a className="footer-link inline-flex items-center gap-2" href={`tel:${site.phoneE164}`}>
                <Icon name="call" size={16} /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="footer-link inline-flex items-center gap-2" href={waLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} /> {t("WhatsApp us")}
              </a>
            </li>
            <li>
              <a className="footer-link inline-flex items-center gap-2 break-all" href={`mailto:${site.email}`}>
                <Icon name="mail" size={16} /> {site.email}
              </a>
            </li>
            <li>
              <a className="footer-link inline-flex items-center gap-2" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={16} /> LinkedIn
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon name="pin" size={16} /> {t(site.locationLine)}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} {site.name} · {site.tagline}</span>
          <span className="flex gap-4">
            <Link className="footer-link" href="/privacy">{t("Privacy Policy")}</Link>
            <span>{t(site.city)}, {t(site.region)}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
