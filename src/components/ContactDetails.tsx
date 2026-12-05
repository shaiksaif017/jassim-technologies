import { clinic, mailUrl, telUrl, whatsappUrl } from "@/content/site";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./ui/Icons";

/** Address, phone, WhatsApp, email and hours. Works on light or dark (wrap in .on-dark). */
export default function ContactDetails({ dark = false }: { dark?: boolean }) {
  const label = `t-label ${dark ? "!text-gold-light" : "!text-gold-deep"}`;
  const text = dark ? "text-ivory" : "text-ink";
  const link = `${text} underline-offset-4 transition-colors hover:text-gold hover:underline`;
  const icon = `mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-gold-light" : "text-gold"}`;
  return (
    <ul className="grid gap-7 sm:grid-cols-2">
      {(clinic.address.line1 || clinic.address.city) && <li className="flex gap-4">
        <PinIcon className={icon} />
        <div>
          <p className={label}>Location</p>
          <address className={`mt-2 not-italic leading-relaxed ${text}`}>
            {[clinic.address.line1, clinic.address.line2, clinic.address.city].filter(Boolean).join(", ")}
          </address>
          {clinic.mapsUrl && <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-sm font-semibold ${link}`}>
            Get directions →<span className="sr-only-live"> (opens Google Maps)</span>
          </a>}
        </div>
      </li>}
      <li className="flex gap-4">
        <ClockIcon className={icon} />
        <div>
          <p className={label}>Working hours</p>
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
      <li className="flex gap-4">
        <PhoneIcon className={icon} />
        <div>
          <p className={label}>Call</p>
          <a href={telUrl} className={`mt-2 inline-block text-lg font-semibold ${link}`}>{clinic.phoneDisplay}</a>
        </div>
      </li>
      <li className="flex gap-4">
        <WhatsAppIcon className={icon} />
        <div>
          <p className={label}>WhatsApp</p>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-lg font-semibold ${link}`}>
            Message us<span className="sr-only-live"> (opens WhatsApp)</span>
          </a>
        </div>
      </li>
      <li className="flex gap-4 sm:col-span-2">
        <MailIcon className={icon} />
        <div>
          <p className={label}>Email</p>
          <a href={mailUrl} className={`mt-2 inline-block break-all font-semibold ${link}`}>{clinic.email}</a>
        </div>
      </li>
    </ul>
  );
}
