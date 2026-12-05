import { about } from "@/content/site";

const items = [...about.capabilities, "Responsive design", "Secure by default"];

/** Emerald-on-dark marquee of what the studio does. */
export default function CredentialBar() {
  const row = items.map((t) => (
    <li key={t} className="flex shrink-0 items-center gap-8 pr-8">
      <span className="font-[family-name:var(--an-font-display)] text-[0.95rem] font-semibold uppercase tracking-[0.18em] text-ivory/90">{t}</span>
      <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold" />
    </li>
  ));
  return (
    <section aria-label="What we do" className="relative overflow-hidden bg-navy-900 py-5">
      <div className="flex w-max motion-safe:animate-[an-marquee_38s_linear_infinite]">
        <ul className="flex">{row}</ul>
        <ul className="flex" aria-hidden>{row}</ul>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-navy-900" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-navy-900" />
    </section>
  );
}
