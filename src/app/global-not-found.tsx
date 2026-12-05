// Unmatched URLs anywhere on the domain. Next.js needs one global 404 document;
// it reuses the public site's own layout and 404 content.
import type { Metadata } from "next";
import SiteLayout, { viewport as siteViewport } from "./(site)/layout";
import SiteNotFound from "./(site)/not-found";
import Template from "./(site)/template";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: "404 | Jassim Al Hajri Technologies", robots: { index: false } };
export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <Template><SiteNotFound /></Template>
    </SiteLayout>
  );
}
