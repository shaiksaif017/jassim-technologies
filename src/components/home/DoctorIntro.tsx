import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { getSite } from "@/content/site";
import { getI18n } from "@/i18n/server";

/** "Who we are" section (home page and /about). */
export default async function DoctorIntro({ full = false }: { full?: boolean }) {
  const { lang, tr } = await getI18n();
  const { about } = getSite(lang);
  return (
    <section id="about" className="an-section relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -end-48 top-24 h-[560px] w-[560px] rounded-full border border-gold/20" />
      <div className="an-container grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-6">
          <figure className="relative">
            <div aria-hidden className="absolute -inset-4 rounded-[34px] bg-[radial-gradient(closest-side,rgba(31,191,132,0.22),transparent)]" />
            <div className="metal-edge relative overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgba(7,26,20,0.6)]">
              <Image src={about.photo.src} alt={about.photo.alt} width={about.photo.width} height={about.photo.height} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
            </div>
            <div className="glass-card metal-edge absolute -bottom-8 end-4 rounded-2xl px-6 py-5 sm:end-8">
              <p className="font-[family-name:var(--an-font-display)] text-4xl font-bold leading-none"><span className="text-metal">{tr("4", "٤")}</span></p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-800">{tr("Core services, one team", "خدمات أساسية، فريق واحد")}</p>
            </div>
          </figure>
        </Reveal>

        <div className="mt-6 lg:col-span-6 lg:mt-0">
          <Reveal>
            <p className="t-eyebrow eyebrow-rule">{about.eyebrow}</p>
            <h2 className="t-h2 mt-5 text-navy-900">{about.title}</h2>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-light">{about.position}</p>
            <p className="mt-4 text-lg font-semibold text-gold-deep">{about.lead}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-7 space-y-4">
              {(full ? about.bio : about.bio.slice(0, 2)).map((p) => <p key={p} className="t-body">{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label={tr("What we do", "ما نقدمه")}>
              {about.capabilities.map((r) => (
                <li key={r} className="rounded-full border border-gold/40 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900">{r}</li>
              ))}
            </ul>
            {!full && (
              <Link href="/about" className="btn btn-navy mt-10">{tr("About us", "تعرّف علينا")} <span aria-hidden className="btn-arrow">→</span></Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
