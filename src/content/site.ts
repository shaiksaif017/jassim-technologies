/**
 * All business facts in one place. Edit this file to change contact details, services, FAQs and navigation.
 *
 * PLACEHOLDERS — replace before launch (search for "TODO"):
 *   phone, WhatsApp number, email, location, hours.
 * Do not add prices, reviews, client names, awards or claims that the business has not supplied.
 */

export const clinic = {
  name: "Jassim Al Hajri Technologies",
  shortName: "Jassim Technologies",
  tagline: ["Design", "Develop", "Launch", "Support"],
  phoneDisplay: "+974 0000 0000", // TODO: real phone number
  phoneE164: "+97400000000", // TODO
  whatsapp: "97400000000", // TODO: international format without "+", used for wa.me links
  email: "hello@example.com", // TODO: real email address
  address: {
    line1: "", // TODO: street / building (leave empty to hide)
    line2: "",
    city: "Doha", // TODO: confirm city
    region: "",
    country: "QA", // TODO: confirm country
  },
  mapsUrl: "", // TODO: Google Maps link (leave empty to hide)
  hours: [
    { days: "Sunday – Thursday", time: "9:00 AM – 6:00 PM" }, // TODO: confirm hours
    { days: "Friday – Saturday", time: "By appointment" },
  ],
} as const;

/** "About" section. Kept to what the business does; no unverified numbers or credentials. */
export const about = {
  eyebrow: "Who we are",
  title: "Jassim Al Hajri Technologies",
  position: "Web design & development studio",
  lead: "Websites, online stores and customer portals, designed and built end to end.",
  bio: [
    "We design and develop high-performance websites that elevate your brand, engage your audience and help your business grow.",
    "From the first sketch to launch day and beyond, one team handles design, development, hosting setup and ongoing care, so you always know who to call.",
    "Every project is built to be fast, secure and easy to update, and looks right on phones, tablets and desktops.",
  ],
  capabilities: ["Website design", "Web development", "E-commerce", "Customer portals", "SEO & speed", "Support & maintenance"],
  photo: { src: "/images/website-design.webp", width: 1600, height: 1600, alt: "A website shown on a desktop, tablet and phone" },
} as const;

export const images = {
  hero: { src: "/images/hero.webp", width: 2400, height: 1357, alt: "A desktop computer showing a modern website, framed by emerald glass and brushed-silver ribbons" },
  design: { src: "/images/website-design.webp", width: 1600, height: 1600, alt: "A responsive website on desktop, tablet and phone" },
  store: { src: "/images/e-commerce.webp", width: 1600, height: 1600, alt: "An online store on a laptop and phone" },
  portal: { src: "/images/customer-portal.webp", width: 1600, height: 1600, alt: "A customer portal dashboard on a desktop and phone" },
  support: { src: "/images/support.webp", width: 1600, height: 1600, alt: "A website support and maintenance dashboard" },
} as const;

export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  summary: string;
  includes: string[];
  steps: string[];
};

/** The four core services, in display order. */
export const services: Service[] = [
  {
    slug: "website-design-development",
    name: "Website Design & Development",
    short: "Modern websites that build trust",
    image: images.design.src,
    summary:
      "A website designed around your brand and your customers, then built to be fast, secure and easy to update. Responsive on every screen from day one.",
    includes: ["Custom design and branding", "Responsive layouts for phone, tablet and desktop", "Content management", "Speed and SEO foundations"],
    steps: ["Discovery call", "Design concepts", "Development", "Review and refine", "Launch"],
  },
  {
    slug: "e-commerce",
    name: "E-Commerce Solutions",
    short: "Online stores that convert",
    image: images.store.src,
    summary:
      "Online stores that make it easy to browse, choose and pay: product catalogues, carts, checkout and order management, ready to grow with your business.",
    includes: ["Product catalogue and categories", "Cart and secure checkout", "Payment gateway integration", "Order and stock management"],
    steps: ["Store planning", "Design", "Build and payment setup", "Product upload and testing", "Launch"],
  },
  {
    slug: "customer-portals",
    name: "Customer Portals",
    short: "Accounts, orders and invoices in one place",
    image: images.portal.src,
    summary:
      "Secure portals where your customers sign in to manage appointments, orders, invoices, documents and support messages, all in one place.",
    includes: ["Secure sign-in and profiles", "Orders, invoices and documents", "Appointments and messages", "Admin tools for your team"],
    steps: ["Requirements workshop", "User flows and design", "Development", "Security and testing", "Go live and training"],
  },
  {
    slug: "support-maintenance",
    name: "Support & Maintenance",
    short: "Ongoing care for peak performance",
    image: images.support.src,
    summary:
      "Ongoing care that keeps your website healthy: updates, backups, security monitoring and performance checks, with a team you can reach when you need a change.",
    includes: ["Software and security updates", "Regular backups", "Uptime and security monitoring", "Content changes and fixes"],
    steps: ["Website health check", "Care plan agreed", "Monitoring and updates", "Monthly review"],
  },
];

/** Reasons to choose the studio. Describes how the work is done, not unverified results. */
export const reasons = [
  { title: "Design-led", text: "Every project starts with your brand and your customers, not a template." },
  { title: "Responsive by default", text: "Layouts are built and checked on phones, tablets and desktops." },
  { title: "Built for speed", text: "Optimised images, clean code and SEO foundations from the first release." },
  { title: "Secure", text: "Security headers, safe forms and regular updates come as standard." },
  { title: "One team, end to end", text: "Design, development, launch and support handled by the same people." },
  { title: "Support after launch", text: "Care plans keep your site updated, backed up and monitored." },
] as const;

export const faqs = [
  { q: "What kinds of websites do you build?", a: "Business websites, online stores, customer portals and custom web applications, designed and developed end to end." },
  { q: "How do I start a project?", a: "Use the project form on this website, message us on WhatsApp, or call us. We will arrange a short call to understand what you need." },
  { q: "Will my website work on mobile?", a: "Yes. Every site is responsive and checked on phones, tablets and desktops before launch." },
  { q: "Can you take over and maintain my existing website?", a: "Yes. Start with a website health check and we will recommend a support and maintenance plan." },
  { q: "Can I update the content myself?", a: "Yes. We can set up easy content editing and show your team how to use it." },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
] as const;

export const primaryCta = { href: "/contact", label: "Start a Project" } as const;

export function whatsappUrl(message = "Hello Jassim Al Hajri Technologies, I would like to discuss a website project.") {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;
}
export const telUrl = `tel:${clinic.phoneE164}`;
export const mailUrl = `mailto:${clinic.email}`;
