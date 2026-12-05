/**
 * Two languages: English (default) and Arabic (right-to-left).
 * The visitor's choice is kept in the "lang" cookie, so the server renders the right language on first paint.
 */
export type Lang = "en" | "ar";
export const LANGS: readonly Lang[] = ["en", "ar"];
export const DEFAULT_LANG: Lang = "en";
export const LANG_COOKIE = "lang";

export const isLang = (v: unknown): v is Lang => v === "en" || v === "ar";
export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

/** A piece of text in both languages. */
export type T2 = { en: string; ar: string };
export const t2 = (en: string, ar: string): T2 => ({ en, ar });

const isT2 = (x: unknown): x is T2 =>
  !!x && typeof x === "object" && !Array.isArray(x) && Object.keys(x).length === 2 && "en" in x && "ar" in x;

/** Turns every {en, ar} pair inside a value into the string for one language. */
export type Resolve<X> = X extends T2 ? string : X extends (...args: never[]) => unknown ? X : X extends readonly (infer U)[] ? Resolve<U>[] : X extends object ? { [K in keyof X]: Resolve<X[K]> } : X;
export function localize<X>(x: X, lang: Lang): Resolve<X> {
  if (isT2(x)) return x[lang] as Resolve<X>;
  if (Array.isArray(x)) return x.map((v) => localize(v, lang)) as Resolve<X>;
  if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, localize(v, lang)])) as Resolve<X>;
  return x as Resolve<X>;
}

/** Inline UI strings: tr("Close", "إغلاق"). */
export const translator = (lang: Lang) => (en: string, ar: string) => (lang === "ar" ? ar : en);

/** Caches one built value per language (keeps references stable for client components). */
export function perLang<V>(build: (lang: Lang) => V): (lang: Lang) => V {
  const cache: Partial<Record<Lang, V>> = {};
  return (lang) => (cache[lang] ??= build(lang));
}
