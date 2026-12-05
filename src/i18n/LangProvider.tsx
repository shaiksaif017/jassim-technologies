"use client";

import { createContext, useContext, useMemo } from "react";
import { DEFAULT_LANG, translator, type Lang } from "./config";

const LangContext = createContext<Lang>(DEFAULT_LANG);

export default function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Language plus an inline translator, for client components. */
export function useI18n() {
  const lang = useLang();
  return useMemo(() => ({ lang, tr: translator(lang) }), [lang]);
}
