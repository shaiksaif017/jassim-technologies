import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ClinicTour from "@/components/home/ClinicTour";
import VisitCta from "@/components/home/VisitCta";
import { images } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work",
  description: "Websites, online stores and customer portals designed and developed by Jassim Al Hajri Technologies.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Websites · Stores · Portals" title="Our Work" lead="A look at the kinds of websites, online stores and customer portals we design and build." image={images.design}>
        <Link href="/contact" className="btn btn-gold">Start a Project <span aria-hidden className="btn-arrow">→</span></Link>
      </PageHero>
      <ClinicTour showLink={false} />
      <VisitCta />
    </>
  );
}
