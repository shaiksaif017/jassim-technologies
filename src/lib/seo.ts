import type { Metadata } from "next";

/**
 * Public origin of the site: the official domain, unless NEXT_PUBLIC_SITE_URL overrides it with another
 * https:// address (e.g. a staging copy). Non-https values such as a leftover http://localhost:3000 are ignored,
 * so canonical links, the sitemap and share links can never point at a development address.
 */
const OFFICIAL_URL = "https://jassim-technologies.netlify.app"; // TODO: real domain once connected
const override = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const SITE_URL = (override && /^https:\/\/[^/]+/.test(override) && !/localhost|127\.0\.0\.1/.test(override) ? override : OFFICIAL_URL).replace(/\/$/, "");
export const SITE_NAME = "Jassim Al Hajri Technologies";

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME };

/** Per-page metadata with canonical URL and matching Open Graph / Twitter tags. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_QA", url: path, title: fullTitle, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
  };
}
