import Hero from "@/components/home/Hero";
import CredentialBar from "@/components/home/CredentialBar";
import DoctorIntro from "@/components/home/DoctorIntro";
import WhyChoose from "@/components/home/WhyChoose";
import DepartmentsSection from "@/components/departments/DepartmentsSection";
import ClinicTour from "@/components/home/ClinicTour";
import VisitCta from "@/components/home/VisitCta";
import SectionHeading from "@/components/ui/SectionHeading";
import Faq from "@/components/ui/Faq";
import { faqs } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <CredentialBar />
      <DepartmentsSection />
      <DoctorIntro />
      <WhyChoose />
      <ClinicTour />
      <section className="an-section bg-pearl">
        <div className="an-container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading eyebrow="Questions" title="Good to know" /></div>
          <div className="lg:col-span-8"><Faq items={faqs} /></div>
        </div>
      </section>
      <VisitCta />
    </>
  );
}
