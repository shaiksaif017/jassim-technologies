import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import { getSite } from "@/content/site";
import { getI18n } from "@/i18n/server";

/** The founder, Jassim Al Hajri: portrait, headline, story and philosophy. `full` shows the whole story (on /about). */
export default async function FounderSection({ full = false }: { full?: boolean }) {
  const { lang, tr } = await getI18n();
  const { founder } = getSite(lang);
  return (
    <section id="founder" className="bg-navy-grad on-dark an-section relative overflow-hidden text-ivory">
      <div aria-hidden className="pointer-events-none absolute -start-48 -top-40 h-[640px] w-[640px] rounded-full border border-gold/15" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(212,243,228,0.6),transparent)]" />
      <div className="an-container grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure className="relative mx-auto max-w-[440px]">
            <div aria-hidden className="absolute -inset-6 rounded-[40px] bg-[radial-gradient(closest-side,rgba(31,191,132,0.35),transparent)]" />
            <div aria-hidden className="an-spin-slow absolute -inset-3 rounded-[38px] border border-dashed border-gold/25" />
            <div className="metal-edge group relative overflow-hidden rounded-[32px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
              <Image src={founder.photo.src} alt={founder.photo.alt} width={founder.photo.width} height={founder.photo.height} sizes="(min-width: 1024px) 440px, 90vw" className="h-auto w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/80 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <span className="block font-[family-name:var(--an-font-display)] text-2xl font-semibold text-ivory">{founder.name}</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">{founder.role} · {founder.location}</span>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="t-eyebrow eyebrow-rule">{founder.eyebrow}</p>
            <h2 className="t-h2 mt-5">
              {founder.headline[0]} <span className="text-metal">{founder.headline[1]}</span>
            </h2>
            <p className="t-lead mt-6">{founder.intro}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-6 space-y-4">
              {(full ? founder.bio : founder.bio.slice(0, 1)).map((p) => <p key={p} className="t-body">{p}</p>)}
            </div>
          </Reveal>
          <Reveal delay={200}>
            <blockquote className="glass-dark mt-9 rounded-3xl p-6 sm:p-8">
              <p className="t-label !text-gold-light">{founder.philosophyLabel}</p>
              <p className="mt-3 font-[family-name:var(--an-font-display)] text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-snug text-ivory">
                &ldquo;{founder.philosophy}&rdquo;
              </p>
            </blockquote>
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label={tr("Values", "القيم")}>
              {founder.values.map((v) => (
                <li key={v} className="rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory/90">{v}</li>
              ))}
            </ul>
            {!full && (
              <Link href="/about#founder" className="btn btn-gold mt-10">{tr("Read his story", "اقرأ قصته")} <span aria-hidden className="btn-arrow">→</span></Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
