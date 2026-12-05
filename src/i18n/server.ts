import { cookies } from "next/headers";
import { DEFAULT_LANG, isLang, LANG_COOKIE, translator, type Lang } from "./config";

/** The visitor's language, read from the cookie (English if unset or unreadable). */
export async function getLang(): Promise<Lang> {
  try {
    const v = (await cookies()).get(LANG_COOKIE)?.value;
    return isLang(v) ? v : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

/** Language plus an inline translator, for server components. */
export async function getI18n() {
  const lang = await getLang();
  return { lang, tr: translator(lang) };
}
