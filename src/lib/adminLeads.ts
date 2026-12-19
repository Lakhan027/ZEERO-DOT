/** Reads leads for the admin panel and the CSV export. */
import "server-only";
import { getSupabase, type LeadRow } from "./supabase";
import { leadStatusValues, type LeadStatus } from "./leadStatus";

export type LeadFilters = { q?: string; status?: string };

/** Removes characters that have special meaning in Supabase filters. */
const cleanSearch = (q: string) => q.replace(/[%,()*\\:."']/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);

export async function fetchLeads({ q, status }: LeadFilters, limit = 1000) {
  const db = getSupabase();
  if (!db) return { configured: false as const, leads: [] as LeadRow[], error: null };

  let query = db.from("leads").select("*").order("created_at", { ascending: false }).limit(limit);

  if (status && (leadStatusValues as string[]).includes(status)) query = query.eq("status", status as LeadStatus);

  const term = q ? cleanSearch(q) : "";
  if (term) {
    const digits = term.replace(/\D/g, "");
    const ors = [`name.ilike.%${term}%`, `business_name.ilike.%${term}%`, `email.ilike.%${term}%`, `message.ilike.%${term}%`];
    if (digits.length >= 3) ors.push(`phone.ilike.%${digits.slice(-10)}%`);
    query = query.or(ors.join(","));
  }

  const { data, error } = await query;
  if (error) console.error("[admin] fetch leads failed:", error.message);
  return { configured: true as const, leads: (data ?? []) as LeadRow[], error: error?.message ?? null };
}

/** Number of leads per status, for the filter tabs. */
export async function countByStatus() {
  const db = getSupabase();
  const counts: Record<string, number> = { all: 0 };
  if (!db) return counts;
  const { data } = await db.from("leads").select("status").limit(10000);
  for (const row of data ?? []) {
    counts.all++;
    counts[row.status] = (counts[row.status] ?? 0) + 1;
  }
  return counts;
}
