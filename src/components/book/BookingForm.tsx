"use client";

import { useEffect, useId, useRef, useState } from "react";
import { isValidPhoneNumber } from "libphonenumber-js";
import { DEFAULT_COUNTRY, FORM_ENDPOINT, FORM_NAME, GENERAL, getBooking } from "@/content/booking";
import { contact, getSite, telUrl, whatsappUrl } from "@/content/site";
import { getPackages } from "@/content/doctors";
import { useI18n } from "@/i18n/LangProvider";
import type { Lang } from "@/i18n/config";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "../ui/Icons";

type Values = { name: string; phone: string; email: string; treatment: string; doctor: string; time: string; patient: string; message: string; consent: boolean };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const initialFor = (lang: Lang): Values => ({ name: "", phone: "", email: "", treatment: GENERAL, doctor: "", time: getBooking(lang).timeOptions[0]!, patient: "new", message: "", consent: false });

function validate(v: Values, tr: (en: string, ar: string) => string): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = tr("Please enter your name.", "يرجى إدخال اسمك.");
  const phone = v.phone.replace(/[\s-]/g, "");
  if (!phone) e.phone = tr("Please enter your phone number.", "يرجى إدخال رقم هاتفك.");
  else if (!isValidPhoneNumber(phone, DEFAULT_COUNTRY)) e.phone = tr("Please enter a valid phone number, with the country code if you are outside Qatar.", "يرجى إدخال رقم هاتف صحيح، مع رمز الدولة إذا كنت خارج قطر.");
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = tr("Please enter a valid email address.", "يرجى إدخال بريد إلكتروني صحيح.");
  if (v.message.length > 1000) e.message = tr("Please keep the message under 1,000 characters.", "يرجى ألا تتجاوز الرسالة 1000 حرف.");
  if (!v.consent) e.consent = tr("Please confirm we may contact you.", "يرجى الموافقة على تواصلنا معك.");
  return e;
}

/** The package is kept only if it belongs to the chosen service; otherwise "not sure". */
function validDoctor(treatment: string, doctorId: string | null | undefined) {
  return doctorId && getPackages("en").doctorsFor(treatment, { bookableOnly: true }).some((d) => d.id === doctorId) ? doctorId : "";
}

