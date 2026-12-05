import Image from "next/image";

/** Navy page header used on inner pages, with an optional photo behind. */
export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  image?: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-navy-grad on-dark relative isolate overflow-hidden pb-20 pt-[150px] text-ivory lg:pb-28 lg:pt-[190px]">
      {image && (
        <>
          <Image src={image.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-35" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,16,12,0.96)_0%,rgba(4,16,12,0.82)_45%,rgba(4,16,12,0.55)_100%)]" />
        </>
      )}
      <div aria-hidden className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full border border-gold/20" />
      <div aria-hidden className="absolute -right-24 top-28 -z-10 h-[380px] w-[380px] rounded-full border border-gold/10" />
      <div className="an-container">
        <p className="t-eyebrow eyebrow-rule fade-up">{eyebrow}</p>
        <h1 className="t-display mt-6 max-w-[16ch]">
          <span className="reveal-line"><span>{title}</span></span>
        </h1>
        {lead && <p className="t-lead fade-up mt-7 max-w-[42rem]" style={{ animationDelay: "0.25s" }}>{lead}</p>}
        {children && <div className="fade-up mt-10" style={{ animationDelay: "0.4s" }}>{children}</div>}
      </div>
      <div className="gold-streak absolute inset-x-0 bottom-0" />
    </section>
  );
}
