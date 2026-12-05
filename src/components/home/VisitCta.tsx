import Link from "next/link";
import Reveal from "../Reveal";
import ContactDetails from "../ContactDetails";
import { primaryCta, whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "../ui/Icons";

export default function VisitCta() {
  return (
    <section className="bg-navy-grad on-dark an-section relative overflow-hidden text-ivory">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full border border-gold/15" />
      <div className="an-container grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className="t-eyebrow eyebrow-rule">Start a project</p>
          <h2 className="t-h2 mt-5">Let&apos;s build something <span className="text-metal">remarkable</span></h2>
          <p className="t-lead mt-6">Tell us about your business and what you need. We will arrange a short call, explain the options and plan the right website with you.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryCta.href} className="btn btn-gold">{primaryCta.label} <span aria-hidden className="btn-arrow">→</span></Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
          </div>
        </Reveal>
        <Reveal delay={150} className="glass-dark rounded-[28px] p-7 sm:p-10 lg:col-span-7">
          <ContactDetails dark />
        </Reveal>
      </div>
    </section>
  );
}
