import { clinic, services } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

/** schema.org data, so search engines can show the business name, contact details and services. */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: clinic.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/jt-mark.svg`,
    image: `${SITE_URL}/images/hero.webp`,
    telephone: clinic.phoneE164,
    email: clinic.email,
    address: {
      "@type": "PostalAddress",
      ...(clinic.address.line1 ? { streetAddress: [clinic.address.line1, clinic.address.line2].filter(Boolean).join(", ") } : {}),
      addressLocality: clinic.address.city,
      addressCountry: clinic.address.country,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web services",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
