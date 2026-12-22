import { DOCTOR } from "./doctor";
import { SERVICES } from "./services";
import { STATIC_ROUTES } from "./siteConfig";
import { localizePath } from "../utils/language";

export { STATIC_ROUTES };

const ALIAS_PATH_MAP = {
  "/services": "/xizmatlar",
  "/about": "/shifokor",
  "/biz-haqimizda": "/shifokor",
  "/shifokorlar": "/shifokor",
  "/doctors": "/shifokor",
  "/gallery": "/galereya",
  "/contact": "/aloqa",
  "/booking": "/qabul",
  "/review": "/baho",
};

export const PAGE_SEO = {
  "/": {
    title: {
      uz: "Dr. Abrorbek Usarov | Toshkentda Ortoped va Ortodont Stomatolog",
      ru: "Dr. Abrorbek Usarov | Ортопед и Ортодонт в Ташкенте",
      en: "Dr. Abrorbek Usarov | Prosthodontist & Orthodontist in Tashkent",
    },
    description: {
      uz: "Toshkentda ortoped-ortodont Abrorbek Usarov (8+ yil, EMU Magistr). Breket, elayner, vinir, sirkon, implant va restavratsiya. +998 97 646 93 03.",
      ru: "Ортопед-ортодонт в Ташкенте Аброрбек Усаров (ТГСИ, магистр EMU, 8+ лет). Брекеты, элайнеры, виниры, цирконий, импланты. +998 97 646 93 03.",
      en: "Tashkent orthodontist & prosthodontist Dr. Abrorbek Usarov (8+ yrs, EMU Master's). Braces, aligners, veneers, zirconia & implants. +998 97 646 93 03.",
    },
    keywords: {
      uz: "Stomatolog Abrorbek, Toshkentda ortodont, Toshkentda ortoped stomatolog, Farhod ko'chasi stomatologiya, Chilonzor stomatolog, breket Toshkent, elayner Toshkent, vinir Toshkent, sirkon toj Toshkent, implant Toshkent, Dr. Abrorbek Usarov, тиш шифокори Тошкент, Фарҳод кўчаси стоматология",
      ru: "Stomatolog Abrorbek, ортодонт Ташкент, стоматолог ортопед Ташкент, стоматология Фархадская Чиланзар, брекеты Ташкент цены, элайнеры Ташкент, виниры Ташкент, циркониевые коронки Ташкент, имплантация зубов Ташкент, Аброрбек Усаров",
      en: "Stomatolog Abrorbek, orthodontist Tashkent, prosthodontist Tashkent, Farkhad street dentist Tashkent, braces Tashkent, clear aligners Tashkent, porcelain veneers Uzbekistan, zirconia crowns Tashkent, dental implants Tashkent, Dr. Abrorbek Usarov",
    },
  },
  "/shifokor": {
    title: {
      uz: "Dr. Abrorbek Usarov haqida — Toshkent | EMU Magistr",
      ru: "О враче Аброрбеке Усарове — Ташкент | Магистр EMU",
      en: "About Dr. Abrorbek Usarov — Tashkent Orthodontist",
    },
    description: {
      uz: "TDSI va EMU magistri Abrorbek Usarov (8+ yil tajriba). Yevropa-Yaponiya standartlari, sertifikatlar va Toshkentdagi qabul tartibi.",
      ru: "ТГСИ, магистратура EMU, 8+ лет стажа, сертификаты и европейско-японские стандарты работы ортопеда-ортодонта Аброрбека Усарова в Ташкенте.",
      en: "Dr. Abrorbek Usarov: 8+ years experience, TSDI & EMU Master's, European & Japanese dental standards and verified credentials in Tashkent.",
    },
    keywords: {
      uz: "Abrorbek Usarov Baxtiyor o'g'li, Toshkent Davlat Stomatologiya instituti, EMU universiteti Magistr, Toshkent ortoped ortodont, stomatolog rezyume sertifikat, Аброрбек Усаров стоматолог Тошкент",
      ru: "Аброрбек Усаров врач, ТГСИ Ташкент, университет EMU магистратура, ортопед ортодонт Ташкент отзывы, сертификаты стоматолога",
      en: "Dr. Abrorbek Usarov biography, TSDI Tashkent, EMU University Master's, certified orthodontist Tashkent",
    },
  },
  "/xizmatlar": {
    title: {
      uz: "Toshkentda stomatologiya xizmatlari | Dr. Abrorbek",
      ru: "Услуги стоматолога в Ташкенте | Dr. Abrorbek",
      en: "Dental Treatments in Tashkent | Dr. Abrorbek",
    },
    description: {
      uz: "Toshkentda breket, elayner, vinir, metallokeramika, sirkon toj, implant va restavratsiya — Yevropa va Yaponiya standartlarida og'riqsiz davolash.",
      ru: "Услуги в Ташкенте: брекеты, элайнеры, виниры, металлокерамика, циркониевые коронки, имплантация и реставрация по стандартам Европы и Японии.",
      en: "Orthodontic, prosthodontic, implant, and aesthetic restoration treatments in Tashkent using modern European & Japanese standards.",
    },
    keywords: {
      uz: "stomatologiya xizmatlari Toshkent, breket qo'yish Toshkent, elaynerlar narxi, vinirlar Toshkent, sirkon va metallokeramika, tish implanti, tish restavratsiyasi, тиш даволаш хизматлари Тошкент",
      ru: "услуги стоматологии Ташкент, поставить брекеты Ташкент, прозрачные элайнеры, виниры цена Ташкент, коронки цирконий Ташкент, реставрация зубов",
      en: "dental treatments Tashkent, braces Tashkent, clear aligners Uzbekistan, veneers Tashkent, zirconia crowns, dental implants",
    },
  },
  "/galereya": {
    title: {
      uz: "Ish muhiti, video va sertifikatlar — Toshkent | Dr. Abrorbek Usarov",
      ru: "Кабинет, видео приёма и сертификаты — Ташкент | Dr. Abrorbek Usarov",
      en: "Clinic Gallery, Workflow Video & Certificates | Dr. Abrorbek Usarov",
    },
    description: {
      uz: "Dr. Abrorbek Usarovning davolash jarayoni videosi (lupa va kofferdam bilan), Aura Smile klinikasi xonalari va rasmiy malaka sertifikatlari.",
      ru: "Видео рабочего процесса доктора Аброрбека Усарова (работа под оптикой и с коффердамом), кабинеты Aura Smile и сертификаты.",
      en: "Clinical workflow video with loupes and rubber dam isolation, Aura Smile treatment suites, and official certificates of Dr. Abrorbek Usarov.",
    },
    keywords: {
      uz: "Dr. Abrorbek galereya, stomatolog ish jarayoni video, Ortho Academy sertifikat, Dental Academy sertifikat, Aura Smile xonalari",
      ru: "галерея стоматолога Ташкент, сертификаты ортодонта, видео лечения зубов",
      en: "Dr. Abrorbek gallery, orthodontic certificates, dental suite photos",
    },
  },
  "/aloqa": {
    title: {
      uz: "Aloqa va qabul — Toshkent | Dr. Abrorbek Usarov",
      ru: "Контакты и запись в Ташкенте | Dr. Abrorbek Usarov",
      en: "Contact & Location — Tashkent | Dr. Abrorbek Usarov",
    },
    description: {
      uz: "Toshkentda Stomatolog Abrorbek Usarov qabuliga yozilish: +998 (97) 646-93-03, Farhod ko'chasi, Telegram @Aura_smile_uz.",
      ru: "Контакты ортопеда-ортодонта Аброрбека Усарова в Ташкенте: +998 (97) 646-93-03, ул. Фархадская, Telegram @Aura_smile_uz.",
      en: "Contact Dr. Abrorbek Usarov in Tashkent: +998 (97) 646-93-03, Farkhad street, Telegram @Aura_smile_uz.",
    },
    keywords: {
      uz: "Stomatolog Abrorbek telefon, +998 97 646 93 03, +998 95 338 99 88, Farhod ko'chasi stomatolog, Aura_smile_uz telegram",
      ru: "Stomatolog Abrorbek телефон, +998 97 646 93 03, +998 95 338 99 88, Фархадская стоматология, запись Ташкент",
      en: "Stomatolog Abrorbek phone Tashkent, Farkhad street dentist, +998 97 646 93 03, Aura_smile_uz telegram",
    },
  },
  "/qabul": {
    title: {
      uz: "Toshkentda stomatolog qabuliga yozilish | Dr. Abrorbek Usarov",
      ru: "Запись к ортопеду-ортодонту в Ташкенте | Dr. Abrorbek Usarov",
      en: "Book Dental Consultation in Tashkent | Dr. Abrorbek Usarov",
    },
    description: {
      uz: "Toshkent, Farhod ko'chasida Dr. Abrorbek Usarov qabuliga onlayn yoziling: breket, elayner, vinir, sirkon, implant. +998 (97) 646-93-03.",
      ru: "Онлайн-запись к ортопеду-ортодонту Аброрбеку Усарову в Ташкенте (ул. Фархадская): брекеты, элайнеры, виниры, имплантация. +998 97 646-93-03.",
      en: "Book an appointment online with Dr. Abrorbek Usarov on Farkhad street in Tashkent for braces, aligners, veneers, crowns, or implants.",
    },
    keywords: {
      uz: "stomatologga yozilish Toshkent, ortodont qabuli Toshkent, Dr. Abrorbek onlayn navbat, tish shifokoriga yozilish",
      ru: "запись к стоматологу Ташкент, запись к ортодонту Ташкент, онлайн запись",
      en: "book dentist Tashkent, book orthodontist Tashkent, appointment Dr. Abrorbek",
    },
  },
  "/baho": {
    title: {
      uz: "Bemorlar fikri va sharhlar | Dr. Abrorbek Usarov — Toshkent",
      ru: "Отзывы пациентов | Dr. Abrorbek Usarov — Ташкент",
      en: "Patient Reviews & Feedback | Dr. Abrorbek Usarov",
    },
    description: {
      uz: "Dr. Abrorbek Usarov qabuli haqida fikringizni Google Maps, Yandex Maps yoki Telegram @Aura_smile_uz orqali qoldiring.",
      ru: "Оставьте честный отзыв о приёме у доктора Аброрбека Усарова в Google, Яндекс Картах или Telegram @Aura_smile_uz.",
      en: "Share your experience with Dr. Abrorbek Usarov on Google Maps, Yandex Maps, or Telegram @Aura_smile_uz.",
    },
    keywords: {
      uz: "Dr. Abrorbek Usarov sharhlar, bemor fikri Toshkent, ortodont sharhlar",
      ru: "Аброрбек Усаров отзывы, отзывы стоматолог Ташкент",
      en: "Dr. Abrorbek Usarov patient reviews, Tashkent dentist feedback",
    },
  },
};

