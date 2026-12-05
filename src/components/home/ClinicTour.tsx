import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import SectionHeading from "../ui/SectionHeading";
import { getSite } from "@/content/site";
import { getI18n } from "@/i18n/server";

/** "Our work" showcase (home page and /work). */
export default async function ClinicTour({ showLink = true }: { showLink?: boolean }) {
  const { lang, tr } = await getI18n();
  const { images } = getSite(lang);
  const work = [
    { ...images.design, caption: tr("Business websites", "مواقع الشركات") },
    { ...images.store, caption: tr("Online stores", "المتاجر الإلكترونية") },
    { ...images.portal, caption: tr("Customer portals", "بوابات العملاء") },
  ];
  return (
    <section className="an-section bg-pearl">
      <div className="an-container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={tr("Our work", "أعمالنا")}
            title={<>{tr("Built for every ", "مصممة لكل ")}<span className="text-metal">{tr("screen", "الشاشات")}</span></>}
            lead={tr("Websites, stores and portals that look sharp and work smoothly on desktop, tablet and phone.", "مواقع ومتاجر وبوابات تبدو أنيقة وتعمل بسلاسة على الكمبيوتر والجهاز اللوحي والهاتف.")}
          />
          {showLink && <Reveal><Link href="/work" className="btn btn-outline shrink-0">{tr("See our work", "شاهد أعمالنا")} <span aria-hidden className="btn-arrow">→</span></Link></Reveal>}
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {work.map((p, i) => (
            <Reveal key={p.src} delay={i * 100} className={i === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}>
              <figure className="metal-edge group relative h-full overflow-hidden rounded-[24px] bg-navy-900">
                <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"} className={`h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04] ${i === 0 ? "md:min-h-[520px]" : "aspect-[16/10]"}`} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent p-5 pt-14">
                  <span className="font-[family-name:var(--an-font-display)] text-lg font-semibold text-ivory">{p.caption}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
