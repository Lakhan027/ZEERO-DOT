/** Server side: which language is the visitor using, and the translate function. */
import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { LANG_COOKIE, makeT, type Lang } from "./core";
import { dictFor } from "./dicts";

export const getLang = cache(async (): Promise<Lang> => {
  const v = (await cookies()).get(LANG_COOKIE)?.value;
  return v === "hi" || v === "raj" || v === "mum" ? v : "en";
});

const warned = new Set<string>();

export const getT = cache(async () => {
  const lang = await getLang();
  return makeT(
    dictFor(lang),
    process.env.NODE_ENV === "production"
      ? undefined
      : (text) => {
          // While developing: tell me which texts still have no Hindi version.
          if (!warned.has(text)) {
            warned.add(text);
            console.warn(`[i18n] no Hindi for: ${text}`);
          }
        },
  );
});
