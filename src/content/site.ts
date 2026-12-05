/**
 * All business facts in one place, in English and Arabic. Each text is t2("English", "العربية").
 * Components read it with getSite(lang).
 *
 * PLACEHOLDERS — replace before launch (search for "TODO"): email, location, hours.
 * Do not add prices, reviews, client names, awards or claims that the business has not supplied.
 */
import { localize, perLang, t2, type Lang } from "@/i18n/config";

/** Not language-specific. */
export const contact = {
  phoneDisplay: "+974 6600 8991",
  phoneE164: "+97466008991",
  whatsapp: "97466008991", // international format without "+", used for wa.me links
  email: "hello@example.com", // TODO: real email address
  country: "QA",
  mapsUrl: "", // TODO: Google Maps link (leave empty to hide)
} as const;

const data = {
  clinic: {
    name: t2("Jassim Al Hajri Technologies", "جاسم الهاجري للتقنيات"),
    shortName: t2("Jassim Technologies", "جاسم للتقنيات"),
    tagline: [t2("Design", "تصميم"), t2("Develop", "تطوير"), t2("Launch", "إطلاق"), t2("Support", "دعم")],
    ...contact,
    address: {
      line1: "", // TODO: street / building (leave empty to hide)
      line2: "",
      city: t2("Doha, Qatar", "الدوحة، قطر"), // TODO: confirm city
      country: contact.country,
    },
    hours: [
      // TODO: confirm hours
      { days: t2("Sunday – Thursday", "الأحد – الخميس"), time: t2("9:00 AM – 6:00 PM", "9:00 ص – 6:00 م") },
      { days: t2("Friday – Saturday", "الجمعة – السبت"), time: t2("By appointment", "بموعد مسبق") },
    ],
  },

  /** "About the company" section. Describes what the studio does; no unverified numbers or credentials. */
  about: {
    eyebrow: t2("Who we are", "من نحن"),
    title: t2("Jassim Al Hajri Technologies", "جاسم الهاجري للتقنيات"),
    position: t2("Web design & development studio", "استوديو تصميم وتطوير المواقع"),
    lead: t2("Websites, online stores and customer portals, designed and built end to end.", "مواقع إلكترونية ومتاجر إلكترونية وبوابات عملاء، نصممها ونطورها من البداية إلى النهاية."),
    bio: [
      t2("We design and develop high-performance websites that elevate your brand, engage your audience and help your business grow.", "نصمم ونطور مواقع إلكترونية عالية الأداء ترتقي بعلامتك التجارية، وتجذب جمهورك، وتدعم نمو أعمالك."),
      t2("From the first sketch to launch day and beyond, one team handles design, development, hosting setup and ongoing care, so you always know who to call.", "من الفكرة الأولى حتى يوم الإطلاق وما بعده، يتولى فريق واحد التصميم والتطوير وإعداد الاستضافة والرعاية المستمرة، لتعرف دائماً بمن تتصل."),
      t2("Every project is built to be fast, secure and easy to update, and looks right on phones, tablets and desktops.", "كل مشروع مبني ليكون سريعاً وآمناً وسهل التحديث، ويظهر بشكل مثالي على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر."),
    ],
    capabilities: [
      t2("Website design", "تصميم المواقع"), t2("Web development", "تطوير الويب"), t2("E-commerce", "التجارة الإلكترونية"),
      t2("Customer portals", "بوابات العملاء"), t2("SEO & speed", "السرعة ومحركات البحث"), t2("Support & maintenance", "الدعم والصيانة"),
    ],
    photo: { src: "/images/website-design.webp", width: 1600, height: 1600, alt: t2("A website shown on a desktop, tablet and phone", "موقع إلكتروني معروض على جهاز كمبيوتر وجهاز لوحي وهاتف") },
  },

  /** The founder, in his own words (supplied by the business). */
  founder: {
    eyebrow: t2("About the founder", "عن المؤسس"),
    name: t2("Jassim Al Hajri", "جاسم الهاجري"),
    role: t2("Founder", "المؤسس"),
    location: t2("Qatar", "قطر"),
    headline: [t2("Young in Age.", "شاب في عمره."), t2("Ambitious in Vision.", "طموح في رؤيته.")],
    intro: t2(
      "Jassim Al Hajri is a young entrepreneur based in Qatar, driven by a passion for business, innovation and building new opportunities.",
      "جاسم الهاجري رائد أعمال شاب مقيم في قطر، يحرّكه شغفه بالأعمال والابتكار وصناعة الفرص الجديدة."
    ),
    bio: [
      t2(
        "He believes entrepreneurship is a journey of continuous learning, bold thinking and taking initiative. Rather than following conventional paths, he is focused on exploring ideas, developing meaningful connections and turning opportunities into practical ventures.",
        "يؤمن بأن ريادة الأعمال رحلة من التعلّم المستمر والتفكير الجريء والمبادرة. وبدلاً من السير في المسارات التقليدية، يركّز على استكشاف الأفكار، وبناء علاقات هادفة، وتحويل الفرص إلى مشاريع عملية."
      ),
      t2(
        "With a forward-looking mindset and an interest in business development, Jassim aims to build a professional journey founded on integrity, determination and long-term vision.",
        "بعقلية تتطلع إلى المستقبل واهتمام بتطوير الأعمال، يسعى جاسم إلى بناء مسيرة مهنية قائمة على النزاهة والعزيمة والرؤية بعيدة المدى."
      ),
      t2(
        "As he continues his entrepreneurial journey, his focus remains on personal growth, meaningful collaborations and creating ventures with lasting potential.",
        "ومع مواصلة رحلته في ريادة الأعمال، يبقى تركيزه على النمو الشخصي، والشراكات الهادفة، وإنشاء مشاريع ذات أثر مستدام."
      ),
    ],
    philosophyLabel: t2("His philosophy is simple", "فلسفته بسيطة"),
    philosophy: t2("Start with a vision, learn through experience and build with purpose.", "ابدأ برؤية، وتعلّم من التجربة، وابنِ بهدف."),
    values: [t2("Integrity", "النزاهة"), t2("Determination", "العزيمة"), t2("Long-term vision", "الرؤية بعيدة المدى")],
    photo: { src: "/images/founder.webp", width: 1080, height: 1440, alt: t2("Jassim Al Hajri, founder of Jassim Al Hajri Technologies", "جاسم الهاجري، مؤسس جاسم الهاجري للتقنيات") },
  },

  images: {
    hero: { src: "/images/hero.webp", width: 2400, height: 1357, alt: t2("A desktop computer showing a modern website, framed by emerald glass and brushed-silver ribbons", "جهاز كمبيوتر يعرض موقعاً إلكترونياً حديثاً، تحيط به شرائط من الزجاج الزمردي والفضة") },
    design: { src: "/images/website-design.webp", width: 1600, height: 1600, alt: t2("A responsive website on desktop, tablet and phone", "موقع إلكتروني متجاوب على جهاز كمبيوتر وجهاز لوحي وهاتف") },
    store: { src: "/images/e-commerce.webp", width: 1600, height: 1600, alt: t2("An online store on a laptop and phone", "متجر إلكتروني على جهاز كمبيوتر محمول وهاتف") },
    portal: { src: "/images/customer-portal.webp", width: 1600, height: 1600, alt: t2("A customer portal dashboard on a desktop and phone", "لوحة بوابة عملاء على جهاز كمبيوتر وهاتف") },
    support: { src: "/images/support.webp", width: 1600, height: 1600, alt: t2("A website support and maintenance dashboard", "لوحة متابعة دعم وصيانة موقع إلكتروني") },
  },

  /** The four core services, in display order. */
  services: [
    {
      slug: "website-design-development",
      name: t2("Website Design & Development", "تصميم وتطوير المواقع"),
      short: t2("Modern websites that build trust", "مواقع حديثة تبني الثقة"),
      image: "/images/website-design.webp",
      summary: t2(
        "A website designed around your brand and your customers, then built to be fast, secure and easy to update. Responsive on every screen from day one.",
        "موقع إلكتروني مصمم حول علامتك التجارية وعملائك، ومبني ليكون سريعاً وآمناً وسهل التحديث. متجاوب مع جميع الشاشات منذ اليوم الأول."
      ),
      includes: [
        t2("Custom design and branding", "تصميم مخصص وهوية بصرية"),
        t2("Responsive layouts for phone, tablet and desktop", "تصاميم متجاوبة للهاتف والجهاز اللوحي والكمبيوتر"),
        t2("Content management", "نظام لإدارة المحتوى"),
        t2("Speed and SEO foundations", "أساسيات السرعة وتحسين محركات البحث"),
      ],
      steps: [t2("Discovery call", "مكالمة تعريفية"), t2("Design concepts", "نماذج التصميم"), t2("Development", "التطوير"), t2("Review and refine", "المراجعة والتحسين"), t2("Launch", "الإطلاق")],
    },
    {
      slug: "e-commerce",
      name: t2("E-Commerce Solutions", "حلول التجارة الإلكترونية"),
      short: t2("Online stores that convert", "متاجر إلكترونية تحقق المبيعات"),
      image: "/images/e-commerce.webp",
      summary: t2(
        "Online stores that make it easy to browse, choose and pay: product catalogues, carts, checkout and order management, ready to grow with your business.",
        "متاجر إلكترونية تسهّل التصفح والاختيار والدفع: كتالوج للمنتجات، وسلة تسوق، وإتمام للشراء، وإدارة للطلبات، جاهزة لتنمو مع أعمالك."
      ),
      includes: [
        t2("Product catalogue and categories", "كتالوج المنتجات والتصنيفات"),
        t2("Cart and secure checkout", "سلة التسوق والدفع الآمن"),
        t2("Payment gateway integration", "ربط بوابات الدفع"),
        t2("Order and stock management", "إدارة الطلبات والمخزون"),
      ],
      steps: [t2("Store planning", "تخطيط المتجر"), t2("Design", "التصميم"), t2("Build and payment setup", "البناء وإعداد الدفع"), t2("Product upload and testing", "رفع المنتجات والاختبار"), t2("Launch", "الإطلاق")],
    },
    {
      slug: "customer-portals",
      name: t2("Customer Portals", "بوابات العملاء"),
      short: t2("Accounts, orders and invoices in one place", "الحسابات والطلبات والفواتير في مكان واحد"),
      image: "/images/customer-portal.webp",
      summary: t2(
        "Secure portals where your customers sign in to manage appointments, orders, invoices, documents and support messages, all in one place.",
        "بوابات آمنة يسجّل فيها عملاؤك الدخول لإدارة المواعيد والطلبات والفواتير والمستندات ورسائل الدعم، كل ذلك في مكان واحد."
      ),
      includes: [
        t2("Secure sign-in and profiles", "تسجيل دخول آمن وملفات شخصية"),
        t2("Orders, invoices and documents", "الطلبات والفواتير والمستندات"),
        t2("Appointments and messages", "المواعيد والرسائل"),
        t2("Admin tools for your team", "أدوات إدارة لفريقك"),
      ],
      steps: [t2("Requirements workshop", "ورشة تحديد المتطلبات"), t2("User flows and design", "رحلة المستخدم والتصميم"), t2("Development", "التطوير"), t2("Security and testing", "الأمان والاختبار"), t2("Go live and training", "الإطلاق والتدريب")],
    },
    {
      slug: "support-maintenance",
      name: t2("Support & Maintenance", "الدعم والصيانة"),
      short: t2("Ongoing care for peak performance", "رعاية مستمرة لأفضل أداء"),
      image: "/images/support.webp",
      summary: t2(
        "Ongoing care that keeps your website healthy: updates, backups, security monitoring and performance checks, with a team you can reach when you need a change.",
        "رعاية مستمرة تحافظ على صحة موقعك: تحديثات ونسخ احتياطية ومراقبة أمنية وفحوصات للأداء، مع فريق يمكنك التواصل معه متى احتجت إلى تعديل."
      ),
      includes: [
        t2("Software and security updates", "تحديثات البرامج والأمان"),
        t2("Regular backups", "نسخ احتياطية منتظمة"),
        t2("Uptime and security monitoring", "مراقبة التشغيل والأمان"),
        t2("Content changes and fixes", "تعديلات المحتوى والإصلاحات"),
      ],
      steps: [t2("Website health check", "فحص صحة الموقع"), t2("Care plan agreed", "الاتفاق على خطة الرعاية"), t2("Monitoring and updates", "المراقبة والتحديثات"), t2("Monthly review", "مراجعة شهرية")],
    },
  ],

  /** Reasons to choose the studio. Describes how the work is done, not unverified results. */
  reasons: [
    { title: t2("Design-led", "التصميم أولاً"), text: t2("Every project starts with your brand and your customers, not a template.", "يبدأ كل مشروع من علامتك التجارية وعملائك، لا من قالب جاهز.") },
    { title: t2("Responsive by default", "متجاوب مع كل شاشة"), text: t2("Layouts are built and checked on phones, tablets and desktops.", "تُبنى التصاميم وتُختبر على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر.") },
    { title: t2("Built for speed", "مصمم للسرعة"), text: t2("Optimised images, clean code and SEO foundations from the first release.", "صور محسّنة وشيفرة نظيفة وأساسيات تحسين محركات البحث منذ الإصدار الأول.") },
    { title: t2("Secure", "آمن"), text: t2("Security headers, safe forms and regular updates come as standard.", "إعدادات الحماية والنماذج الآمنة والتحديثات المنتظمة أساسية في كل مشروع.") },
    { title: t2("One team, end to end", "فريق واحد من البداية للنهاية"), text: t2("Design, development, launch and support handled by the same people.", "التصميم والتطوير والإطلاق والدعم يتولاها الفريق نفسه.") },
    { title: t2("Support after launch", "دعم بعد الإطلاق"), text: t2("Care plans keep your site updated, backed up and monitored.", "خطط الرعاية تُبقي موقعك محدّثاً ومحفوظاً احتياطياً وتحت المراقبة.") },
  ],

  faqs: [
    { q: t2("What kinds of websites do you build?", "ما أنواع المواقع التي تبنونها؟"), a: t2("Business websites, online stores, customer portals and custom web applications, designed and developed end to end.", "مواقع الشركات، والمتاجر الإلكترونية، وبوابات العملاء، وتطبيقات الويب المخصصة، نصممها ونطورها من البداية إلى النهاية.") },
    { q: t2("How do I start a project?", "كيف أبدأ مشروعاً؟"), a: t2("Use the project form on this website, message us on WhatsApp, or call us. We will arrange a short call to understand what you need.", "استخدم نموذج المشروع في هذا الموقع، أو راسلنا عبر واتساب، أو اتصل بنا. سنرتب مكالمة قصيرة لفهم احتياجاتك.") },
    { q: t2("Will my website work on mobile?", "هل سيعمل موقعي على الهاتف؟"), a: t2("Yes. Every site is responsive and checked on phones, tablets and desktops before launch.", "نعم. كل موقع متجاوب ويتم اختباره على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر قبل الإطلاق.") },
    { q: t2("Can you take over and maintain my existing website?", "هل يمكنكم تولي موقعي الحالي وصيانته؟"), a: t2("Yes. Start with a website health check and we will recommend a support and maintenance plan.", "نعم. ابدأ بفحص صحة الموقع وسنقترح عليك خطة الدعم والصيانة المناسبة.") },
    { q: t2("Is the website available in Arabic?", "هل يمكن أن يكون الموقع باللغة العربية؟"), a: t2("Yes. We build websites in English, Arabic or both, with proper right-to-left layouts.", "نعم. نبني المواقع بالعربية أو الإنجليزية أو باللغتين معاً، مع تخطيط صحيح من اليمين إلى اليسار.") },
    { q: t2("Can I update the content myself?", "هل يمكنني تحديث المحتوى بنفسي؟"), a: t2("Yes. We can set up easy content editing and show your team how to use it.", "نعم. يمكننا إعداد نظام سهل لتعديل المحتوى وتدريب فريقك على استخدامه.") },
  ],

  nav: [
    { href: "/", label: t2("Home", "الرئيسية") },
    { href: "/services", label: t2("Services", "الخدمات") },
    { href: "/about", label: t2("About", "من نحن") },
    { href: "/work", label: t2("Our Work", "أعمالنا") },
    { href: "/contact", label: t2("Contact", "تواصل معنا") },
  ],

  primaryCta: { href: "/contact", label: t2("Start a Project", "ابدأ مشروعك") },

  whatsappGreeting: t2("Hello Jassim Al Hajri Technologies, I would like to discuss a website project.", "مرحباً جاسم الهاجري للتقنيات، أرغب في مناقشة مشروع موقع إلكتروني."),
};

export type Site = ReturnType<typeof getSite>;
export type Service = Site["services"][number];

/** All site content for one language. */
export const getSite = perLang((lang: Lang) => localize(data, lang));

export function whatsappUrl(message?: string, lang: Lang = "en") {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message ?? getSite(lang).whatsappGreeting)}`;
}
export const telUrl = `tel:${contact.phoneE164}`;
export const mailUrl = `mailto:${contact.email}`;
