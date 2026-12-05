import { perLang, type Lang } from "@/i18n/config";
import { getSite } from "./site";

/**
 * THE FOUR SERVICES shown in the animated carousel and service panels.
 * (Internally still called "departments" because the carousel components use that name.)
 * Text comes from the services in site.ts; this file only adds how each image is shown.
 *
 * `focus` is the object-position used when the square image is cropped.
 * `fx` is a light CSS motion overlay drawn on top of the image (the image itself is never altered);
 * `fxX` / `fxY` place it over the relevant detail, in % of the visible frame.
 */
export type DepartmentFx = "glint" | "sparkle" | "pulse" | "breathe" | "spotlight" | "scan" | "sheen" | "ripple";

export type Department = {
  slug: string;
  name: string;
  subtitle?: string;
  short: string;
  summary: string;
  treatments: string[];
  image: { src: string; alt: string; focus: string };
  fx: DepartmentFx;
  fxX: number;
  fxY: number;
};

const visuals: Record<string, { focus: string; fx: DepartmentFx; fxX: number; fxY: number; image: "design" | "store" | "portal" | "support" }> = {
  "website-design-development": { image: "design", focus: "55% 45%", fx: "sheen", fxX: 62, fxY: 40 },
  "e-commerce": { image: "store", focus: "50% 45%", fx: "sparkle", fxX: 50, fxY: 32 },
  "customer-portals": { image: "portal", focus: "45% 45%", fx: "scan", fxX: 50, fxY: 45 },
  "support-maintenance": { image: "support", focus: "50% 50%", fx: "pulse", fxX: 88, fxY: 58 },
};

export const getCatalog = perLang((lang: Lang) => {
  const site = getSite(lang);
  const departments: Department[] = site.services.map((s) => {
    const v = visuals[s.slug]!;
    const img = site.images[v.image];
    return {
      slug: s.slug,
      name: s.name,
      short: s.short,
      summary: s.summary,
      treatments: s.includes,
      image: { src: img.src, alt: img.alt, focus: v.focus },
      fx: v.fx,
      fxX: v.fxX,
      fxY: v.fxY,
    };
  });
  const departmentBySlug = (slug: string | null | undefined) => departments.find((d) => d.slug === slug);
  const departmentNumber = (d: Department) => String(departments.findIndex((x) => x.slug === d.slug) + 1).padStart(2, "0");
  return { departments, departmentBySlug, departmentNumber };
});
