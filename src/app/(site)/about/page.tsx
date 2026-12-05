import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import DoctorIntro from "@/components/home/DoctorIntro";
import FounderSection from "@/components/home/FounderSection";
import WhyChoose from "@/components/home/WhyChoose";
import VisitCta from "@/components/home/VisitCta";
import { getSite } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { getLang } from "@/i18n/server";

export async function generateMetadata() {
  const lang = await getLang();
  return pageMeta(lang === "ar"
    ? { lang, path: "/about", title: "من نحن", description: "جاسم الهاجري للتقنيات استوديو لتصميم وتطوير المواقع الإلكترونية والمتاجر وبوابات العملاء في قطر، أسسه رائد الأعمال الشاب جاسم الهاجري." }
    : { lang, path: "/about", title: "About Us", description: "Jassim Al Hajri Technologies is a web design and development studio in Qatar, founded by young entrepreneur Jassim Al Hajri." });
}

export default async function AboutPage() {
  const lang = await getLang();
  const { about, images, primaryCta } = getSite(lang);
  return (
    <>
      <PageHero eyebrow={about.position} title={lang === "ar" ? "من نحن" : "About us"} lead={about.lead} image={images.support}>
        <Link href={primaryCta.href} className="btn btn-gold">{primaryCta.label} <span aria-hidden className="btn-arrow">→</span></Link>
      </PageHero>
      <FounderSection full />
      <DoctorIntro full />
      <WhyChoose />
      <VisitCta />
    </>
  );
}
