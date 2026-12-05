"use client";

import { LANG_COOKIE } from "@/i18n/config";
import { useLang } from "@/i18n/LangProvider";
import { sfx } from "@/lib/sfx";

/** Switches between English and Arabic. The choice is remembered for a year. */
export default function LangToggle({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const lang = useLang();
  const next = lang === "ar" ? "en" : "ar";
  const switchTo = () => {
    sfx.select();
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    // A full reload re-renders every page part (text, direction and fonts) in the new language.
    window.location.reload();
  };
  return (
    <button
      type="button"
      onClick={switchTo}
      lang={next}
      aria-label={next === "ar" ? "التبديل إلى العربية" : "Switch to English"}
      className={`inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-semibold ring-1 transition-colors ${
        light ? "text-ivory ring-ivory/30 hover:bg-ivory/10 hover:ring-gold-light" : "text-navy-900 ring-navy-900/20 hover:ring-gold hover:text-gold-deep"
      } ${className}`}
    >
      {next === "ar" ? <span className="font-[family-name:var(--font-ar-body)]">العربية</span> : "English"}
    </button>
  );
}
