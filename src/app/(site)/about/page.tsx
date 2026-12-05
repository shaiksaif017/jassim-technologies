import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import DoctorIntro from "@/components/home/DoctorIntro";
import WhyChoose from "@/components/home/WhyChoose";
import VisitCta from "@/components/home/VisitCta";
import { about, images } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us",
  description: "Jassim Al Hajri Technologies is a web design and development studio building websites, online stores and customer portals, with ongoing support after launch.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={about.position} title="About us" lead={about.lead} image={images.support}>
        <Link href="/contact" className="btn btn-gold">Start a Project <span aria-hidden className="btn-arrow">→</span></Link>
      </PageHero>
      <DoctorIntro full />
      <WhyChoose />
      <VisitCta />
    </>
  );
}
