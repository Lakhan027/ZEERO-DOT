/**
 * Emails sent with Resend:
 *  1. "New lead" email to you, with all details and one-tap WhatsApp/Call buttons
 *  2. "Thank you" auto-reply to the customer (only if they gave an email)
 *
 * Email apps support only simple HTML, so the templates use tables and inline styles.
 */
import "server-only";
import { Resend } from "resend";
import { env, hasResend } from "./env";
import type { Lead } from "./leadSchema";
import { site } from "@/content/site";
import { serviceTitle } from "@/content/services";
import { businessTypeLabel } from "@/content/businessTypes";
import { budgetOptions, contactMethods } from "@/content/pricing";
import { waLinkTo } from "./whatsapp";

let resend: Resend | null = null;
const getResend = () => (hasResend() ? (resend ??= new Resend(env.resendApiKey)) : null);

/** Makes customer text safe to put inside HTML. */
const esc = (s: string | undefined | null) =>
  (s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Theme colours (Fresh Teal) - keep in sync with tailwind.config.ts
const BRAND = "#0A3D3D";
const ACCENT = "#FF7A59";

function layout(title: string, body: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#F4FAF9;font-family:Arial,Helvetica,sans-serif;color:${BRAND}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4FAF9;padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #DCE9E7">
<tr><td style="background:${BRAND};padding:20px 24px">
  <!-- Logo PNG is served from the live site (email apps cannot show SVG). The alt text shows if images are blocked. -->
  <img src="${esc(site.url)}/brand/zero-dot-logo-email.png" width="230" height="50" alt="ZERO DOT Tech" style="display:block;border:0;width:230px;height:50px;color:#ffffff;font-size:20px;font-weight:bold;letter-spacing:2px">
  <div style="font-size:11px;color:#FFB8A1;margin-top:6px">${esc(site.tagline)}</div>
</td></tr>
<tr><td style="padding:24px">${body}</td></tr>
<tr><td style="background:#F4FAF9;padding:16px 24px;font-size:12px;color:#4A6563">
  ${esc(site.name)} · ${esc(site.city)}, ${esc(site.region)} · ${esc(site.phoneDisplay)}
</td></tr>
</table></td></tr></table></body></html>`;
}

function button(href: string, label: string, bg: string, color = "#ffffff") {
  return `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${color};text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:999px;margin:4px 6px 4px 0;font-size:15px">${esc(label)}</a>`;
}

function row(label: string, value: string | undefined) {
  if (!value) return "";
  return `<tr><td style="padding:8px 0;border-bottom:1px solid #DCE9E7;color:#4A6563;font-size:14px;width:38%;vertical-align:top">${esc(label)}</td><td style="padding:8px 0;border-bottom:1px solid #DCE9E7;font-size:15px;font-weight:bold;vertical-align:top">${value}</td></tr>`;
}

const budgetLabel = (v?: string) => budgetOptions.find((b) => b.value === v)?.label;
const contactLabel = (v?: string) => contactMethods.find((c) => c.value === v)?.label;

const formTypeLabel: Record<Lead["formType"], string> = {
  full: "Contact form",
  quick: "Quick form (home page)",
  calculator: "Price calculator quote",
  chat: "Chat assistant",
};

/** Email to Lakhan about a new lead. */
export function ownerEmail(lead: Lead) {
  const greeting = `Hi ${lead.name}, this is ${site.founder} from ZERO DOT Tech. Thank you for your enquiry${
    lead.businessName ? ` for ${lead.businessName}` : ""
  }. When is a good time to talk?`;
  const wa = waLinkTo(lead.phone, greeting);
  const tel = `tel:+91${lead.phone}`;

  const body = `
  <h1 style="margin:0 0 4px;font-size:22px">New enquiry from ${esc(lead.name)}</h1>
  <p style="margin:0 0 16px;color:#4A6563;font-size:14px">${esc(formTypeLabel[lead.formType])}${lead.sourcePage ? ` · page ${esc(lead.sourcePage)}` : ""}</p>
  <div style="margin:0 0 20px">
    ${button(wa, "WhatsApp " + lead.name.split(" ")[0], "#25D366", "#063B1C")}
    ${button(tel, "Call +91 " + lead.phone, BRAND)}
    ${lead.email ? button(`mailto:${lead.email}`, "Email", ACCENT, BRAND) : ""}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${row("Name", esc(lead.name))}
    ${row("Phone", `<a href="${esc(tel)}" style="color:${BRAND}">+91 ${esc(lead.phone)}</a>`)}
    ${row("Email", lead.email ? `<a href="mailto:${esc(lead.email)}" style="color:${BRAND}">${esc(lead.email)}</a>` : undefined)}
    ${row("Business name", lead.businessName ? esc(lead.businessName) : undefined)}
    ${row("Business type", lead.businessType ? esc(businessTypeLabel(lead.businessType)) : undefined)}
    ${row("Services needed", lead.services.length ? lead.services.map((s) => esc(serviceTitle(s))).join(", ") : undefined)}
    ${row("Budget", esc(budgetLabel(lead.budget)) || undefined)}
    ${row("Wants to be contacted by", esc(contactLabel(lead.preferredContact)))}
  </table>
  ${
    lead.message
      ? `<h2 style="font-size:15px;margin:20px 0 6px">Message</h2><div style="background:#FFEDE6;border-radius:12px;padding:14px;font-size:15px;line-height:1.5;white-space:pre-wrap">${esc(lead.message)}</div>`
      : ""
  }
  <p style="margin:20px 0 0;font-size:13px;color:#4A6563">Promise to customer: call within 2 hours (${esc(site.callHours)}).</p>`;

  return {
    subject: `${lead.sourcePage?.startsWith("/big-projects") ? "BIG PROJECT" : "New lead"}: ${lead.name}${lead.businessName ? ` (${lead.businessName})` : ""} - ${
      lead.businessType ? businessTypeLabel(lead.businessType) : "ZERO DOT Tech website"
    }`,
    html: layout("New lead", body),
    text: [
      `New enquiry from ${lead.name}`,
      `Phone: +91 ${lead.phone}`,
      lead.email && `Email: ${lead.email}`,
      lead.businessName && `Business: ${lead.businessName}`,
      lead.businessType && `Type: ${businessTypeLabel(lead.businessType)}`,
      lead.services.length && `Services: ${lead.services.map(serviceTitle).join(", ")}`,
      lead.budget && `Budget: ${budgetLabel(lead.budget)}`,
      `Contact by: ${contactLabel(lead.preferredContact)}`,
      lead.message && `Message: ${lead.message}`,
      `WhatsApp: ${wa}`,
    ]
      .filter(Boolean)
      .join("\n"),
  };
}

/** Auto-reply to the customer. */
export function customerEmail(lead: Lead) {
  const first = lead.name.split(" ")[0];
  const body = `
  <h1 style="margin:0 0 12px;font-size:22px">Thank you, ${esc(first)}!</h1>
  <p style="font-size:16px;line-height:1.6;margin:0 0 12px">Thank you for contacting ZERO DOT Tech. <b>We will call you within 2 hours (${esc(site.callHours)}).</b></p>
  <p style="font-size:15px;line-height:1.6;margin:0 0 20px;color:#4A6563">If you want to talk sooner, just send us a message on WhatsApp or call us directly.</p>
  <div style="margin:0 0 20px">
    ${button(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Hi ZERO DOT Tech, I just filled the form on your website.")}`, "WhatsApp us", "#25D366", "#063B1C")}
    ${button(`tel:${site.phoneE164}`, "Call " + site.phoneDisplay, BRAND)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4FAF9;border-radius:12px;padding:4px 16px">
    ${row("Phone / WhatsApp", esc(site.phoneDisplay))}
    ${row("Email", `<a href="mailto:${esc(env.contactEmail)}" style="color:${BRAND}">${esc(env.contactEmail)}</a>`)}
    ${row("LinkedIn", `<a href="${esc(site.linkedin)}" style="color:${BRAND}">${esc(site.linkedinLabel)}</a>`)}
    ${row("Location", esc(site.locationLine))}
  </table>
  <p style="font-size:15px;margin:20px 0 0">Warm regards,<br><b>${esc(site.founder)}</b><br><span style="color:#4A6563">Founder, ZERO DOT Tech</span></p>`;

  return {
    subject: "Thank you for contacting ZERO DOT Tech",
    html: layout("Thank you", body),
    text: `Hi ${first},\n\nThank you for contacting ZERO DOT Tech. We will call you within 2 hours (${site.callHours}).\n\nPhone / WhatsApp: ${site.phoneDisplay}\nEmail: ${env.contactEmail}\nLinkedIn: ${site.linkedin}\n\nWarm regards,\n${site.founder}\nZERO DOT Tech`,
  };
}

/** Sends both emails. Returns what worked, never throws. */
export async function sendLeadEmails(lead: Lead) {
  const client = getResend();
  if (!client) return { owner: false, customer: false, configured: false };

  const owner = ownerEmail(lead);
  const ownerRes = await client.emails
    .send({
      from: env.resendFrom,
      to: [env.leadsNotifyEmail],
      replyTo: lead.email,
      subject: owner.subject,
      html: owner.html,
      text: owner.text,
    })
    .catch((e: unknown) => ({ data: null, error: e }));
  if (ownerRes.error) console.error("[email] owner email failed:", ownerRes.error);

  let customerOk = false;
  if (lead.email) {
    const c = customerEmail(lead);
    const res = await client.emails
      .send({ from: env.resendFrom, to: [lead.email], replyTo: env.contactEmail, subject: c.subject, html: c.html, text: c.text })
      .catch((e: unknown) => ({ data: null, error: e }));
    if (res.error) console.error("[email] customer auto-reply failed:", res.error);
    customerOk = !res.error;
  }

  return { owner: !ownerRes.error, customer: customerOk, configured: true };
}
