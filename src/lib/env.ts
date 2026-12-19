/**
 * Reads secret settings from environment variables (.env.local on your
 * computer, "Environment Variables" on Vercel). Server-only: never sent
 * to the browser.
 */
import "server-only";

const read = (k: string) => {
  const v = process.env[k];
  return v && v.trim() ? v.trim() : undefined;
};

export const env = {
  supabaseUrl: read("SUPABASE_URL"),
  supabaseServiceKey: read("SUPABASE_SERVICE_ROLE_KEY"),

  resendApiKey: read("RESEND_API_KEY"),
  /** e.g. "ZERO DOT Tech <hello@zerodot.tech>" - must be on a domain verified in Resend */
  resendFrom: read("RESEND_FROM_EMAIL") ?? "ZERO DOT Tech <onboarding@resend.dev>",

  /** Where new-lead emails go */
  contactEmail: read("CONTACT_EMAIL") ?? "lakhanpurohit27@hotmail.com",
  leadsNotifyEmail: read("LEADS_NOTIFY_EMAIL") ?? read("CONTACT_EMAIL") ?? "lakhanpurohit27@hotmail.com",

  adminPassword: read("ADMIN_PASSWORD"),
  adminSessionSecret: read("ADMIN_SESSION_SECRET"),

  isProd: process.env.NODE_ENV === "production",
};

export const hasSupabase = () => Boolean(env.supabaseUrl && env.supabaseServiceKey);
export const hasResend = () => Boolean(env.resendApiKey);
