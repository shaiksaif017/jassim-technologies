import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";
import Preloader from "@/components/intro/Preloader";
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

const DESCRIPTION =
  "Jassim Al Hajri Technologies designs and develops high-performance websites, online stores and customer portals, with ongoing support and maintenance.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: "Jassim Al Hajri Technologies | Website Design & Development", template: "%s | Jassim Al Hajri Technologies" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_QA", url: "/", title: "Jassim Al Hajri Technologies", description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: "Jassim Al Hajri Technologies", description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#04100c" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Must run before first paint, so it is a plain inline script. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body className="antialiased">
        <Preloader />
        <a href="#main" className="btn btn-gold btn-sm fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <StructuredData />
      </body>
    </html>
  );
}
