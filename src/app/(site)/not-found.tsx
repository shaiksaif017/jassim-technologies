import Link from "next/link";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { tr } = await getI18n();
  return (
    <section className="bg-navy-grad on-dark flex min-h-[80svh] items-center pt-24 text-ivory">
      <div className="an-container text-center">
        <p className="t-eyebrow">{tr("Page not found", "الصفحة غير موجودة")}</p>
        <h1 className="t-display mt-6"><span className="text-metal">404</span></h1>
        <p className="t-lead mx-auto mt-6 max-w-md">{tr("This page does not exist. Let's get you back.", "هذه الصفحة غير موجودة. دعنا نعيدك إلى الموقع.")}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-gold">{tr("Home", "الرئيسية")}</Link>
          <Link href="/contact" className="btn btn-outline">{tr("Start a Project", "ابدأ مشروعك")}</Link>
        </div>
      </div>
    </section>
  );
}
