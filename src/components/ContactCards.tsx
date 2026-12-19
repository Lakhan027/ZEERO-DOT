/** Phone, email, LinkedIn and location cards with quick action buttons. */
import { getT } from "@/i18n/server";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { Icon, WhatsAppIcon, type IconName } from "./Icon";
import { CopyButton } from "./CopyButton";

export async function ContactCards({ tone = "light" }: { tone?: "light" | "dark" }) {
  const t = await getT();
  const dark = tone === "dark";
  const card = dark ? "bg-brand-light text-white" : "card";
  const small = dark ? "text-onbrand" : "text-ink-soft";

  const Item = ({ icon, label, children, action }: { icon: IconName; label: string; children: React.ReactNode; action?: React.ReactNode }) => (
    <div className={`${card} flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${dark ? "bg-brand text-accent-light" : "bg-accent-soft text-accent-text"}`}>
          <Icon name={icon} size={20} />
        </span>
        <div className="min-w-0">
          <small className={`block text-[13px] ${small}`}>{label}</small>
          <div className="break-words text-[16px] font-semibold">{children}</div>
        </div>
      </div>
      {action}
    </div>
  );

  return (
    <div className="flex flex-col gap-3">
      <Item
        icon="call"
        label={t("Phone / WhatsApp")}
        action={
          <div className="flex gap-2">
            <a href={`tel:${site.phoneE164}`} className={`btn btn-sm ${dark ? "btn-outline-light" : "btn-outline"}`}>
              {t("Call")}
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-whatsapp">
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
          </div>
        }
      >
        <a href={`tel:${site.phoneE164}`} className="hover:underline">{site.phoneDisplay}</a>
      </Item>
      <Item icon="mail" label={t("Email")} action={<CopyButton text={site.email} dark={dark} />}>
        <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
      </Item>
      <Item icon="linkedin" label="LinkedIn">
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={`${dark ? "text-white underline" : "text-accent-text"} hover:underline`}>
          {site.linkedinLabel}
        </a>
      </Item>
      <Item icon="pin" label={t("Location")}>{t(site.locationLine)}</Item>
    </div>
  );
}
