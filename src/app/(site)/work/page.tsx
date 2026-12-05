import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ClinicTour from "@/components/home/ClinicTour";
import VisitCta from "@/components/home/VisitCta";
import { getSite } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { getI18n, getLang } from "@/i18n/server";

export async function generateMetadata() {
  const lang = await getLang();
  return pageMeta(lang === "ar"
    ? { lang, path: "/work", title: "أعمالنا", description: "مواقع إلكترونية ومتاجر وبوابات عملاء من تصميم وتطوير جاسم الهاجري للتقنيات." }
    : { lang, path: "/work", title: "Our Work", description: "Websites, online stores and customer portals designed and developed by Jassim Al Hajri Technologies." });
}

export default async function WorkPage() {
  const { lang, tr } = await getI18n();
  const { images, primaryCta } = getSite(lang);
  return (
    <>
      <PageHero eyebrow={tr("Websites · Stores · Portals", "مواقع · متاجر · بوابات")} title={tr("Our Work", "أعمالنا")} lead={tr("A look at the kinds of websites, online stores and customer portals we design and build.", "نظرة على أنواع المواقع والمتاجر الإلكترونية وبوابات العملاء التي نصممها ونبنيها.")} image={images.design}>
        <Link href={primaryCta.href} className="btn btn-gold">{primaryCta.label} <span aria-hidden className="btn-arrow">→</span></Link>
      </PageHero>
      <ClinicTour showLink={false} />
      <VisitCta />
    </>
  );
}
