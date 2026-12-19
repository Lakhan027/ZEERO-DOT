/**
 * GET /admin/export - downloads leads as a CSV file (opens in Excel / Google Sheets).
 * Uses the same search + status filter as the admin page.
 */
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/adminAuth";
import { fetchLeads } from "@/lib/adminLeads";
import { statusLabel } from "@/lib/leadStatus";
import { serviceTitle } from "@/content/services";
import { businessTypeLabel } from "@/content/businessTypes";
import { budgetOptions } from "@/content/pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Quote a CSV cell. Cells starting with = + - @ are prefixed so Excel does not run them as formulas. */
function cell(v: unknown) {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.redirect(new URL("/admin/login", req.url));

  const url = new URL(req.url);
  const { configured, leads } = await fetchLeads(
    { q: url.searchParams.get("q") ?? undefined, status: url.searchParams.get("status") ?? undefined },
    10000,
  );
  if (!configured) return new NextResponse("Database not connected", { status: 503 });

  const header = ["Date (IST)", "Name", "Phone", "Email", "Business name", "Business type", "Services", "Budget", "Preferred contact", "Message", "Status", "Notes", "Form", "Page"];
  const rows = leads.map((l) => [
    new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    l.name,
    `+91 ${l.phone}`,
    l.email,
    l.business_name,
    l.business_type ? businessTypeLabel(l.business_type) : "",
    (l.services ?? []).map(serviceTitle).join("; "),
    budgetOptions.find((b) => b.value === l.budget)?.label ?? l.budget,
    l.preferred_contact,
    l.message,
    statusLabel(l.status),
    l.notes,
    l.form_type,
    l.source_page,
  ]);

  // "﻿" makes Excel read ₹ and Hindi text correctly.
  const csv = "﻿" + [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="zerodot-leads-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
