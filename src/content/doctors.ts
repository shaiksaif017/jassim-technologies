import { perLang, t2, type Lang, type T2 } from "@/i18n/config";
import { getCatalog } from "./departments";

/**
 * PACKAGES FOR EACH SERVICE (shown in the service carousel, service panel and project form).
 * (Internally still called "doctors" because the carousel components use that name.)
 *
 * TODO: confirm package names and scope with the business. No prices are shown anywhere.
 *  - `qualifications` = the one-line scope shown under the package name.
 *  - `bookable: false` hides the package from the "package" choice.
 */
export type Doctor = {
  id: string;
  name: string;
  qualifications: string;
  specialisation: string;
  departments: string[]; // service slugs
  position?: string; // badge, e.g. "Most popular"
  bio?: string[];
  highlights?: string[];
  experience?: string;
  profileUrl?: string;
  bookable: boolean;
};

const POPULAR = t2("Most popular", "الأكثر طلباً");

const list: { service: string; name: T2; scope: T2; popular?: boolean }[] = [
  { service: "website-design-development", name: t2("Essential", "الأساسية"), scope: t2("A focused business website", "موقع أعمال مركّز") },
  { service: "website-design-development", name: t2("Business", "الأعمال"), scope: t2("Multi-page site with content editing", "موقع متعدد الصفحات مع إدارة المحتوى"), popular: true },
  { service: "website-design-development", name: t2("Custom", "المخصصة"), scope: t2("Bespoke design and features", "تصميم وميزات حسب الطلب") },
  { service: "e-commerce", name: t2("Starter Store", "متجر البداية"), scope: t2("Catalogue, cart and checkout", "كتالوج وسلة وإتمام الشراء") },
  { service: "e-commerce", name: t2("Growth Store", "متجر النمو"), scope: t2("Payments, stock and order tools", "المدفوعات والمخزون وأدوات الطلبات"), popular: true },
  { service: "customer-portals", name: t2("Portal", "البوابة"), scope: t2("Sign-in, profiles and documents", "تسجيل الدخول والملفات الشخصية والمستندات") },
  { service: "customer-portals", name: t2("Portal Plus", "البوابة بلس"), scope: t2("Orders, invoices and messaging", "الطلبات والفواتير والمراسلات") },
  { service: "support-maintenance", name: t2("Care", "الرعاية"), scope: t2("Updates, backups and monitoring", "التحديثات والنسخ الاحتياطي والمراقبة") },
  { service: "support-maintenance", name: t2("Care Plus", "الرعاية بلس"), scope: t2("Care plus monthly content changes", "الرعاية مع تعديلات شهرية على المحتوى"), popular: true },
];

export const getPackages = perLang((lang: Lang) => {
  const { departmentBySlug } = getCatalog(lang);
  const doctors: Doctor[] = list.map((p) => ({
    // The id is the same in both languages, so a chosen package survives a language switch.
    id: `${p.service}-${p.name.en}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, ""),
    name: p.name[lang],
    qualifications: p.scope[lang],
    specialisation: departmentBySlug(p.service)?.name ?? "",
    departments: [p.service],
    position: p.popular ? POPULAR[lang] : undefined,
    bookable: true,
  }));
  const doctorsFor = (slug: string, opts: { bookableOnly?: boolean } = {}) =>
    doctors.filter((d) => d.departments.includes(slug) && (!opts.bookableOnly || d.bookable));
  const doctorById = (id: string | null | undefined) => doctors.find((d) => d.id === id);
  const NO_PREFERENCE = lang === "ar" ? "لست متأكداً بعد (سنقترح الأنسب)" : "Not sure yet (we'll recommend one)";
  return { doctors, doctorsFor, doctorById, NO_PREFERENCE };
});

/** One or two letters for the round package badge. */
export function initials(name: string) {
  const words = name.split(/\s+/).filter(Boolean);
  if (/[\u0600-\u06FF]/.test(name)) return (words[0] ?? "").replace(/^ال/, "").charAt(0);
  return words.slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}
