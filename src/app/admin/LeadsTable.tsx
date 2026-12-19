"use client";

/**
 * Leads list for the admin panel. Each lead is a card (works well on phones):
 * change status, add notes, and Call / WhatsApp / Email in one tap.
 */
import { useState, useTransition } from "react";
import type { LeadRow } from "@/lib/supabase";
import { leadStatuses, type LeadStatus } from "@/lib/leadStatus";
import { serviceTitle } from "@/content/services";
import { businessTypeLabel } from "@/content/businessTypes";
import { budgetOptions, contactMethods } from "@/content/pricing";
import { waLinkTo } from "@/lib/whatsapp";
import { Icon, WhatsAppIcon } from "@/components/Icon";
import { updateLeadAction } from "./actions";

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

function timeAgo(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const h = Math.round(mins / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.round(h / 24);
  return `${d} day${d > 1 ? "s" : ""} ago`;
}

const formTypeLabel: Record<string, string> = { full: "Contact form", quick: "Home form", calculator: "Price calculator", chat: "Chat" };

function LeadCard({ lead }: { lead: LeadRow }) {
  const [status, setStatus] = useState(lead.status as LeadStatus);
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [savedNotes, setSavedNotes] = useState(lead.notes ?? "");
  const [msg, setMsg] = useState<{ text: string; error?: boolean } | null>(null);
  const [pending, start] = useTransition();
  const statusInfo = leadStatuses.find((s) => s.value === status);

  const save = (patch: { status?: LeadStatus; notes?: string }, okText: string) =>
    start(async () => {
      const res = await updateLeadAction({ id: lead.id, ...patch });
      setMsg(res.ok ? { text: okText } : { text: res.error ?? "Could not save", error: true });
      if (res.ok && patch.notes !== undefined) setSavedNotes(patch.notes);
      if (!res.ok && patch.status) setStatus(lead.status as LeadStatus);
      setTimeout(() => setMsg(null), 2500);
    });

  const first = lead.name.split(" ")[0];
  const wa = waLinkTo(lead.phone, `Hi ${first}, this is Lakhan from ZERO DOT Tech. Thank you for your enquiry. When is a good time to talk?`);
  const prefers = contactMethods.find((c) => c.value === lead.preferred_contact)?.label;

  return (
    <article className="card flex flex-col gap-4 p-4 sm:p-5" aria-labelledby={`lead-${lead.id}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`lead-${lead.id}`} className="text-lg font-bold text-brand">
            {lead.name}
            {lead.business_name && <span className="font-medium text-ink-soft"> · {lead.business_name}</span>}
          </h2>
          <p className="text-sm text-ink-soft">
            <time dateTime={lead.created_at} title={fmtDate(lead.created_at)}>{timeAgo(lead.created_at)}</time>
            {" · "}{fmtDate(lead.created_at)}
            {" · "}{formTypeLabel[lead.form_type] ?? lead.form_type}
            {lead.source_page && <> ({lead.source_page})</>}
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusInfo?.className ?? ""}`}>{statusInfo?.label ?? status}</span>
      </div>

      <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div><dt className="text-ink-soft">Phone</dt><dd className="font-semibold">+91 {lead.phone}</dd></div>
        {lead.email && <div className="min-w-0"><dt className="text-ink-soft">Email</dt><dd className="break-all font-semibold">{lead.email}</dd></div>}
        {lead.business_type && <div><dt className="text-ink-soft">Business type</dt><dd className="font-semibold">{businessTypeLabel(lead.business_type)}</dd></div>}
        {lead.budget && <div><dt className="text-ink-soft">Budget</dt><dd className="font-semibold">{budgetOptions.find((b) => b.value === lead.budget)?.label ?? lead.budget}</dd></div>}
        {prefers && <div><dt className="text-ink-soft">Prefers</dt><dd className="font-semibold">{prefers}</dd></div>}
        {lead.services?.length > 0 && (
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-ink-soft">Services</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {lead.services.map((s) => <span key={s} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent-text">{serviceTitle(s)}</span>)}
            </dd>
          </div>
        )}
      </dl>

      {lead.message && <p className="whitespace-pre-wrap rounded-xl bg-ground p-3 text-sm">{lead.message}</p>}

      <div className="flex flex-wrap gap-2">
        <a href={`tel:+91${lead.phone}`} className="btn btn-sm btn-brand"><Icon name="call" size={16} /> Call</a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-whatsapp"><WhatsAppIcon size={16} /> WhatsApp</a>
        {lead.email && (
          <a href={`mailto:${lead.email}?subject=${encodeURIComponent("Your enquiry with ZERO DOT Tech")}`} className="btn btn-sm btn-outline"><Icon name="mail" size={16} /> Email</a>
        )}
      </div>

      <div className="grid gap-3 border-t border-line pt-4 sm:grid-cols-[200px_1fr]">
        <div>
          <label htmlFor={`status-${lead.id}`} className="label">Status</label>
          <select
            id={`status-${lead.id}`}
            className="input"
            value={status}
            disabled={pending}
            onChange={(e) => {
              const v = e.target.value as LeadStatus;
              setStatus(v);
              save({ status: v }, "Status saved ✓");
            }}
          >
            {leadStatuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`notes-${lead.id}`} className="label">Notes (only you can see)</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <textarea
              id={`notes-${lead.id}`}
              className="input min-h-12 flex-1"
              rows={2}
              maxLength={5000}
              value={notes}
              placeholder="e.g. Called on Monday, wants demo on Friday"
              onChange={(e) => setNotes(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-sm btn-accent self-start"
              disabled={pending || notes === savedNotes}
              onClick={() => save({ notes }, "Notes saved ✓")}
            >
              Save notes
            </button>
          </div>
        </div>
      </div>
      <p aria-live="polite" className={`min-h-5 text-sm font-medium ${msg?.error ? "text-red-700" : "text-green-700"}`}>
        {pending ? "Saving…" : msg?.text}
      </p>
    </article>
  );
}

export function LeadsTable({ leads }: { leads: LeadRow[] }) {
  if (!leads.length) {
    return (
      <div className="card flex flex-col items-center gap-2 p-10 text-center">
        <Icon name="users" size={36} className="text-ink-soft" />
        <p className="font-semibold text-brand">No leads here yet</p>
        <p className="text-sm text-ink-soft">New enquiries from the website will show up here.</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      {leads.map((l) => <LeadCard key={l.id} lead={l} />)}
    </div>
  );
}
