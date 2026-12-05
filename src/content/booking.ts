import type { CountryCode } from "libphonenumber-js";
import { departments, departmentBySlug } from "./departments";

export const FORM_NAME = "project";
/** Project enquiries are posted to the site's own server route, which emails them (src/app/api/booking/route.ts). */
export const FORM_ENDPOINT = "/api/booking";

/** Phone numbers typed without a "+" country code are read as this country. TODO: confirm. */
export const DEFAULT_COUNTRY: CountryCode = "QA";

export const GENERAL = "not-sure";
export const departmentOptions = [
  { value: GENERAL, label: "Not sure yet / Something else" },
  ...departments.map((d) => ({ value: d.slug, label: d.name })),
];

/** Reads a "?service=" (or "?department=") link value. */
export function resolveBooking(value: string | null | undefined): { department: string; interest?: string } | null {
  if (!value) return null;
  if (value === GENERAL || departmentBySlug(value)) return { department: value };
  return null;
}

export const timeOptions = ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"];