const SERVICE_KEYWORDS = {
  breketlar: {
    uz: "breket Toshkent, breket qo'yish Toshkent, breket narxi Toshkent, ortodont Toshkent, qiyshiq tishlarni to'g'rilash, prikus to'g'rilash, metall breket, keramik breket, брекет қўйиш Тошкент, ортодонт Тошкент",
    ru: "брекеты Ташкент, поставить брекеты Ташкент цена, исправление прикуса Ташкент, ортодонт Ташкент, керамические брекеты, металлические брекеты, самолигирующие брекеты Ташкент",
    en: "braces Tashkent, orthodontist Tashkent, dental braces Uzbekistan, bite correction Tashkent, ceramic braces, metal braces",
  },
  elaynerlar: {
    uz: "elayner Toshkent, elaynerlar narxi Toshkent, shaffof kapa, ko'rinmas breket Toshkent, kapa bilan tish tekislash, элайнер Тошкент, шаффоф капа",
    ru: "элайнеры Ташкент, прозрачные капы для зубов Ташкент цена, выравнивание зубов без брекетов Ташкент, незаметные капы",
    en: "clear aligners Tashkent, invisible braces Uzbekistan, transparent orthodontic trays Tashkent",
  },
  vinirlar: {
    uz: "vinir Toshkent, vinir qo'yish narxi Toshkent, keramik vinir, e-max vinir Toshkent, chiroyli tabassum, tish charxlamasdan vinir, винир қўйиш Тошкент",
    ru: "виниры Ташкент, керамические виниры Ташкент цена, виниры E-max Ташкент, голливудская улыбка Ташкент, обточка под виниры",
    en: "veneers Tashkent, porcelain veneers Uzbekistan, aesthetic smile makeover Tashkent, ceramic veneers",
  },
  "metalkeramika-sirkon": {
    uz: "sirkon toj Toshkent, sirkon tish qo'yish narxi Toshkent, metallokeramika Toshkent, tish toji, ko'prik protez, ortoped stomatolog Toshkent, сиркон тиш қўйиш Тошкент, металлокерамика Тошкент",
    ru: "циркониевые коронки Ташкент цена, металлокерамика Ташкент, безметалловая керамика, замена старых коронок, стоматолог ортопед Ташкент",
    en: "zirconia crowns Tashkent, metal-ceramic crowns Uzbekistan, dental bridges Tashkent, prosthodontist Tashkent",
  },
  implantatsiya: {
    uz: "tish implanti Toshkent, implant qo'yish narxi Toshkent, implant ustiga sirkon toj, yo'q tish o'rniga implant, имплант қўйиш Тошкент, тиш импланти нархи Тошкент",
    ru: "имплантация зубов Ташкент цена, зубной имплант под ключ Ташкент, коронка на имплант цирконий, протезирование на имплантах Ташкент",
    en: "dental implants Tashkent, tooth implant Uzbekistan, implant crown Tashkent, missing tooth replacement",
  },
  restavratsiya: {
    uz: "tish restavratsiyasi Toshkent, estetik plomba Toshkent, singan tish tiklash, old tish restavratsiyasi, kompozit plomba Yaponiya, тиш реставрацияси Тошкент, синиқ тишни тиклаш",
    ru: "реставрация зубов Ташкент, художественная реставрация передних зубов цена Ташкент, восстановление скола зуба, японские композиты",
    en: "tooth restoration Tashkent, aesthetic composite bonding Uzbekistan, chipped tooth repair Tashkent",
  },
  "osstem-3d-rentgen": {
    uz: "Osstem 3D rentgen Toshkent, 3D KT tishlar Toshkent, tish rentgeni narxi Toshkent, TRG rentgen breket uchun, panoramik rentgen OPG, Farhod ko'chasi 3D rentgen, 3D рентген Тошкент, ТРГ ОПТГ",
    ru: "3D КТ зубов Ташкент, рентген зубов OSSTEM Ташкент цена, ОПТГ панорамный снимок Ташкент, ТРГ снимок для брекетов Ташкент, компьютерная томография зубов",
    en: "Osstem 3D CBCT Tashkent, dental 3D CT scan Uzbekistan, panoramic OPG Tashkent, cephalometric TRG braces X-ray",
  },
  "zoom-4-oqartirish": {
    uz: "Zoom 4 tish oqartirish Toshkent, tish oqartirish narxi Toshkent, Zoom 4 oqartirish zararlimi, sovuq LED tish oqartirish, Chilonzor Uchtepa tish oqartirish, тиш оқартириш Zoom 4 Тошкент",
    ru: "отбеливание зубов Zoom 4 Ташкент цена, профессиональное отбеливание зубов Ташкент, холодное LED отбеливание эмали, безопасное отбеливание ACP",
    en: "Zoom 4 teeth whitening Tashkent, LED teeth whitening cost Uzbekistan, safe enamel whitening ACP Tashkent",
  },
};

