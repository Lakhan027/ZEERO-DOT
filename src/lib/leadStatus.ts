/** Lead statuses used in the admin panel (must match the SQL check in supabase/schema.sql). */
export const leadStatuses = [
  { value: "new", label: "New", className: "bg-blue-100 text-blue-800" },
  { value: "contacted", label: "Contacted", className: "bg-amber-100 text-amber-900" },
  { value: "demo_shown", label: "Demo shown", className: "bg-purple-100 text-purple-800" },
  { value: "won", label: "Won", className: "bg-green-100 text-green-800" },
  { value: "lost", label: "Lost", className: "bg-gray-200 text-gray-700" },
] as const;

export type LeadStatus = (typeof leadStatuses)[number]["value"];
export const leadStatusValues = leadStatuses.map((s) => s.value) as [LeadStatus, ...LeadStatus[]];
export const statusLabel = (v: string) => leadStatuses.find((s) => s.value === v)?.label ?? v;
