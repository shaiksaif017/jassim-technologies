"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getSite, whatsappUrl, type Service } from "@/content/site";
import { useI18n } from "@/i18n/LangProvider";
import { ArrowIcon, CheckIcon, CloseIcon, WhatsAppIcon } from "../ui/Icons";
import ServicesCarousel from "./ServicesCarousel";

/** A glass card that tilts in 3D toward the pointer, with a moving highlight and the illustration lifted forward. */
function TiltCard({ service, index, onOpen }: { service: Service; index: number; onOpen: () => void }) {
  const { tr } = useI18n();
  const ref = useRef<HTMLButtonElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-4px)`;
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-haspopup="dialog"
      className="glass-card metal-edge group flex h-full w-full flex-col p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:p-6 text-start"
    >
      <span aria-hidden className="glass-hotspot" />
      <span aria-hidden className="glass-shine" />
      <span className="relative flex items-start justify-between">
        <span className="font-[family-name:var(--an-font-display)] text-sm font-semibold text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-900/10 text-navy-900 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-navy-950">
          <ArrowIcon className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
        </span>
      </span>
      <span className="relative mt-4 block transition-transform duration-700 [transform:translateZ(40px)] group-hover:scale-[1.06]">
        <span aria-hidden className="absolute inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgba(212,243,228,0.75),transparent)]" />
        <span className="relative block aspect-square">
          <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 240px, 45vw" className="rounded-2xl object-contain drop-shadow-[0_18px_20px_rgba(7,26,20,0.25)]" />
        </span>
      </span>
      <span className="relative mt-5 block font-[family-name:var(--an-font-display)] text-[1rem] font-semibold leading-snug text-navy-900 sm:text-[1.15rem]">{service.name}</span>
      <span className="relative mt-2 block text-[0.8rem] leading-relaxed text-slate sm:text-sm">{service.short}</span>
      <span className="relative mt-auto pt-5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold-deep">{tr("View details", "عرض التفاصيل")}</span>
    </button>
  );
}

export function ServiceDialog({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const { tr } = useI18n();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (service && !d.open) d.showModal();
    if (!service && d.open) d.close();
  }, [service]);

  return (
    <dialog
      ref={ref}
      className="an-dialog m-auto"
      aria-labelledby="service-dialog-title"
      onClose={() => { if (!ref.current?.open) onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {service && (
        <div className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[28px] bg-ivory shadow-2xl">
          <button type="button" onClick={onClose} aria-label={tr("Close", "إغلاق")} className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-navy-900 shadow ring-1 ring-navy-900/10 transition-colors hover:bg-gold hover:text-navy-950">
            <CloseIcon />
          </button>
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-navy-grad relative flex min-h-[240px] items-center justify-center p-10 md:min-h-full">
              <div aria-hidden className="an-spin-slow absolute h-[78%] w-[78%] max-w-[340px] rounded-full border border-dashed border-gold/30" />
              <div aria-hidden className="absolute h-[60%] w-[60%] max-w-[260px] rounded-full bg-[radial-gradient(closest-side,rgba(212,243,228,0.35),transparent)]" />
              <div className="relative aspect-square w-full max-w-[300px]">
                <Image src={service.image} alt={service.name} fill sizes="300px" className="rounded-3xl object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]" />
              </div>
            </div>
            <div className="p-7 sm:p-10">
              <p className="t-eyebrow">{tr("Service", "الخدمة")}</p>
              <h2 id="service-dialog-title" className="t-h3 mt-3 text-navy-900">{service.name}</h2>
              <p className="mt-2 font-semibold text-gold-deep">{service.short}</p>
              <p className="t-body mt-5">{service.summary}</p>
              <div className="mt-7 grid gap-7 sm:grid-cols-2">
                <div>
                  <p className="t-label">{tr("Includes", "يشمل")}</p>
                  <ul className="mt-3 space-y-2">
                    {service.includes.map((i) => (
                      <li key={i} className="flex gap-2.5 text-sm text-ink"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{i}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="t-label">{tr("How it works", "كيف نعمل")}</p>
                  <ol className="mt-3 space-y-2">
                    {service.steps.map((s, i) => (
                      <li key={s} className="flex gap-2.5 text-sm text-ink">
                        <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.6rem] font-bold text-gold-light">{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href={`/contact?service=${service.slug}`} onClick={onClose} className="btn btn-gold">{tr("Start this project", "ابدأ هذا المشروع")}</Link>
                <a href={whatsappUrl(tr(`Hello Jassim Al Hajri Technologies, I would like to know more about ${service.name}.`, `مرحباً جاسم الهاجري للتقنيات، أرغب في معرفة المزيد عن ${service.name}.`))} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <WhatsAppIcon className="h-4 w-4 text-[#1faa59]" /> {tr("Ask on WhatsApp", "اسأل عبر واتساب")}
                </a>
              </div>
              <p className="mt-6 text-xs text-slate">{tr("Scope and timeline are confirmed with you before any work starts.", "نؤكد معك نطاق العمل والجدول الزمني قبل البدء.")}</p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function ServicesGrid({ limit }: { limit?: number }) {
  const { lang } = useI18n();
  const { services } = getSite(lang);
  const [active, setActive] = useState<Service | null>(null);
  const list = limit ? services.slice(0, limit) : services;
  return (
    <>
      {/* Phones: rotating liquid-glass carousel. Tablets and up: the 3D tilt grid. */}
      <ServicesCarousel className="md:hidden" onOpen={setActive} />
      <ul className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
        {list.map((s, i) => (
          <li key={s.slug} className="[perspective:1000px]">
            <TiltCard service={s} index={i} onOpen={() => setActive(s)} />
          </li>
        ))}
      </ul>
      <ServiceDialog service={active} onClose={() => setActive(null)} />
    </>
  );
}
