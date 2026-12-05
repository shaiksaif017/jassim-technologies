"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { contact, telUrl, whatsappUrl } from "@/content/site";
import { getCatalog, type Department } from "@/content/departments";
import { getPackages } from "@/content/doctors";
import { useI18n } from "@/i18n/LangProvider";
// Loaded only when a visitor reaches the booking step (keeps the homepage light).
const BookingForm = dynamic(() => import("../book/BookingForm"), {
  ssr: false,
  loading: () => <div className="h-[640px] animate-pulse rounded-3xl bg-white/70" aria-hidden />,
});
import DoctorCard, { DoctorMonogram, DoctorNames } from "./DoctorCard";
import DepartmentVisual from "./DepartmentVisual";
import { sfx } from "@/lib/sfx";
import { ArrowIcon, CheckIcon, CloseIcon, PhoneIcon, WhatsAppIcon } from "../ui/Icons";

export type PanelState = { slug: string; focus: "overview" | "doctors" } | null;
type View = { name: "department" } | { name: "doctor"; id: string } | { name: "book" };

/**
 * Expanded department view (a side sheet on desktop, a bottom sheet on phones):
 * service → package → project enquiry, without leaving the page.
 */
export default function DepartmentPanel({ state, onClose }: { state: PanelState; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>({ name: "department" });
  const [preferred, setPreferred] = useState<string>("");
  const { lang, tr } = useI18n();
  const { departmentBySlug, departmentNumber } = getCatalog(lang);
  const { doctorById, doctorsFor } = getPackages(lang);
  const service = departmentBySlug(state?.slug);

  // Open/close the native dialog (focus trap, Escape, inert page) and lock page scroll.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (state && !d.open) {
      setView({ name: "department" });
      setPreferred("");
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (!state && d.open) d.close();
    return () => { document.documentElement.style.overflow = ""; };
  }, [state]);

  // "View specialists" opens straight at the doctors list.
  useEffect(() => {
    if (!state || view.name !== "department") return;
    const body = bodyRef.current;
    if (!body) return;
    if (state.focus === "doctors") {
      requestAnimationFrame(() => body.querySelector<HTMLElement>("#dept-doctors")?.scrollIntoView({ block: "start" }));
    } else body.scrollTop = 0;
  }, [state, view.name]);

  const go = (v: View) => {
    setView(v);
    requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      bodyRef.current?.querySelector<HTMLElement>("[data-view-title]")?.focus();
    });
  };

  const close = () => {
    document.documentElement.style.overflow = "";
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className="dept-dialog"
      aria-labelledby="dept-panel-title"
      // A late "close" event from a previous panel must not close a panel that has just reopened.
      onClose={() => { if (!ref.current?.open) close(); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      {state && service && (
        <div className="dept-sheet">
          <header className="flex items-center justify-between gap-3 border-b border-navy-900/8 bg-ivory/95 px-5 py-3.5 backdrop-blur sm:px-7">
            {view.name === "department" ? (
              <p className="t-label !text-gold-deep">{tr("Service", "الخدمة")} {departmentNumber(service)}</p>
            ) : (
              <button type="button" onClick={() => go({ name: "department" })} className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-deep">
                <ArrowIcon className="h-4 w-4 rotate-180" /> {service.name}
              </button>
            )}
            <button type="button" onClick={close} aria-label={tr("Close", "إغلاق")} className="flex h-11 w-11 items-center justify-center rounded-full text-navy-900 ring-1 ring-navy-900/15 transition-colors hover:bg-gold hover:text-navy-950 hover:ring-gold">
              <CloseIcon />
            </button>
          </header>

          <div ref={bodyRef} className="dept-sheet__body">
            <div key={view.name + ("id" in view ? view.id : "")} className="dept-view">
              {view.name === "department" && (
                <DepartmentView
                  service={service}
                  preferred={preferred}
                  onTogglePreferred={(id) => { if (preferred !== id) sfx.select(); setPreferred((p) => (p === id ? "" : id)); }}
                  onProfile={(id) => go({ name: "doctor", id })}
                  onBook={() => go({ name: "book" })}
                />
              )}
              {view.name === "doctor" && (
                <DoctorView
                  id={view.id}
                  service={service}
                  selected={preferred === view.id}
                  onSelect={() => setPreferred((p) => (p === view.id ? "" : view.id))}
                  onBook={() => { setPreferred(view.id); go({ name: "book" }); }}
                />
              )}
              {view.name === "book" && (
                <div className="px-5 pb-10 pt-6 sm:px-8">
                  <h2 id="dept-panel-title" tabIndex={-1} data-view-title className="t-h3 text-navy-900 outline-none">{tr("Start your project", "ابدأ مشروعك")}</h2>
                  <div className="mt-4 flex flex-wrap gap-2 text-sm">
                    <span className="rounded-full bg-navy-900 px-3.5 py-1.5 font-semibold text-ivory">{service.name}</span>
                    <span className="rounded-full bg-gold/15 px-3.5 py-1.5 font-semibold text-navy-900 ring-1 ring-gold/40">
                      {doctorById(preferred)?.name ?? (doctorsFor(service.slug, { bookableOnly: true }).length ? tr("Package not chosen yet", "لم تُختر باقة بعد") : tr("We will recommend a package", "سنقترح عليك الباقة المناسبة"))}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate">{tr("You can still change the service or package below.", "يمكنك تغيير الخدمة أو الباقة أدناه.")}</p>
                  <div className="mt-6">
                    <BookingForm key={service.slug + preferred} variant="panel" initialDepartment={service.slug} initialDoctor={preferred} />
                  </div>
                </div>
              )}
            </div>
          </div>

          {view.name !== "book" && (
            <footer className="border-t border-navy-900/8 bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
              <button type="button" onClick={() => go({ name: "book" })} className="btn btn-gold w-full">
                {preferred && doctorById(preferred) ? tr(`Start a project: ${doctorById(preferred)!.name}`, `ابدأ مشروعك: ${doctorById(preferred)!.name}`) : tr("Start a project", "ابدأ مشروعك")}
                <span aria-hidden className="btn-arrow">→</span>
              </button>
            </footer>
          )}
        </div>
      )}
    </dialog>
  );
}

function DepartmentView({
  service,
  preferred,
  onTogglePreferred,
  onProfile,
  onBook,
}: {
  service: Department;
  preferred: string;
  onTogglePreferred: (id: string) => void;
  onProfile: (id: string) => void;
  onBook: () => void;
}) {
  const { lang, tr } = useI18n();
  const { departmentNumber } = getCatalog(lang);
  const list = getPackages(lang).doctorsFor(service.slug);
  return (
    <>
      <div className="dept-hero mx-5 mt-5 overflow-hidden rounded-[26px] sm:mx-7">
        <DepartmentVisual dept={service} sizes="(min-width: 768px) 540px, 100vw" className="dept-hero__img aspect-[16/11]">
          <span className="absolute left-4 top-4 rounded-full bg-navy-950/55 px-3 py-1 font-[family-name:var(--an-font-display)] text-sm font-semibold tracking-[0.12em] text-gold-light ring-1 ring-gold/40 backdrop-blur-sm">
            {departmentNumber(service)}
          </span>
        </DepartmentVisual>
      </div>

      <div className="px-5 pb-8 pt-7 sm:px-8">
        <h2 id="dept-panel-title" tabIndex={-1} data-view-title className="t-h2 !text-[clamp(1.6rem,4vw,2.2rem)] text-navy-900 outline-none">{service.name}</h2>
        <p className="mt-2 font-semibold text-gold-deep">{service.subtitle ?? service.short}</p>

        <div className="mt-5 rounded-2xl bg-pearl/70 p-4 ring-1 ring-gold/25">
          <p className="mb-3 text-[0.6rem] font-bold uppercase tracking-[0.26em] text-gold-deep">{list.length === 1 ? tr("Package", "باقة") : tr("Packages", "الباقات")}</p>
          <DoctorNames doctors={list} />
        </div>

        <p className="t-body mt-6">{service.summary}</p>

        <div className="mt-6">
          <h3 className="t-label">{tr("What's included", "ما تشمله الخدمة")}</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {service.treatments.map((i) => <li key={i} className="flex gap-2.5 text-sm text-ink"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{i}</li>)}
          </ul>
        </div>

        <section id="dept-doctors" className="mt-10 scroll-mt-4" aria-labelledby="dept-doctors-title">
          <div className="flex items-end justify-between gap-4">
            <h3 id="dept-doctors-title" className="t-h3 text-navy-900">{tr("Choose a package", "اختر باقة")}</h3>
            {list.length > 0 && <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">{list.length} {list.length === 1 ? tr("package", "باقة") : tr("packages", "باقات")}</p>}
          </div>
          {list.length ? (
            <>
              <p className="mt-2 text-sm text-slate">{tr("Pick the package closest to what you need, or leave it to us. We confirm scope with you before any work starts.", "اختر الباقة الأقرب لاحتياجك، أو اترك الاختيار لنا. نؤكد معك نطاق العمل قبل البدء.")}</p>
              <ul className="mt-4 space-y-3">
                {list.map((d) => (
                  <li key={d.id}>
                    <DoctorCard doctor={d} selected={preferred === d.id} onProfile={d.bio ? () => onProfile(d.id) : undefined} onSelect={() => onTogglePreferred(d.id)} />
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="mt-4 rounded-3xl border border-gold/35 bg-gold/[0.07] p-5">
              <p className="font-semibold text-navy-900">{tr("Packages for this service have not been listed yet.", "لم تُدرج باقات لهذه الخدمة بعد.")}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate">{tr("Send an enquiry and we will recommend the right option, or contact us directly.", "أرسل استفسارك وسنقترح الخيار المناسب، أو تواصل معنا مباشرة.")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={onBook} className="btn btn-navy btn-sm">{tr("Send an enquiry", "أرسل استفساراً")}</button>
                <a href={telUrl} className="btn btn-outline btn-sm"><PhoneIcon className="h-4 w-4" /> <span className="ltr-text">{contact.phoneDisplay}</span></a>
                <a href={whatsappUrl(tr(`Hello Jassim Al Hajri Technologies, I would like help with ${service.name}.`, `مرحباً جاسم الهاجري للتقنيات، أرغب في المساعدة بخصوص ${service.name}.`))} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-sm">
                  <WhatsAppIcon className="h-4 w-4" /> {tr("WhatsApp", "واتساب")}
                </a>
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}

function DoctorView({ id, service, selected, onSelect, onBook }: { id: string; service: Department; selected: boolean; onSelect: () => void; onBook: () => void }) {
  const { lang, tr } = useI18n();
  const { departmentBySlug } = getCatalog(lang);
  const d = getPackages(lang).doctorById(id);
  if (!d) return null;
  const depts = d.departments.map((s) => departmentBySlug(s)).filter(Boolean) as Department[];
  return (
    <div className="px-5 pb-10 pt-7 sm:px-8">
      <DoctorMonogram doctor={d} className="h-20 w-20 text-2xl" />
      <h2 id="dept-panel-title" tabIndex={-1} data-view-title className="t-h2 mt-5 !text-[clamp(1.6rem,4vw,2.2rem)] text-navy-900 outline-none">{d.name}</h2>
      <p className="mt-1.5 text-lg font-semibold text-gold-deep">{d.qualifications}</p>
      {d.position && <p className="mt-2 inline-block rounded-full bg-navy-900 px-3.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-gold-light">{d.position}</p>}
      <p className="mt-2 font-semibold text-navy-800">{d.specialisation}</p>
      {d.experience && <p className="mt-2 text-sm text-slate">{tr("Experience", "الخبرة")}: {d.experience}</p>}

      <div className="mt-5">
        <p className="t-label">{tr("Service", "الخدمة")}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {depts.map((s) => (
            <li key={s.slug} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${s.slug === service.slug ? "bg-navy-900 text-ivory" : "bg-white text-navy-900 ring-1 ring-navy-900/15"}`}>{s.name}</li>
          ))}
        </ul>
      </div>

      {d.bio && <div className="mt-6 space-y-3">{d.bio.map((p) => <p key={p} className="t-body">{p}</p>)}</div>}
      {d.highlights && (
        <ul className="mt-6 space-y-2">
          {d.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm text-ink"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{h}</li>)}
        </ul>
      )}
      {d.profileUrl && (
        <Link href={d.profileUrl} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 underline decoration-gold underline-offset-4 hover:text-gold-deep">
          {tr("Full profile", "التفاصيل الكاملة")} <ArrowIcon className="h-3.5 w-3.5" />
        </Link>
      )}

      {d.bookable ? (
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onSelect} aria-pressed={selected} className={`btn ${selected ? "btn-gold" : "btn-outline"}`}>
            {selected && <CheckIcon className="h-4 w-4" />} {selected ? tr("Selected package", "الباقة المختارة") : tr("Select this package", "اختر هذه الباقة")}
          </button>
          <button type="button" onClick={onBook} className="btn btn-navy">{tr("Start a project", "ابدأ مشروعك")} <span aria-hidden className="btn-arrow">→</span></button>
        </div>
      ) : (
        <p className="mt-8 rounded-2xl bg-pearl p-4 text-sm text-slate">{tr("This package is not available online. Please contact us.", "هذه الباقة غير متاحة عبر الإنترنت. يرجى التواصل معنا.")}</p>
      )}
    </div>
  );
}
