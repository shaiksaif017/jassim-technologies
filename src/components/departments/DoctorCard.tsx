import { initials, type Doctor } from "@/content/doctors";
import { useI18n } from "@/i18n/LangProvider";
import { CheckIcon } from "../ui/Icons";

/** A small emerald monogram for each package. */
export function DoctorMonogram({ doctor, className = "" }: { doctor: Doctor; className?: string }) {
  return (
    <span aria-hidden className={`relative flex shrink-0 items-center justify-center rounded-full bg-navy-900 font-[family-name:var(--an-font-display)] font-semibold text-gold-light ${className}`}>
      <span className="absolute inset-[3px] rounded-full border border-gold/45" />
      {initials(doctor.name)}
    </span>
  );
}

/** Doctor names with qualifications, for the department cards and panel. */
export function DoctorNames({ doctors, compact = false }: { doctors: Doctor[]; compact?: boolean }) {
  return (
    <ul className={`dept-names grid gap-x-3 gap-y-3 ${doctors.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
      {doctors.map((d) => (
        <li key={d.id} className="dept-name min-w-0 border-s-2 border-gold/70 ps-3">
          <span className={`block font-semibold leading-snug text-navy-900 ${compact ? "text-[0.92rem]" : "text-base"}`}>{d.name}</span>
          <span className="mt-0.5 block text-[0.7rem] font-medium leading-snug tracking-wide text-slate">{d.qualifications}</span>
          {d.position && (
            <span className="mt-1.5 inline-block rounded-full bg-gold/15 px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-gold-deep ring-1 ring-gold/40">
              {d.position}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function DoctorCard({
  doctor,
  selected,
  onProfile,
  onSelect,
}: {
  doctor: Doctor;
  selected: boolean;
  onProfile?: () => void;
  onSelect: () => void;
}) {
  const { tr } = useI18n();
  return (
    <article className={`group relative flex gap-4 rounded-3xl bg-white p-4 ring-1 transition-all duration-500 sm:p-5 ${selected ? "ring-2 ring-gold shadow-[0_20px_40px_-26px_rgba(14,138,95,0.7)]" : "ring-navy-900/8 hover:ring-gold/50 hover:shadow-[0_20px_40px_-30px_rgba(7,26,20,0.5)]"}`}>
      <DoctorMonogram doctor={doctor} className="h-14 w-14 text-base" />
      <div className="min-w-0 flex-1">
        <h4 className="font-[family-name:var(--an-font-display)] text-[1.05rem] font-semibold leading-snug text-navy-900">{doctor.name}</h4>
        <p className="mt-0.5 text-sm font-semibold text-gold-deep">{doctor.qualifications}</p>
        {doctor.position && <p className="mt-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-navy-800">{doctor.position}</p>}
        <p className="mt-1 text-[0.8rem] leading-snug text-slate">{doctor.specialisation}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {onProfile && (
            <button type="button" onClick={onProfile} className="rounded-full px-3.5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-navy-900 ring-1 ring-navy-900/20 transition-colors hover:text-gold-deep hover:ring-gold">
              {tr("View profile", "عرض التفاصيل")}
            </button>
          )}
          {doctor.bookable ? (
            <button
              type="button"
              onClick={onSelect}
              aria-pressed={selected}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-colors ${selected ? "bg-gold text-navy-950" : "bg-navy-900 text-ivory hover:bg-navy-800"}`}
            >
              {selected && <CheckIcon className="h-3.5 w-3.5" />}
              {selected ? tr("Selected", "تم الاختيار") : tr("Select package", "اختر الباقة")}
            </button>
          ) : (
            <span className="rounded-full bg-pearl px-3.5 py-2 text-[0.68rem] font-semibold text-slate">{tr("Not available online", "غير متاحة عبر الإنترنت")}</span>
          )}
        </div>
      </div>
    </article>
  );
}
