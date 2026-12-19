/**
 * Supabase (database) connection, used ONLY on the server.
 * It uses the "service role" key, which can read/write the leads table.
 * The table has Row Level Security switched on with no public rules,
 * so nobody can read leads from the browser.
 */
import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, hasSupabase } from "./env";

export type LeadRow = {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  phone: string;
  email: string | null;
  business_name: string | null;
  business_type: string | null;
  services: string[];
  budget: string | null;
  preferred_contact: string;
  message: string | null;
  source_page: string | null;
  form_type: string;
  status: string;
  notes: string | null;
};

let client: SupabaseClient | null = null;

/** Plain-words explanation when the two Supabase settings were pasted wrongly. */
function configProblem(): string | undefined {
  const url = env.supabaseUrl ?? "";
  const key = env.supabaseServiceKey ?? "";
  if (/^postgres(ql)?:\/\//i.test(url))
    return "SUPABASE_URL is a database connection string (postgresql://...). It must be the Project URL instead, like https://abcdefgh.supabase.co (Supabase -> Project Settings -> API -> Project URL).";
  if (!/^https?:\/\//i.test(url))
    return "SUPABASE_URL must start with https:// and look like https://abcdefgh.supabase.co (Supabase -> Project Settings -> API -> Project URL).";
  if (/^https?:\/\//i.test(key))
    return "SUPABASE_SERVICE_ROLE_KEY looks like a web address. It must be the secret key (starts with sb_secret_ or eyJ...), from Supabase -> Project Settings -> API Keys.";
  if (/^sb_publishable_/i.test(key))
    return "SUPABASE_SERVICE_ROLE_KEY is the public (publishable) key. Use the secret / service_role key instead.";
  return undefined;
}

export function getSupabase(): SupabaseClient | null {
  if (!hasSupabase()) return null;
  const problem = configProblem();
  if (problem) throw new Error(`[supabase] ${problem}`);
  if (!client) {
    client = createClient(env.supabaseUrl!, env.supabaseServiceKey!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
