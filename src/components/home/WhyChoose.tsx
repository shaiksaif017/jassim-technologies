import Reveal from "../Reveal";
import { reasons } from "@/content/site";

export default function WhyChoose() {
  return (
    <section className="bg-navy-grad on-dark an-section relative overflow-hidden text-ivory">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(212,243,228,0.6),transparent)]" />
      <div className="an-container">
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <p className="t-eyebrow">Why work with us</p>
          <h2 className="t-h2 mt-5">Websites built to <span className="text-metal">perform</span></h2>
          <p className="t-lead mx-auto mt-6">Design, develop, launch and support: one team from the first idea to long after launch day.</p>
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
