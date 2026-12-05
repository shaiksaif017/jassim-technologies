import type { CountryCode } from "libphonenumber-js";
import { perLang, type Lang } from "@/i18n/config";
import { getCatalog } from "./departments";

export const FORM_NAME = "project";
/** Project enquiries are posted to the site's own server route, which emails them (src/app/api/booking/route.ts). */
export const FORM_ENDPOINT = "/api/booking";

/** Phone numbers typed without a "+" country code are read as this country. */
export const DEFAULT_COUNTRY: CountryCode = "QA";

export const GENERAL = "not-sure";

export const getBooking = perLang((lang: Lang) => {
  const { departments, departmentBySlug } = getCatalog(lang);
  const departmentOptions = [
    { value: GENERAL, label: lang === "ar" ? "لست متأكداً بعد / خدمة أخرى" : "Not sure yet / Something else" },
    ...departments.map((d) => ({ value: d.slug, label: d.name })),
  ];
  /** Reads a "?service=" (or "?department=") link value. */
  const resolveBooking = (value: string | null | undefined): { department: string } | null =>
    value && (value === GENERAL || departmentBySlug(value)) ? { department: value } : null;
  const timeOptions = lang === "ar"
    ? ["في أقرب وقت ممكن", "خلال شهر", "خلال 1–3 أشهر", "أستكشف الخيارات فقط"]
    : ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"];
  return { departmentOptions, resolveBooking, timeOptions };
});
