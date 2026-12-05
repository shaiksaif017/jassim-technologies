import { departmentBySlug, departments } from "./departments";

/**
 * PACKAGES FOR EACH SERVICE (shown in the service carousel, service panel and project form).
 * (Internally still called "doctors" because the carousel components use that name.)
 *
 * TODO: confirm package names and scope with the business. No prices are shown anywhere.
 *  - `qualifications` = the one-line scope shown under the package name.
 *  - `bookable: false` hides the package from the "preferred package" choice.
 */
export type Doctor = {
  id: string;
  name: string;
  qualifications: string;
  specialisation: string;
  departments: string[]; // service slugs, see departments.ts
  position?: string; // badge, e.g. "Most popular"
  bio?: string[];
  highlights?: string[];
  experience?: string;
  profileUrl?: string;
  bookable: boolean;
};

function pkg(service: string, name: string, scope: string, extra: Partial<Doctor> = {}): Doctor {
  const dept = departmentBySlug(service);
  if (!dept) throw new Error(`Unknown service: ${service}`);
  return {
    id: `${service}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, ""),
    name,
    qualifications: scope,
    specialisation: dept.name,
    departments: [service],
    bookable: true,
    ...extra,
  };
}

export const doctors: Doctor[] = [
  // 1. Website Design & Development
  pkg("website-design-development", "Essential", "A focused business website"),
  pkg("website-design-development", "Business", "Multi-page site with content editing", { position: "Most popular" }),
  pkg("website-design-development", "Custom", "Bespoke design and features"),
  // 2. E-Commerce
  pkg("e-commerce", "Starter Store", "Catalogue, cart and checkout"),
  pkg("e-commerce", "Growth Store", "Payments, stock and order tools", { position: "Most popular" }),
  // 3. Customer Portals
  pkg("customer-portals", "Portal", "Sign-in, profiles and documents"),
  pkg("customer-portals", "Portal Plus", "Orders, invoices and messaging"),
  // 4. Support & Maintenance
  pkg("support-maintenance", "Care", "Updates, backups and monitoring"),
  pkg("support-maintenance", "Care Plus", "Care plus monthly content changes", { position: "Most popular" }),
];

export const NO_PREFERENCE = "Not sure yet (we'll recommend one)";

export function doctorsFor(slug: string, opts: { bookableOnly?: boolean } = {}) {
  return doctors.filter((d) => d.departments.includes(slug) && (!opts.bookableOnly || d.bookable));
}
export const doctorById = (id: string | null | undefined) => doctors.find((d) => d.id === id);

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

if (process.env.NODE_ENV !== "production") {
  for (const d of doctors) for (const s of d.departments) if (!departmentBySlug(s)) console.warn(`Package ${d.name}: unknown service ${s}`);
  for (const dep of departments) if (!doctorsFor(dep.slug).length) console.warn(`Service ${dep.name} has no package listed`);
}
