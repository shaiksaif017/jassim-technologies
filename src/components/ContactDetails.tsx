import { getSite, mailUrl, telUrl, whatsappUrl } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./ui/Icons";

/** Location, WhatsApp, phone, email and hours. Works on light or dark (wrap in .on-dark). */
export default async function ContactDetails({ dark = false }: { dark?: boolean }) {
  const { lang, tr } = await getI18n();
  const { clinic } = getSite(lang);
  const label = `t-label ${dark ? "!text-gold-light" : "!text-gold-deep"}`;
  const text = dark ? "text-ivory" : "text-ink";
  const link = `${text} underline-offset-4 transition-colors hover:text-gold hover:underline`;
  const icon = `mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-gold-light" : "text-gold"}`;
  return (
    <ul className="grid gap-7 sm:grid-cols-2">
      <li className="flex gap-4">
        <WhatsAppIcon className={icon} />
        <div>
          <p className={label}>{tr("WhatsApp", "واتساب")}</p>
          <a href={whatsappUrl(undefined, lang)} target="_blank" rel="noopener noreferrer" className={`ltr-text mt-2 inline-block text-lg font-semibold ${link}`}>
            {clinic.phoneDisplay}<span className="sr-only-live"> {tr("(opens WhatsApp)", "(يفتح واتساب)")}</span>
          </a>
        </div>
      </li>
      <li className="flex gap-4">
        <PhoneIcon className={icon} />
        <div>
          <p className={label}>{tr("Call", "اتصل بنا")}</p>
          <a href={telUrl} className={`ltr-text mt-2 inline-block text-lg font-semibold ${link}`}>{clinic.phoneDisplay}</a>
        </div>
      </li>
      <li className="flex gap-4">
        <ClockIcon className={icon} />
        <div>
          <p className={label}>{tr("Working hours", "ساعات العمل")}</p>
          <dl className={`mt-2 space-y-1.5 ${text}`}>
            {clinic.hours.map((h) => (
              <div key={h.days}>
                <dt className="text-sm opacity-75">{h.days}</dt>
                <dd className="font-semibold">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </li>
      {(clinic.address.line1 || clinic.address.city) && (
        <li className="flex gap-4">
          <PinIcon className={icon} />
          <div>
            <p className={label}>{tr("Location", "الموقع")}</p>
            <address className={`mt-2 not-italic leading-relaxed ${text}`}>
              {[clinic.address.line1, clinic.address.line2, clinic.address.city].filter(Boolean).join(lang === "ar" ? "، " : ", ")}
            </address>
            {clinic.mapsUrl && (
              <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-sm font-semibold ${link}`}>
                {tr("Get directions", "احصل على الاتجاهات")} <span aria-hidden className="btn-arrow">→</span><span className="sr-only-live"> {tr("(opens Google Maps)", "(يفتح خرائط Google)")}</span>
              </a>
            )}
          </div>
        </li>
      )}
      <li className="flex gap-4 sm:col-span-2">
        <MailIcon className={icon} />
        <div>
          <p className={label}>{tr("Email", "البريد الإلكتروني")}</p>
          <a href={mailUrl} className={`ltr-text mt-2 inline-block break-all font-semibold ${link}`}>{clinic.email}</a>
        </div>
      </li>
    </ul>
  );
}
