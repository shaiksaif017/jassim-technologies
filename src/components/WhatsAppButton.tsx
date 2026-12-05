import { whatsappUrl } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { WhatsAppIcon } from "./ui/Icons";

/** Floating WhatsApp shortcut (+974 6600 8991). */
export default async function WhatsAppButton() {
  const { lang, tr } = await getI18n();
  return (
    <a
      href={whatsappUrl(undefined, lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={tr("Message Jassim Al Hajri Technologies on WhatsApp (opens WhatsApp)", "راسل جاسم الهاجري للتقنيات عبر واتساب (يفتح واتساب)")}
      className="fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1faa59] text-white shadow-[0_14px_34px_-10px_rgba(4,16,12,0.6)] ring-1 ring-white/30 transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:bottom-8 md:end-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
