"use server";

/**
 * Admin server actions: login, logout, update a lead.
 * Every action that changes data checks the admin cookie first.
 */
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { adminConfigured, createAdminSession, destroyAdminSession, passwordMatches, requireAdmin } from "@/lib/adminAuth";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { getSupabase } from "@/lib/supabase";
import { leadStatusValues } from "@/lib/leadStatus";

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) {
    return { error: "Admin is not set up. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to your environment variables." };
  }
  const ip = clientIp(await headers());
  const limit = rateLimit(`admin-login:${ip}`, 5, 15 * 60_000);
  if (!limit.allowed) return { error: `Too many tries. Please wait ${Math.ceil(limit.retryAfterSec / 60)} minutes.` };

  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Wrong password. Please try again." };
  }
  await createAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroyAdminSession();
  redirect("/admin/login");
}

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(leadStatusValues).optional(),
  notes: z.string().max(5000).optional(),
});

export async function updateLeadAction(input: z.input<typeof updateSchema>): Promise<{ ok: boolean; error?: string }> {
  await requireAdmin();
  const parsed = updateSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid data" };

  const db = getSupabase();
  if (!db) return { ok: false, error: "Database is not connected" };

  const { id, ...fields } = parsed.data;
  const patch: Record<string, string | null> = {};
  if (fields.status) patch.status = fields.status;
  if (fields.notes !== undefined) patch.notes = fields.notes.trim() || null;
  if (!Object.keys(patch).length) return { ok: true };

  const { error } = await db.from("leads").update(patch).eq("id", id);
  if (error) {
    console.error("[admin] update failed:", error.message);
    return { ok: false, error: "Could not save. Please try again." };
  }
  revalidatePath("/admin");
  return { ok: true };
}
