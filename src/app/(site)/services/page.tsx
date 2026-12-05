import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/Reveal";
import VisitCta from "@/components/home/VisitCta";
import { CheckIcon } from "@/components/ui/Icons";
import { getSite } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { getI18n, getLang } from "@/i18n/server";

export async function generateMetadata() {
  const lang = await getLang();
  return pageMeta(lang === "ar"
    ? { lang, path: "/services", title: "الخدمات", description: "تصميم وتطوير المواقع، وحلول التجارة الإلكترونية، وبوابات العملاء، ودعم وصيانة المواقع من جاسم الهاجري للتقنيات." }
    : { lang, path: "/services", title: "Services", description: "Website design and development, e-commerce solutions, customer portals, and website support and maintenance by Jassim Al Hajri Technologies." });
}

export default async function ServicesPage() {
  const { lang, tr } = await getI18n();
  const { images, services, primaryCta } = getSite(lang);
  return (
    <>
      <PageHero eyebrow={tr("Our services", "خدماتنا")} title={tr("What we build", "ما نبنيه")} lead={tr("Four core services, designed, built and supported by one team.", "أربع خدمات أساسية، يصممها ويبنيها ويدعمها فريق واحد.")} image={images.hero}>
        <Link href={primaryCta.href} className="btn btn-gold">{primaryCta.label} <span aria-hidden className="btn-arrow">→</span></Link>
      </PageHero>

      <section className="an-section bg-pearl">
        <div className="an-container">
          <SectionHeading align="center" eyebrow={tr("At a glance", "نظرة سريعة")} title={tr("Select a service", "اختر خدمة")} />
          <div className="mt-14"><ServicesGrid /></div>
        </div>
      </section>

      <section className="an-section">
        <div className="an-container space-y-24 lg:space-y-32">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
              <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="glass-card metal-edge relative flex aspect-[5/4] items-center justify-center p-10">
                  <div aria-hidden className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(212,243,228,0.7),transparent)]" />
                  <div className="an-float relative h-[88%] w-[88%]">
                  <div className="relative h-full w-full">
                    <Image src={s.image} alt={s.name} fill sizes="(min-width: 1024px) 40vw, 90vw" className="rounded-3xl object-cover drop-shadow-[0_28px_28px_rgba(7,26,20,0.28)]" />
                  </div>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100} className="lg:col-span-7">
                <p className="font-[family-name:var(--an-font-display)] text-sm font-semibold text-gold-deep">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</p>
                <h2 className="t-h2 mt-3 text-navy-900">{s.name}</h2>
                <p className="mt-3 text-lg font-semibold text-gold-deep">{s.short}</p>
                <p className="t-lead mt-5">{s.summary}</p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="t-label">{tr("Includes", "يشمل")}</h3>
                    <ul className="mt-3 space-y-2.5">
                      {s.includes.map((x) => <li key={x} className="flex gap-2.5 text-ink"><CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />{x}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="t-label">{tr("How it works", "كيف نعمل")}</h3>
                    <ol className="mt-3 space-y-2.5">
                      {s.steps.map((x, n) => (
                        <li key={x} className="flex gap-3 text-ink">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.6rem] font-bold text-gold-light">{n + 1}</span>{x}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                <Link href={`/contact?service=${s.slug}`} className="btn btn-navy mt-9">{tr("Discuss your project", "ناقش مشروعك")} <span aria-hidden className="btn-arrow">→</span></Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <VisitCta />
    </>
  );
}
