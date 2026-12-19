import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/adminAuth";
import { countByStatus, fetchLeads } from "@/lib/adminLeads";
import { leadStatuses } from "@/lib/leadStatus";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import { logoutAction } from "./actions";
import { LeadsTable } from "./LeadsTable";

export const metadata: Metadata = { title: { absolute: "Leads | ZERO DOT Tech Admin" } };
export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function AdminPage({ searchParams }: { searchParams: SP }) {
  await requireAdmin();
  const sp = await searchParams;
  const q = one(sp.q);
  const status = one(sp.status);

  const [{ configured, leads, error }, counts] = await Promise.all([fetchLeads({ q, status }), countByStatus()]);

  const tabHref = (s: string) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (s) p.set("status", s);
    const str = p.toString();
    return `/admin${str ? `?${str}` : ""}`;
  };
  const exportHref = `/admin/export${q || status ? `?${new URLSearchParams({ ...(q && { q }), ...(status && { status }) })}` : ""}`;

  return (
    <>
      <header className="sticky top-0 z-30 bg-brand text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/admin" className="flex items-center gap-3" aria-label="ZERO DOT Tech leads">
            <Logo background="teal" height={34} />
            <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-sm font-semibold">Leads</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className="btn btn-sm btn-outline-light hidden sm:inline-flex">View site</Link>
            <form action={logoutAction}>
              <button type="submit" className="btn btn-sm btn-outline-light"><Icon name="logout" size={16} /> Log out</button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6">
        {!configured && (
          <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-900">
            <b>Database not connected.</b> Add <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to your
            environment variables (see README, step 1) and restart the site.
          </div>
        )}
        {error && (
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            Could not load leads: {error}. Did you run <code>supabase/schema.sql</code>?
          </div>
        )}

        {/* Search + export */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <form role="search" action="/admin" className="flex w-full max-w-md gap-2">
            {status && <input type="hidden" name="status" value={status} />}
            <label htmlFor="q" className="sr-only">Search leads</label>
            <div className="relative flex-1">
              <Icon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" />
              <input id="q" name="q" defaultValue={q} placeholder="Search name, phone, business…" className="input pl-10" />
            </div>
            <button type="submit" className="btn btn-brand btn-sm min-h-12">Search</button>
          </form>
          <a href={exportHref} className="btn btn-outline btn-sm min-h-12" download>
            <Icon name="download" size={18} /> Export CSV
          </a>
        </div>

        {/* Status tabs */}
        <nav aria-label="Filter by status" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex min-w-max gap-2">
            {[{ value: "", label: "All" }, ...leadStatuses].map((s) => {
              const active = status === s.value;
              return (
                <li key={s.value || "all"}>
                  <Link
                    href={tabHref(s.value)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${
                      active ? "border-brand bg-brand text-white" : "border-line bg-white text-brand hover:border-brand"
                    }`}
                  >
                    {s.label}
                    <span className={`rounded-full px-2 text-xs ${active ? "bg-white/20" : "bg-ground"}`}>
                      {counts[s.value || "all"] ?? 0}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <p className="text-sm text-ink-soft" aria-live="polite">
          Showing {leads.length} lead{leads.length === 1 ? "" : "s"}
          {q && <> for &ldquo;{q}&rdquo;</>}
          {q && (
            <> · <Link href={status ? `/admin?status=${status}` : "/admin"} className="font-semibold text-accent-text underline">clear search</Link></>
          )}
        </p>

        <LeadsTable leads={leads} />
      </main>
    </>
  );
}
