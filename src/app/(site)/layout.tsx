import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";
import Preloader from "@/components/intro/Preloader";
import LangProvider from "@/i18n/LangProvider";
import { getLang } from "@/i18n/server";
import { dirOf } from "@/i18n/config";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";
import "./intro.css";

/**
 * Decides before first paint whether the brand intro plays: once per browser session, a shorter cut
 * for visitors who saw it in the last 30 days, a still version for prefers-reduced-motion.
 * The decision is also saved on window so the intro survives a client re-render of <html>.
 */
const INTRO_SCRIPT = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("anIntro"))return;d.classList.add("an-intro-active");if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("an-intro-reduced")}else{var s=+localStorage.getItem("anIntroSeen");if(s&&Date.now()-s<2592e6)d.classList.add("an-intro-short")}window.__anIntro=(d.className.match(/an-intro-[a-z]+/g)||[]).join(" ")}catch(e){}})();`;

const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });
const body = Manrope({ variable: "--font-body", subsets: ["latin"], display: "swap" });
// Arabic faces: declared for every page, but only downloaded when Arabic text is shown.
const arDisplay = Amiri({ variable: "--font-ar-display", subsets: ["arabic"], weight: ["400", "700"], display: "swap", preload: false });
const arBody = IBM_Plex_Sans_Arabic({ variable: "--font-ar-body", subsets: ["arabic"], weight: ["400", "500", "600", "700"], display: "swap", preload: false });

const META = {
  en: {
    title: "Jassim Al Hajri Technologies | Website Design & Development",
    name: "Jassim Al Hajri Technologies",
    description: "Jassim Al Hajri Technologies designs and develops high-performance websites, online stores and customer portals, with ongoing support and maintenance.",
    locale: "en_QA",
  },
  ar: {
    title: "جاسم الهاجري للتقنيات | تصميم وتطوير المواقع",
    name: "جاسم الهاجري للتقنيات",
    description: "جاسم الهاجري للتقنيات تصمم وتطور مواقع إلكترونية عالية الأداء ومتاجر إلكترونية وبوابات عملاء، مع دعم وصيانة مستمرة.",
    locale: "ar_QA",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await getLang()];
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { default: m.title, template: `%s | ${m.name}` },
    description: m.description,
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName: m.name, locale: m.locale, url: "/", title: m.name, description: m.description },
    twitter: { card: "summary_large_image", title: m.name, description: m.description },
  };
}

export const viewport: Viewport = { themeColor: "#04100c" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = await getLang();
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${display.variable} ${body.variable} ${arDisplay.variable} ${arBody.variable}`} suppressHydrationWarning>
      <head>
        {/* Must run before first paint, so it is a plain inline script. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="antialiased">
        <LangProvider lang={lang}>
        <Preloader />
        <a href="#main" className="btn btn-gold btn-sm fixed start-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">{lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <StructuredData />
        </LangProvider>
      </body>
    </html>
  );
}