export const getServiceHeading = (service, lang) => {
  const uzTitle = service.title.uz;
  const uzSuffix = /^(OSSTEM|Zoom)\b/.test(uzTitle)
    ? uzTitle
    : `${uzTitle[0].toLowerCase()}${uzTitle.slice(1)}`;
  return (
    {
      uz: `Toshkentda ${uzSuffix}`,
      ru: `${service.title.ru} в Ташкенте`,
      en: `${service.title.en} in Tashkent`,
    }[lang] || uzTitle
  );
};

export const getSeoMeta = (cleanPathname = "/", lang = "uz") => {
  if (cleanPathname.startsWith("/xizmatlar/") || cleanPathname.startsWith("/services/")) {
    const slug = cleanPathname.split("/").filter(Boolean)[1];
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return {
        title: `${getServiceHeading(svc, lang)} | Dr. Abrorbek`,
        description: svc.shortDesc[lang] || svc.shortDesc.uz,
        keywords: [
          SERVICE_KEYWORDS[svc.slug]?.[lang] || SERVICE_KEYWORDS[svc.slug]?.uz,
          `${svc.title[lang] || svc.title.uz}, ${DOCTOR.brandName}, Toshkent`,
        ]
          .filter(Boolean)
          .join(", "),
        canonicalPath: localizePath(`/xizmatlar/${svc.slug}`, lang),
        service: svc,
      };
    }
  }

  const normalized = ALIAS_PATH_MAP[cleanPathname] || cleanPathname;
  const entry = PAGE_SEO[normalized] || PAGE_SEO["/"];
  return {
    title: entry.title[lang] || entry.title.uz,
    description: entry.description[lang] || entry.description.uz,
    keywords: entry.keywords[lang] || entry.keywords.uz,
    canonicalPath: localizePath(normalized, lang),
    service: null,
  };
};
