import Hero from "@/components/home/Hero";
import CredentialBar from "@/components/home/CredentialBar";
import DoctorIntro from "@/components/home/DoctorIntro";
import FounderSection from "@/components/home/FounderSection";
import WhyChoose from "@/components/home/WhyChoose";
import DepartmentsSection from "@/components/departments/DepartmentsSection";
import ClinicTour from "@/components/home/ClinicTour";
import VisitCta from "@/components/home/VisitCta";
import SectionHeading from "@/components/ui/SectionHeading";
import Faq from "@/components/ui/Faq";
import { getSite } from "@/content/site";
import { getI18n } from "@/i18n/server";

export default async function Home() {
  const { lang, tr } = await getI18n();
  const { faqs } = getSite(lang);
  return (
    <>
      <Hero />
      <CredentialBar />
      <DepartmentsSection />
      <DoctorIntro />
      <FounderSection />
      <WhyChoose />
      <ClinicTour />
      <section className="an-section bg-pearl">
        <div className="an-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow={tr("Questions", "أسئلة شائعة")} title={tr("Good to know", "معلومات تهمّك")} /></div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>
      <VisitCta />
    </>
  );
}
