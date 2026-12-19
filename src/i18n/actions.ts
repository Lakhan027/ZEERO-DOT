"use server";

import { cookies } from "next/headers";
import { LANG_COOKIE } from "./core";

/** Remember the visitor's language for a year. */
export async function setLanguage(lang: string) {
  (await cookies()).set(LANG_COOKIE, lang === "hi" || lang === "raj" || lang === "mum" ? lang : "en", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
}
