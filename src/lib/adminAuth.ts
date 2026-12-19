/**
 * Admin login, kept simple and safe:
 *  - One password, stored in the ADMIN_PASSWORD environment variable.
 *  - After login we set a signed cookie (HttpOnly, Secure, SameSite=Strict)
 *    that lasts 7 days. The signature uses ADMIN_SESSION_SECRET, so the
 *    cookie cannot be faked.
 *  - Changing the password or secret logs everyone out.
 */
import "server-only";
import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "./env";

export const ADMIN_COOKIE = "kt_admin";
const SESSION_DAYS = 7;

const sha256 = (s: string) => createHash("sha256").update(s).digest();

function secret() {
  if (!env.adminPassword) return null;
  // Mixing in the password means a password change ends old sessions.
  return `${env.adminSessionSecret ?? "kt-dev-secret"}|${createHash("sha256").update(env.adminPassword).digest("hex")}`;
}

function sign(payload: string) {
  const s = secret();
  if (!s) return null;
  return createHmac("sha256", s).update(payload).digest("base64url");
}

/** Constant-time password check (does not leak length or content via timing). */
export function passwordMatches(input: string) {
  if (!env.adminPassword) return false;
  return timingSafeEqual(sha256(input), sha256(env.adminPassword));
}

export function adminConfigured() {
  return Boolean(env.adminPassword && (env.adminSessionSecret || !env.isProd));
}

export async function createAdminSession() {
  const exp = Date.now() + SESSION_DAYS * 86400_000;
  const sig = sign(`admin:${exp}`);
  if (!sig) throw new Error("ADMIN_PASSWORD is not set");
  (await cookies()).set(ADMIN_COOKIE, `${exp}.${sig}`, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DAYS * 86400,
  });
}

export async function destroyAdminSession() {
  (await cookies()).delete(ADMIN_COOKIE);
}

export function verifyToken(token: string | undefined) {
  if (!token || !adminConfigured()) return false;
  const [expStr, sig] = token.split(".");
  const exp = Number(expStr);
  if (!exp || !sig || exp < Date.now()) return false;
  const expected = sign(`admin:${exp}`);
  if (!expected) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAdmin() {
  return verifyToken((await cookies()).get(ADMIN_COOKIE)?.value);
}

/** Use at the top of every admin page / action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