export default function BookingForm({
  initialDepartment,
  initialDoctor,
  variant = "card",
}: {
  /** A service slug. */
  initialDepartment?: string;
  initialDoctor?: string;
  variant?: "card" | "panel";
} = {}) {
  const { lang, tr } = useI18n();
  const { departmentOptions, resolveBooking, timeOptions } = getBooking(lang);
  const { doctorById, doctorsFor, NO_PREFERENCE } = getPackages(lang);
  const clinic = getSite(lang).clinic;
  const start = (): Values => {
    const initial = initialFor(lang);
    const r = resolveBooking(initialDepartment);
    const t = r?.department ?? initial.treatment;
    return { ...initial, treatment: t, doctor: validDoctor(t, initialDoctor) };
  };
  const [v, setV] = useState<Values>(start);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honey, setHoney] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const serviceLabel = departmentOptions.find((t) => t.value === v.treatment)?.label ?? v.treatment;

  const servicePackages = doctorsFor(v.treatment, { bookableOnly: true });
  const packageName = doctorById(v.doctor)?.name ?? NO_PREFERENCE;
  const clientTypes = [{ value: "new", label: tr("New project", "مشروع جديد") }, { value: "existing", label: tr("Existing website", "موقع قائم") }];
  const clientLabel = clientTypes.find((c) => c.value === v.patient)?.label ?? v.patient;

  // Pre-select service and package from the link ("/contact?service=e-commerce&package=…").
  useEffect(() => {
    if (initialDepartment) return;
    const q = new URLSearchParams(window.location.search);
    const r = resolveBooking(q.get("service") ?? q.get("department"));
    if (r) setV((p) => ({ ...p, treatment: r.department, doctor: validDoctor(r.department, q.get("package") ?? q.get("doctor")) }));
  }, [initialDepartment, resolveBooking]);

  useEffect(() => {
    if (status === "sent" || status === "failed") statusRef.current?.focus();
  }, [status]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((p) => ({ ...p, [k]: val }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const waMessage = () =>
    [
      tr(`Hello ${clinic.name}, I would like to discuss a project.`, `مرحباً ${clinic.name}، أرغب في مناقشة مشروع.`),
      v.name && `${tr("Name", "الاسم")}: ${v.name}`,
      v.phone && `${tr("Phone", "الهاتف")}: ${v.phone}`,
      v.email && `${tr("Email", "البريد")}: ${v.email}`,
      `${tr("Service", "الخدمة")}: ${serviceLabel}`,
      `${tr("Package", "الباقة")}: ${packageName}`,
      `${tr("Timeline", "موعد البدء")}: ${v.time}`,
      clientLabel,
      v.message && `${tr("Note", "ملاحظة")}: ${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, tr);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    if (honey) { setStatus("sent"); return; } // bots: silently drop (the server checks the honeypot too)
    setStatus("sending");
    try {
      const body = new URLSearchParams({
        "form-name": FORM_NAME,
        name: v.name.trim(),
        phone: v.phone.trim(),
        email: v.email.trim(),
        service: serviceLabel,
        package: packageName,
        timeline: v.time,
        client: clientLabel,
        lang,
        message: v.message.trim(),
        consent: "Yes",
        "bot-field": honey,
      });
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      // Only report success when the request was actually accepted.
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[28px] bg-white p-8 text-center shadow-[0_30px_70px_-40px_rgba(7,26,20,0.55)] outline-none sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy-900 text-gold-light"><CheckIcon className="h-8 w-8" /></span>
        <h2 className="t-h3 mt-6 text-navy-900">{tr("Enquiry received", "تم استلام استفسارك")}</h2>
        <p className="t-body mx-auto mt-4 max-w-md">
          {tr("Thank you", "شكراً لك")}{v.name ? `${tr(", ", "، ")}${v.name.split(" ")[0]}` : ""}. {tr("Your enquiry about", "تم إرسال استفسارك بخصوص")} <strong className="text-navy-900">{serviceLabel}</strong>
          {v.doctor ? <> (<strong className="text-navy-900">{packageName}</strong>)</> : null} {tr("has been sent to our team.", "إلى فريقنا.")}
        </p>
        <p className="t-body mx-auto mt-3 max-w-md">{tr("We will contact you on", "سنتواصل معك على الرقم")} <span className="ltr-text">{v.phone}</span> {tr("to arrange a short call about your project.", "لترتيب مكالمة قصيرة حول مشروعك.")}</p>
        <p className="mt-4 text-sm text-slate">{tr("Prefer to talk now? Call", "تفضّل التحدث الآن؟ اتصل على")} <a href={telUrl} className="ltr-text font-semibold text-navy-900 underline underline-offset-4">{contact.phoneDisplay}</a>.</p>
        <button type="button" className="btn btn-outline mt-8" onClick={() => { setV(start()); setStatus("idle"); }}>{tr("Send another", "إرسال استفسار آخر")}</button>
      </div>
    );
  }

  const label = "mb-2 block text-sm font-semibold text-navy-900";
  const err = (k: keyof Values) => errors[k] && <p id={`${id}-${k}-err`} className="mt-2 text-sm text-[#b4400c]">{errors[k]}</p>;
  const aria = (k: keyof Values) => ({ id: `${id}-${k}`, "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className={variant === "panel" ? "" : "rounded-[28px] bg-white p-6 shadow-[0_30px_70px_-40px_rgba(7,26,20,0.55)] ring-1 ring-navy-900/5 sm:p-10"} aria-describedby={`${id}-intro`}>
      <p id={`${id}-intro`} className="text-sm text-slate">{tr("Fields marked * are required. We will call or message you to talk through your project.", "الحقول المشار إليها بـ * مطلوبة. سنتصل بك أو نراسلك لمناقشة مشروعك.")}</p>

      {/* Honeypot (hidden from people) */}
      <p className="hidden" aria-hidden>
        <label>{tr("Do not fill this in", "لا تملأ هذا الحقل")} <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} name="bot-field" /></label>
      </p>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>{tr("Full name", "الاسم الكامل")} *</label>
          <input {...aria("name")} className="field" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} maxLength={80} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>{tr("Phone number", "رقم الهاتف")} *</label>
          <input {...aria("phone")} className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+974 5555 5555" dir="ltr" value={v.phone} onChange={(e) => set("phone", e.target.value)} maxLength={20} />
          {err("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-email`} className={label}>{tr("Email", "البريد الإلكتروني")} <span className="font-normal text-slate">{tr("(optional)", "(اختياري)")}</span></label>
          <input {...aria("email")} className="field" type="email" dir="ltr" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} maxLength={120} />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-treatment`} className={label}>{tr("Service", "الخدمة")}</label>
          <select
            {...aria("treatment")}
            className="field"
            value={v.treatment}
            onChange={(e) => {
              const t = e.target.value;
              setV((p) => ({ ...p, treatment: t, doctor: validDoctor(t, p.doctor) }));
            }}
          >
            {departmentOptions.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
        {servicePackages.length > 0 && (
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-doctor`} className={label}>{tr("Package", "الباقة")}</label>
            <select {...aria("doctor")} className="field" value={v.doctor} onChange={(e) => set("doctor", e.target.value)}>
              <option value="">{NO_PREFERENCE}</option>
              {servicePackages.map((d) => <option key={d.id} value={d.id}>{d.name}: {d.qualifications}</option>)}
            </select>
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-time`} className={label}>{tr("When would you like to start?", "متى ترغب في البدء؟")}</label>
          <select {...aria("time")} className="field" value={v.time} onChange={(e) => set("time", e.target.value)}>
            {timeOptions.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className={label}>{tr("Is this a new project or an existing website?", "هل هو مشروع جديد أم موقع قائم؟")}</legend>
          <div className="flex flex-wrap gap-3">
            {clientTypes.map((p) => (
              <label key={p.value} className={`flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${v.patient === p.value ? "border-gold bg-gold/10 text-navy-900" : "border-navy-900/15 text-slate hover:border-navy-900/30"}`}>
                <input type="radio" name="patient" value={p.value} checked={v.patient === p.value} onChange={() => set("patient", p.value)} className="accent-[#1fbf84]" />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-message`} className={label}>{tr("Tell us about your project", "أخبرنا عن مشروعك")} <span className="font-normal text-slate">{tr("(optional)", "(اختياري)")}</span></label>
          <textarea {...aria("message")} className="field min-h-[120px] resize-y" value={v.message} onChange={(e) => set("message", e.target.value)} maxLength={1000} placeholder={tr("E.g. a new website for my business, an online store, a redesign", "مثال: موقع جديد لشركتي، متجر إلكتروني، إعادة تصميم")} />
          {err("message")}
        </div>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink">
            <input {...aria("consent")} type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#1fbf84]" />
            {tr(`I agree that ${clinic.name} may contact me by phone, WhatsApp or email about this enquiry.`, `أوافق على أن تتواصل معي ${clinic.name} عبر الهاتف أو واتساب أو البريد الإلكتروني بخصوص هذا الاستفسار.`)} *
          </label>
          {err("consent")}
        </div>
      </div>

      {status === "failed" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-7 rounded-2xl border border-[#b4400c]/30 bg-[#b4400c]/5 p-5 text-sm text-ink outline-none">
          <p className="font-semibold text-[#8f330a]">{tr("Your enquiry could not be sent.", "تعذّر إرسال استفسارك.")}</p>
          <p className="mt-1">{tr("Nothing was submitted. Please send it on WhatsApp instead, or call", "لم يتم إرسال أي شيء. يرجى إرساله عبر واتساب بدلاً من ذلك، أو الاتصال على")} <span className="ltr-text">{contact.phoneDisplay}</span>.</p>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-gold" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? tr("Sending…", "جارٍ الإرسال…") : tr("Send enquiry", "أرسل الاستفسار")}
        </button>
        <a href={whatsappUrl(waMessage())} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <WhatsAppIcon className="h-5 w-5" /> {tr("Send on WhatsApp", "أرسل عبر واتساب")}<span className="sr-only-live"> {tr("(opens WhatsApp)", "(يفتح واتساب)")}</span>
        </a>
        <a href={telUrl} className="btn btn-outline sm:hidden"><PhoneIcon className="h-4 w-4" /> {tr("Call", "اتصال")}</a>
      </div>
    </form>
  );
}
