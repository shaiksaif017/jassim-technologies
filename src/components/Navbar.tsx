"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSite } from "@/content/site";
import { useI18n } from "@/i18n/LangProvider";
import LangToggle from "./LangToggle";

/** Brand lockup: the official monogram plus the wordmark set in the logo's typefaces. */
function Lockup({ light, ar }: { light: boolean; ar: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/brand/jt-mark.svg"
        alt=""
        width={200}
        height={200}
        sizes="56px"
        priority
        className="h-11 w-auto lg:h-12"
      />
      {ar ? (
        <span className="leading-none">
          <span className="block font-[family-name:var(--an-font-display)] text-[1.45rem] font-bold lg:text-[1.6rem]">
            <span className={light ? "text-ivory" : "text-navy-900"}>جاسم</span> <span className="text-metal">الهاجري</span>
          </span>
          <span className={`block text-[0.8rem] font-semibold ${light ? "text-ivory/80" : "text-navy-800"}`}>للتقنيات</span>
        </span>
      ) : (
        <span className="leading-none">
          <span className="block font-[family-name:var(--an-font-display)] text-[1.2rem] font-bold tracking-[0.04em] lg:text-[1.35rem]">
            <span className={light ? "text-ivory" : "text-navy-900"}>JASSIM</span> <span className="text-metal">AL HAJRI</span>
          </span>
          <span className={`mt-1 block text-[0.56rem] font-semibold tracking-[0.42em] ${light ? "text-ivory/80" : "text-navy-800"}`}>TECHNOLOGIES</span>
        </span>
      )}
    </span>
  );
}

export default function Navbar() {
  const { lang, tr } = useI18n();
  const { nav, primaryCta } = getSite(lang);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, make the page inert, move focus in, close on Escape, restore focus.
  useEffect(() => {
    const behind = [document.getElementById("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    document.body.style.overflow = open ? "hidden" : "";
    behind.forEach((el) => (el.inert = open));
    if (open) requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>("a")?.focus());
    else if (wasOpen.current) toggleRef.current?.focus();
    wasOpen.current = open;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Every page opens on a dark hero, so the header is light-on-dark until the page scrolls.
  const solid = scrolled && !open;
  const light = !solid;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          solid ? "bg-ivory/90 shadow-[0_1px_0_rgba(7,26,20,0.08),0_12px_30px_-24px_rgba(7,26,20,0.5)] backdrop-blur-md" : open ? "bg-navy-950" : "bg-transparent"
        }`}
      >
        <div className="an-container flex h-[78px] items-center justify-between gap-6 lg:h-[88px]">
          <Link href="/" aria-label={tr("Jassim Al Hajri Technologies — home", "جاسم الهاجري للتقنيات — الرئيسية")} className="relative z-10 shrink-0">
            <Lockup light={light} ar={lang === "ar"} />
          </Link>

          <nav aria-label={tr("Primary", "القائمة الرئيسية")} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`group relative whitespace-nowrap py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      light ? (isActive(item.href) ? "text-ivory" : "text-ivory/75 hover:text-ivory") : isActive(item.href) ? "text-navy-900" : "text-slate hover:text-navy-900"
                    }`}
                  >
                    {item.label}
                    <span className={`absolute -bottom-0.5 start-0 h-[1.5px] w-full origin-left rtl:origin-right bg-gold transition-transform duration-500 group-hover:scale-x-100 ${isActive(item.href) ? "scale-x-100" : "scale-x-0"}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LangToggle light={light} className="hidden sm:inline-flex" />
            <Link href={primaryCta.href} className="btn btn-gold btn-sm hidden md:inline-flex">
              {primaryCta.label}
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="relative z-10 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-label={open ? tr("Close menu", "إغلاق القائمة") : tr("Open menu", "فتح القائمة")}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-7">
                <span className={`absolute left-0 h-[2px] w-7 transition-all duration-500 ${light ? "bg-ivory" : "bg-navy-900"} ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-[2px] bg-gold transition-all duration-500 ${open ? "w-0 opacity-0" : "w-5 opacity-100"}`} />
                <span className={`absolute left-0 h-[2px] w-7 transition-all duration-500 ${light ? "bg-ivory" : "bg-navy-900"} ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal={open}
        aria-label={tr("Site menu", "قائمة الموقع")}
        className={`bg-navy-grad on-dark fixed inset-0 top-[78px] z-40 text-ivory lg:hidden ${
          open ? "visible opacity-100 [transition:opacity_0.45s]" : "invisible opacity-0 [transition:opacity_0.45s,visibility_0s_0.45s]"
        }`}
      >
        <nav aria-label={tr("Mobile", "قائمة الهاتف")} className="an-container flex h-full flex-col justify-between overflow-y-auto pb-10 pt-6">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="hairline-b">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-baseline gap-5 py-4 transition-colors hover:text-gold-light ${isActive(item.href) ? "text-gold-light" : ""}`}
                >
                  <span className="t-label w-6 !text-gold-light">0{i + 1}</span>
                  <span className="font-[family-name:var(--an-font-display)] text-[1.9rem] leading-none">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3">
            <Link href={primaryCta.href} onClick={() => setOpen(false)} className="btn btn-gold w-full">
              {primaryCta.label}
            </Link>
            <LangToggle light className="w-full !h-12" />
          </div>
        </nav>
      </div>
    </>
  );
}
