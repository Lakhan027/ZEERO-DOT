/**
 * Language system (English / Hindi / Rajasthani).
 *
 * How it works, in simple words:
 *  - All text in the code is written in English.
 *  - t("English text") looks it up in the Hindi dictionary (src/i18n/hi.ts).
 *    If the Hindi version is missing, the English text is shown, so nothing breaks.
 *  - t.deep(data) does the same for every text inside a list or object
 *    (ids, links and numbers are left alone).
 */
export type Lang = "en" | "hi" | "raj" | "mum";

/** Hindi, Rajasthani and Mumbai-style Hindi are all written in Devanagari. */
export const isIndic = (lang: Lang) => lang !== "en";
export type Dict = Record<string, string>;

export const LANG_COOKIE = "kt_lang";

export type TFn = {
  /** Translate one text. Use {name} placeholders for values: t("Save {amount}", { amount: "₹500" }) */
  (text: string, vars?: Record<string, string | number>): string;
  /** Translate every text inside an array or object. */
  deep: <T>(value: T) => T;
};

export function makeT(dict?: Dict, onMissing?: (text: string) => void): TFn {
  const fill = (s: string, vars?: Record<string, string | number>) =>
    vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

  const t = ((text: string, vars?: Record<string, string | number>) => {
    if (!dict) return fill(text, vars);
    const hit = dict[text];
    if (hit === undefined && onMissing && /[A-Za-z]{3}/.test(text)) onMissing(text);
    return fill(hit ?? text, vars);
  }) as TFn;

  const deep = (v: unknown): unknown => {
    if (!dict) return v;
    if (typeof v === "string") return dict[v] ?? v;
    if (Array.isArray(v)) return v.map(deep);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x)]));
    return v;
  };
  t.deep = deep as TFn["deep"];
  return t;
}
