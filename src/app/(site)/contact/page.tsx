import PageHero from "@/components/ui/PageHero";
import BookingForm from "@/components/book/BookingForm";
import ContactDetails from "@/components/ContactDetails";
import Reveal from "@/components/Reveal";
import { images } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact & Start a Project",
  description: "Tell Jassim Al Hajri Technologies about your website, online store or customer portal project, online, on WhatsApp or by phone.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Start a project" title="Let's talk" lead="Tell us what you need and we will arrange a short call to plan it with you." image={images.hero} />
      <section className="an-section bg-pearl">
        <div className="an-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7"><BookingForm /></div>
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="t-eyebrow eyebrow-rule">Contact</p>
              <h2 className="t-h3 mt-4 text-navy-900">Prefer to talk?</h2>
              <p className="t-body mt-3">Call, message or email us directly.</p>
              <div className="mt-8"><ContactDetails /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
