import { images } from "./site";

/**
 * THE FOUR SERVICES shown in the animated carousel and service panels.
 * (Internally still called "departments" because the carousel components use that name.)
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

export const departments: Department[] = [
  {
    slug: "website-design-development",
    name: "Website Design & Development",
    short: "Modern websites that build trust",
    summary: "Websites designed around your brand and built to be fast, secure and easy to update, on every screen.",
    treatments: ["Custom design and branding", "Responsive development", "Content management", "Speed and SEO foundations"],
    image: { src: images.design.src, alt: images.design.alt, focus: "55% 45%" },
    fx: "sheen", fxX: 62, fxY: 40,
  },
  {
    slug: "e-commerce",
    name: "E-Commerce Solutions",
    short: "Online stores that convert",
    summary: "Online stores with product catalogues, carts, secure checkout and order management, ready to grow with you.",
    treatments: ["Product catalogue", "Cart and secure checkout", "Payment gateway integration", "Order and stock management"],
    image: { src: images.store.src, alt: images.store.alt, focus: "50% 45%" },
    fx: "sparkle", fxX: 50, fxY: 32,
  },
  {
    slug: "customer-portals",
    name: "Customer Portals",
    short: "Accounts, orders and invoices in one place",
    summary: "Secure portals where customers manage appointments, orders, invoices, documents and support in one place.",
    treatments: ["Secure sign-in and profiles", "Orders, invoices and documents", "Appointments and messages", "Admin tools for your team"],
    image: { src: images.portal.src, alt: images.portal.alt, focus: "45% 45%" },
    fx: "scan", fxX: 50, fxY: 45,
  },
  {
    slug: "support-maintenance",
    name: "Support & Maintenance",
    short: "Ongoing care for peak performance",
    summary: "Updates, backups, security monitoring and performance checks that keep your website healthy.",
    treatments: ["Software and security updates", "Regular backups", "Uptime and security monitoring", "Content changes and fixes"],
    image: { src: images.support.src, alt: images.support.alt, focus: "50% 50%" },
    fx: "pulse", fxX: 88, fxY: 58,
  },
];

export const departmentBySlug = (slug: string | null | undefined) => departments.find((d) => d.slug === slug);
export const departmentNumber = (d: Department) => String(departments.indexOf(d) + 1).padStart(2, "0");

/** Links that name a service open the matching carousel entry (same slugs). */
export const departmentForTreatment: Record<string, string | undefined> = Object.fromEntries(departments.map((d) => [d.slug, d.slug]));
