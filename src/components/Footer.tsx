import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/content/site";
import { getI18n } from "@/i18n/server";
import ContactDetails from "./ContactDetails";

export default async function Footer() {
  const { lang, tr } = await getI18n();
  const { about, clinic, nav, services } = getSite(lang);
  return (
    <footer className="bg-navy-grad on-dark relative overflow-hidden text-ivory">
      <div className="gold-streak" />
      <div className="an-container grid gap-14 py-20 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <Image src="/brand/jt-mark.svg" alt="" width={200} height={200} sizes="64px" className="h-16 w-16" />
            {lang === "ar" ? (
              <p className="font-[family-name:var(--an-font-display)] text-2xl font-bold leading-tight">جاسم <span className="text-metal">الهاجري</span><span className="mt-1 block text-sm font-semibold text-ivory/80">للتقنيات</span></p>
            ) : (
              <p className="font-[family-name:var(--an-font-display)] text-xl font-bold leading-tight">Jassim <span className="text-metal">Al Hajri</span><span className="mt-1 block text-[0.6rem] font-semibold tracking-[0.42em] text-ivory/80">TECHNOLOGIES</span></p>
            )}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ivory/70">{about.lead}</p>
          <p className="mt-5 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-gold-light">{clinic.tagline.join(" · ")}</p>
        </div>

        <nav aria-label={tr("Footer", "تذييل الصفحة")} className="grid grid-cols-2 gap-8 lg:col-span-3">
          <div>
            <p className="t-label !text-gold-light">{tr("Explore", "استكشف")}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="text-ivory/80 transition-colors hover:text-gold-light">{n.label}</Link></li>
              ))}
              <li><Link href="/about#founder" className="text-ivory/80 transition-colors hover:text-gold-light">{tr("Our founder", "مؤسسنا")}</Link></li>
            </ul>
          </div>
          <div>
            <p className="t-label !text-gold-light">{tr("Services", "الخدمات")}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`} className="text-ivory/80 transition-colors hover:text-gold-light">{s.name}</Link></li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-5">
          <ContactDetails dark />
        </div>
      </div>
      <div className="hairline-t">
        <div className="an-container flex flex-col gap-2 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {clinic.name}. {tr("All rights reserved.", "جميع الحقوق محفوظة.")}</p>
          <p>{tr("Website design · Development · E-commerce · Support", "تصميم المواقع · التطوير · التجارة الإلكترونية · الدعم")}</p>
        </div>
      </div>
    </footer>
  );
}
