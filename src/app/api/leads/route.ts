/**
 * POST /api/leads - receives the contact form.
 * Checks: spam trap, too-fast submit, rate limit, then validates with zod.
 */
import { NextResponse } from "next/server";
import { HONEYPOT_FIELD, STARTED_AT_FIELD, fieldErrors, leadSchema } from "@/lib/leadSchema";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { createLead } from "@/lib/leads";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 2000; // humans need at least 2 seconds to fill the form

export async function POST(req: Request) {
  const fail = (status: number, error: string, extra: Record<string, unknown> = {}) =>
    NextResponse.json({ ok: false, error, ...extra }, { status });

  // Only accept JSON from our own site.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return fail(403, "Not allowed.");

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) return fail(413, "Your message is too long.");
    body = JSON.parse(text);
  } catch {
    return fail(400, "Something went wrong. Please try again.");
  }

  // Spam trap 1: hidden field that real people never see.
  // Spam trap 2: form sent too quickly after the page loaded.
  // We reply "ok" so bots do not learn they were blocked.
  const startedAt = Number(body[STARTED_AT_FIELD]);
  if (body[HONEYPOT_FIELD] || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  // Rate limit: 5 enquiries per 10 minutes per IP address.
  const ip = clientIp(req.headers);
  const ipLimit = rateLimit(`lead:ip:${ip}`, 5, 10 * 60_000);
  if (!ipLimit.allowed) {
    return fail(429, `Too many messages sent. Please wait a few minutes, or WhatsApp us at ${site.phoneDisplay}.`, {
      retryAfter: ipLimit.retryAfterSec,
    });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return fail(422, "Please check the highlighted fields.", { fieldErrors: fieldErrors(parsed.error) });
  }

  // Same phone number: max 3 enquiries per hour.
  const phoneLimit = rateLimit(`lead:phone:${parsed.data.phone}`, 3, 60 * 60_000);
  if (!phoneLimit.allowed) {
    return fail(429, "We already have your enquiry and will call you soon. 🙂");
  }

  const result = await createLead(parsed.data);
  if (!result.ok) {
    return fail(
      503,
      `Sorry, we could not send your message right now. Please WhatsApp or call us at ${site.phoneDisplay}.`,
    );
  }
  return NextResponse.json({ ok: true, emailed: result.customerEmailed });
}
