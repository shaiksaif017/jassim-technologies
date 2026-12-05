"use client";

import { useEffect, useRef, useState } from "react";
import { getCatalog, type Department } from "@/content/departments";
import { getPackages } from "@/content/doctors";
import { useI18n } from "@/i18n/LangProvider";
import MomentumTrack, { type MomentumTrackHandle } from "./MomentumTrack";
import DepartmentPanel, { type PanelState } from "./DepartmentPanel";
import DepartmentVisual from "./DepartmentVisual";
import { DoctorNames } from "./DoctorCard";
import { ArrowIcon } from "../ui/Icons";
import SoundToggle from "../ui/SoundToggle";
import { sfx } from "@/lib/sfx";

function DepartmentCard({ dept, index, onOpen }: { dept: Department; index: number; onOpen: (focus: "overview" | "doctors") => void }) {
  const { lang, tr } = useI18n();
  const docs = getPackages(lang).doctorsFor(dept.slug);
  const num = getCatalog(lang).departmentNumber(dept);
  return (
    <div data-card className="dept-card-wrap shrink-0 pr-4 sm:pr-5" style={{ "--i": index } as React.CSSProperties}>
      <article className="dept-card group relative flex h-full flex-col overflow-hidden rounded-[26px] bg-white ring-1 ring-navy-900/8">
        {/* 1. Department image */}
        <DepartmentVisual dept={dept} sizes="(min-width: 1024px) 370px, (min-width: 560px) 45vw, 82vw" className="aspect-[5/4]">
          <span className="absolute left-4 top-4 rounded-full bg-navy-950/55 px-3 py-1 font-[family-name:var(--an-font-display)] text-sm font-semibold tracking-[0.12em] text-gold-light ring-1 ring-gold/40 backdrop-blur-sm">
            {num}
          </span>
        </DepartmentVisual>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6">
          {/* 2. Department name */}
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.28em] text-slate">{tr("Service", "الخدمة")} {num}</p>
          <h3 className="mt-1.5 font-[family-name:var(--an-font-display)] text-[1.12rem] font-semibold leading-snug text-navy-900">
            {/* Stretched button: the whole card explores the department */}
            <button type="button" onClick={() => onOpen("overview")} className="text-start after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none">
              {dept.name}
            </button>
          </h3>
          <p className="mt-1 text-[0.78rem] font-semibold text-gold-deep">{dept.subtitle ?? dept.short}</p>

          {/* 3–4. Specialist doctors and their qualifications */}
          <div className="dept-card__doctors mt-4 rounded-2xl bg-pearl/70 px-3 py-3.5 ring-1 ring-gold/20">
            <p className="mb-2.5 text-[0.58rem] font-bold uppercase tracking-[0.26em] text-gold-deep">
              {docs.length === 1 ? tr("Package", "باقة") : tr("Packages", "الباقات")}
            </p>
            <DoctorNames doctors={docs} compact />
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-navy-900 transition-colors group-hover:text-gold-deep">
              {tr("Explore", "استكشف")} <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </span>
            <button
              type="button"
              onClick={() => onOpen("doctors")}
              className="relative z-[2] rounded-full px-3.5 py-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-navy-900 ring-1 ring-navy-900/15 transition-colors hover:bg-navy-900 hover:text-gold-light hover:ring-navy-900"
              aria-label={tr(`Choose a package for ${dept.name}`, `اختر باقة لخدمة ${dept.name}`)}
            >
              {tr("Choose package", "اختر باقة")}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function DepartmentsSection() {
  const { lang, tr } = useI18n();
  const { departments } = getCatalog(lang);
  const [panel, setPanel] = useState<PanelState>(null);
  const trackRef = useRef<MomentumTrackHandle>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Reveal the cards once, then run the light effects only while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.classList.add("is-revealed");
      el.classList.toggle("is-active", e.isIntersecting);
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="departments" className="an-section relative overflow-hidden">
      <div className="an-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[46rem]">
            <p className="t-eyebrow eyebrow-rule">{tr("Our services & packages", "خدماتنا وباقاتنا")}</p>
            <h2 className="t-h2 mt-5 text-navy-900">{tr("Four services. ", "أربع خدمات. ")}<span className="text-metal">{tr("One dedicated team.", "فريق واحد متفانٍ.")}</span></h2>
            <ol className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate" aria-label={tr("How it works", "كيف نعمل")}>
              {[tr("Choose a service", "اختر خدمة"), tr("Pick a package", "اختر باقة"), tr("Start your project", "ابدأ مشروعك")].map((s, i) => (
                <li key={s} className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-[0.65rem] font-bold text-gold-light">{i + 1}</span>{s}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex items-center gap-3">
            <span className="mr-1 hidden text-xs font-semibold uppercase tracking-[0.2em] text-slate sm:block">{tr("Drag or swipe", "اسحب للتصفح")}</span>
            <SoundToggle />
            <button type="button" onClick={() => trackRef.current?.nudge(-1)} aria-label={tr("Previous services", "الخدمات السابقة")} className="flex h-12 w-12 items-center justify-center rounded-full text-navy-900 ring-1 ring-navy-900/20 transition-colors hover:bg-navy-900 hover:text-gold-light">
              <ArrowIcon className="h-4 w-4 rotate-180" />
            </button>
            <button type="button" onClick={() => trackRef.current?.nudge(1)} aria-label={tr("Next services", "الخدمات التالية")} className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-light transition-colors hover:bg-gold hover:text-navy-950">
              <ArrowIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="dept-edges mt-12">
        <MomentumTrack ref={trackRef} label={tr("Services", "الخدمات")} paused={!!panel}>
          {departments.map((d, i) => (
            <DepartmentCard key={d.slug} dept={d} index={i} onOpen={(focus) => { sfx.select(); setPanel({ slug: d.slug, focus }); }} />
          ))}
        </MomentumTrack>
      </div>

      <DepartmentPanel state={panel} onClose={() => setPanel(null)} />
    </section>
  );
}
