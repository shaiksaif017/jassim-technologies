"use client";

import { useEffect, useState } from "react";
import { sfx } from "@/lib/sfx";
import { useI18n } from "@/i18n/LangProvider";

/** Speaker button to turn the interface sound effects on or off (remembered on this device). */
export default function SoundToggle({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const { tr } = useI18n();
  const [on, setOn] = useState(true);
  useEffect(() => {
    setOn(sfx.isEnabled());
    return sfx.subscribe(setOn);
  }, []);
  const colours = tone === "light"
    ? "text-ivory/80 ring-ivory/25 hover:text-gold-light hover:ring-gold-light/60"
    : "text-navy-900 ring-navy-900/20 hover:text-gold-deep hover:ring-gold";
  return (
    <button
      type="button"
      onClick={() => { sfx.setEnabled(!on); if (!on) sfx.select(); }}
      aria-pressed={on}
      aria-label={on ? tr("Sound effects on. Turn off", "المؤثرات الصوتية مفعّلة. إيقاف") : tr("Sound effects off. Turn on", "المؤثرات الصوتية متوقفة. تشغيل")}
      title={on ? tr("Sound on", "الصوت مفعّل") : tr("Sound off", "الصوت متوقف")}
      className={`flex h-10 w-10 items-center justify-center rounded-full ring-1 transition-colors ${colours} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fillOpacity="0.15" />
        {on ? (
          <>
            <path d="M15.5 9a4 4 0 0 1 0 6" />
            <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
          </>
        ) : (
          <path d="M16 9.5l5 5M21 9.5l-5 5" />
        )}
      </svg>
    </button>
  );
}
