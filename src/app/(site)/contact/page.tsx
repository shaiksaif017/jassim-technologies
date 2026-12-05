import PageHero from "@/components/ui/PageHero";
import BookingForm from "@/components/book/BookingForm";
import ContactDetails from "@/components/ContactDetails";
import Reveal from "@/components/Reveal";
import { getSite } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { getI18n, getLang } from "@/i18n/server";

export async function generateMetadata() {
  const lang = await getLang();
  return pageMeta(lang === "ar"
    ? { lang, path: "/contact", title: "تواصل معنا وابدأ مشروعك", description: "أخبر جاسم الهاجري للتقنيات عن مشروع موقعك أو متجرك الإلكتروني أو بوابة عملائك، عبر الموقع أو واتساب أو الهاتف." }
    : { lang, path: "/contact", title: "Contact & Start a Project", description: "Tell Jassim Al Hajri Technologies about your website, online store or customer portal project, online, on WhatsApp or by phone." });
}

export default async function ContactPage() {
  const { lang, tr } = await getI18n();
  const { images } = getSite(lang);
  return (
    <>
      <PageHero eyebrow={tr("Start a project", "ابدأ مشروعك")} title={tr("Let's talk", "لنتحدث")} lead={tr("Tell us what you need and we will arrange a short call to plan it with you.", "أخبرنا بما تحتاجه وسنرتب مكالمة قصيرة لنخطط له معك.")} image={images.hero} />
      <section className="an-section bg-pearl">
        <div className="an-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7"><BookingForm /></div>
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="t-eyebrow eyebrow-rule">{tr("Contact", "تواصل")}</p>
              <h2 className="t-h3 mt-4 text-navy-900">{tr("Prefer to talk?", "تفضّل التحدث مباشرة؟")}</h2>
              <p className="t-body mt-3">{tr("Message us on WhatsApp, call or email us directly.", "راسلنا عبر واتساب، أو اتصل بنا، أو أرسل لنا بريداً إلكترونياً.")}</p>
              <div className="mt-8"><ContactDetails /></div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
