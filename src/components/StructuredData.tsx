import { contact, getSite } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

/** schema.org data, so search engines can show the business, its founder, contact details and services. */
export default function StructuredData() {
  const en = getSite("en"), ar = getSite("ar");
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: en.clinic.name,
    alternateName: ar.clinic.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/jt-mark.svg`,
    image: `${SITE_URL}/images/hero.webp`,
    telephone: contact.phoneE164,
    email: contact.email,
    availableLanguage: ["en", "ar"],
    address: { "@type": "PostalAddress", addressLocality: "Doha", addressCountry: contact.country },
    founder: { "@type": "Person", name: en.founder.name, alternateName: ar.founder.name, image: `${SITE_URL}${en.founder.photo.src}` },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web services",
      itemListElement: en.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}
