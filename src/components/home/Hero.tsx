import Image from "next/image";
import Link from "next/link";
import { images, primaryCta } from "@/content/site";

export default function Hero() {
  return (
    <section className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-950 pb-16 pt-[130px] text-ivory lg:items-center lg:pb-24">
      <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" className="-z-20 object-cover object-[78%_50%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,16,12,0.96)_0%,rgba(4,16,12,0.82)_36%,rgba(4,16,12,0.25)_70%,rgba(4,16,12,0.1)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[linear-gradient(to_top,rgba(4,16,12,0.95),transparent)] lg:h-1/3" />
      {/* Light rings, echoing the monogram's circle */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/2 -z-10 h-[680px] w-[680px] -translate-y-1/2 rounded-full border border-gold/15" />
      <div aria-hidden className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(31,191,132,0.18),transparent)]" />

      <div className="an-container grid w-full gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="t-eyebrow eyebrow-rule fade-up">Professional website solutions</p>
          <h1 className="t-display mt-7">
            <span className="reveal-line"><span>Website design</span></span>
            <span className="reveal-line"><span style={{ animationDelay: "0.12s" }}><span className="text-metal">&amp;</span> development.</span></span>
          </h1>
          <p className="t-lead fade-up mt-8 max-w-[38rem]" style={{ animationDelay: "0.3s" }}>
            We design, develop and deliver high-performance websites that elevate your brand, engage your audience and drive real business growth.
          </p>
          <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.45s" }}>
            <Link href={primaryCta.href} className="btn btn-gold">{primaryCta.label} <span aria-hidden className="btn-arrow">→</span></Link>
            <Link href="/services" className="btn btn-outline">Our Services</Link>
          </div>
        </div>

      </div>
    </section>
  );
}
