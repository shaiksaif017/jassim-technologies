import Reveal from "../Reveal";
import { getSite } from "@/content/site";
import { getI18n } from "@/i18n/server";

export default async function WhyChoose() {
  const { lang, tr } = await getI18n();
  const { reasons } = getSite(lang);
  return (
    <section className="bg-navy-grad on-dark an-section relative overflow-hidden text-ivory">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(212,243,228,0.6),transparent)]" />
      <div className="an-container">
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <p className="t-eyebrow">{tr("Why work with us", "لماذا تختارنا")}</p>
          <h2 className="t-h2 mt-5">{tr("Websites built to ", "مواقع مبنية ")}<span className="text-metal">{tr("perform", "للأداء")}</span></h2>
          <p className="t-lead mx-auto mt-6">{tr("Design, develop, launch and support: one team from the first idea to long after launch day.", "تصميم، تطوير، إطلاق ودعم: فريق واحد من الفكرة الأولى حتى ما بعد يوم الإطلاق بكثير.")}</p>
        </Reveal>
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 80} className="glass-dark group rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1">
              <span className="font-[family-name:var(--an-font-display)] text-sm font-semibold text-gold-light">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-4 text-ivory">{r.title}</h3>
              <p className="t-body mt-3">{r.text}</p>
              <span aria-hidden className="mt-6 block h-px w-10 bg-gold transition-all duration-500 group-hover:w-20" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
