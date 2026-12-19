"use client";

/** Client side: gives components the language and the translate function. */
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { makeT, type Dict, type Lang, type TFn } from "./core";

const Ctx = createContext<{ lang: Lang; t: TFn }>({ lang: "en", t: makeT() });

/** `dict` is only sent for Hindi, so English visitors download no translation data. */
export function LangProvider({ lang, dict, children }: { lang: Lang; dict?: Dict; children: ReactNode }) {
  const value = useMemo(() => ({ lang, t: makeT(dict) }), [lang, dict]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useT = () => useContext(Ctx).t;
export const useLang = () => useContext(Ctx).lang;
