// Unmatched URLs anywhere on the domain. With separate root layouts for the public site and /admin,
// Next.js needs one global 404 document; it reuses the public site's own layout and 404 content.
import SiteLayout, { metadata as siteMetadata, viewport as siteViewport } from "./(site)/layout";
import SiteNotFound from "./(site)/not-found";
import Template from "./(site)/template";

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <Template><SiteNotFound /></Template>
    </SiteLayout>
  );
}
