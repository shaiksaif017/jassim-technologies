import type { Metadata } from "next";
import type { Lang } from "@/i18n/config";

/**
 * Public origin of the site, unless NEXT_PUBLIC_SITE_URL overrides it with another https:// address.
 * Non-https values such as a leftover http://localhost:3000 are ignored, so canonical links, the sitemap
 * and share links can never point at a development address.
 */
const OFFICIAL_URL = "https://jassim-technologies.netlify.app"; // TODO: real domain once connected
const override = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_URL = (override && /^https:\/\/[^/]+/.test(override) && !/localhost|127\.0\.0\.1/.test(override) ? override : OFFICIAL_URL).replace(/\/$/, "");
export const SITE_NAME = "Jassim Al Hajri Technologies";
const NAMES: Record<Lang, string> = { en: SITE_NAME, ar: "جاسم الهاجري للتقنيات" };

/** Per-page metadata with canonical URL and matching Open Graph / Twitter tags. */
export function pageMeta({ title, description, path, lang = "en" }: { title: string; description: string; path: string; lang?: Lang }): Metadata {
  const name = NAMES[lang];
  const fullTitle = `${title} | ${name}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: name };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: name, locale: lang === "ar" ? "ar_QA" : "en_QA", url: path, title: fullTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
