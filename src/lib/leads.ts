/**
 * What happens when someone sends the contact form:
 *   1. Save the lead in Supabase ("leads" table)
 *   2. Email you the details (Resend)
 *   3. Email the customer a thank-you (if they gave an email)
 * The visitor sees "success" if the lead was saved OR you were emailed,
 * so no enquiry is ever silently lost.
 */
import "server-only";
import type { Lead } from "./leadSchema";
import { getSupabase } from "./supabase";
import { sendLeadEmails } from "./email";
import { env } from "./env";

export type CreateLeadResult =
  | { ok: true; saved: boolean; ownerEmailed: boolean; customerEmailed: boolean }
  | { ok: false; reason: "not_configured" | "failed" };

export async function createLead(lead: Lead): Promise<CreateLeadResult> {
  // 1. Save to database
  let saved = false;
  const db = getSupabase();
  if (db) {
    const { error } = await db.from("leads").insert({
      name: lead.name,
      phone: lead.phone,
      email: lead.email ?? null,
      business_name: lead.businessName ?? null,
      business_type: lead.businessType ?? null,
      services: lead.services,
      budget: lead.budget ?? null,
      preferred_contact: lead.preferredContact,
      message: lead.message ?? null,
      source_page: lead.sourcePage ?? null,
      form_type: lead.formType,
    });
    if (error) console.error("[leads] Supabase insert failed:", error.message);
    saved = !error;
  }

  // 2 + 3. Emails
  const mail = await sendLeadEmails(lead);

  if (!db && !mail.configured) {
    // Nothing is set up yet (normal while building on your computer).
    if (!env.isProd) {
      console.info("[leads] DEV MODE - no Supabase/Resend keys. Lead received:", lead);
      return { ok: true, saved: false, ownerEmailed: false, customerEmailed: false };
    }
    console.error("[leads] Neither Supabase nor Resend is configured in production!");
    return { ok: false, reason: "not_configured" };
  }

  if (!saved && !mail.owner) return { ok: false, reason: "failed" };
  return { ok: true, saved, ownerEmailed: mail.owner, customerEmailed: mail.customer };
}
