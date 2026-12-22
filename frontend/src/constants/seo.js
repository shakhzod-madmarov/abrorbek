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
      uz: "Toshkentda 8+ yillik tajribaga ega ortoped va ortodont stomatolog Abrorbek Usarov (TDSI, EMU Magistr). Breket, elayner, vinir, metallokeramika, sirkon, implant va restavratsiya. +998 95 338 99 88.",
      ru: "Стоматолог-ортопед и ортодонт в Ташкенте Аброрбек Усаров (ТГСИ, магистр EMU, стаж 8+ лет). Брекеты, элайнеры, виниры, цирконий, импланты и реставрация в клинике Aura Smile.",
      en: "Tashkent prosthodontist and orthodontist Dr. Abrorbek Usarov (8+ years experience, TSDI & EMU Master's). Braces, clear aligners, porcelain veneers, zirconia crowns, implants & restorations.",
    },
    keywords: {
      uz: "Toshkentda ortodont, Toshkentda ortoped stomatolog, yaxshi stomatolog Toshkent, breket Toshkent, breket qo'yish narxi Toshkent, elayner Toshkent, vinir Toshkent, sirkon toj Toshkent, metallokeramika Toshkent, implant Toshkent, tish restavratsiyasi Toshkent, Dr. Abrorbek Usarov, Aura Smile Toshkent, тиш шифокори Тошкент, брекет қўйиш Тошкент, винир Тошкент, имплант Тошкент",
      ru: "ортодонт Ташкент, стоматолог ортопед Ташкент, хороший стоматолог в Ташкенте, брекеты Ташкент цены, элайнеры Ташкент, виниры Ташкент, циркониевые коронки Ташкент, металлокерамика Ташкент, имплантация зубов Ташкент, реставрация зубов Ташкент, Аброрбек Усаров, Aura Smile Ташкент",
      en: "orthodontist Tashkent, prosthodontist Tashkent, best dentist Tashkent, braces Tashkent, clear aligners Tashkent, porcelain veneers Uzbekistan, zirconia crowns Tashkent, dental implants Tashkent, Dr. Abrorbek Usarov",
    },
  },
  "/shifokor": {
    title: {
      uz: "Abrorbek Usarov haqida — Toshkentda Ortoped-Ortodont | EMU Magistr",
      ru: "О враче Аброрбеке Усарове — Ортопед-ортодонт в Ташкенте | Магистр EMU",
      en: "About Dr. Abrorbek Usarov — Tashkent Prosthodontist & Orthodontist",
    },
    description: {
      uz: "Toshkent Davlat Stomatologiya instituti va EMU universiteti magistri Abrorbek Usarov (8+ yil tajriba). Yevropa va Yaponiya standartlari, sertifikatlar va Toshkentdagi qabul tartibi.",
      ru: "Образование (ТГСИ, магистратура EMU), стаж более 8 лет, сертификаты и европейско-японские стандарты работы ортопеда-ортодонта Аброрбека Усарова в Ташкенте.",
      en: "Meet Dr. Abrorbek Usarov: 8+ years experience, TSDI & EMU University Master's training, European & Japanese dental standards, and verified credentials in Tashkent.",
    },
    keywords: {
      uz: "Abrorbek Usarov Baxtiyor o'g'li, Toshkent Davlat Stomatologiya instituti, EMU universiteti Magistr, Toshkent ortoped ortodont, stomatolog rezyume sertifikat, Аброрбек Усаров стоматолог Тошкент",
      ru: "Аброрбек Усаров врач, ТГСИ Ташкент, университет EMU магистратура, ортопед ортодонт Ташкент отзывы, сертификаты стоматолога",
      en: "Dr. Abrorbek Usarov biography, TSDI Tashkent, EMU University Master's, certified orthodontist Tashkent",
    },
  },
  "/xizmatlar": {
    title: {
      uz: "Toshkentda stomatologiya xizmatlari: Breket, Elayner, Vinir, Implant | Dr. Abrorbek",
      ru: "Услуги стоматолога в Ташкенте: Брекеты, Элайнеры, Виниры, Импланты | Dr. Abrorbek",
      en: "Dental Treatments in Tashkent: Braces, Aligners, Veneers & Implants | Dr. Abrorbek",
    },
    description: {
      uz: "Toshkentda Yevropa va Yaponiya standartlari asosida breket, elayner, vinir, metallokeramika, sirkon toj, implant va estetik restavratsiya xizmatlari. Qulay va og'riqsiz yechimlar.",
      ru: "Функциональные и эстетические услуги в Ташкенте: брекеты, элайнеры, виниры, металлокерамика, циркониевые коронки, имплантация и реставрация по стандартам Европы и Японии.",
      en: "Comprehensive orthodontic, prosthodontic, implant, and aesthetic restoration treatments in Tashkent using modern European & Japanese standards.",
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
      uz: "Toshkent shahrida Dr. Abrorbek Usarov qabuliga yozilish: +998 (95) 338-99-88, Telegram @Aura_smile_uz, Instagram @dr_abrorbek_usarov. Barcha tumanlar uchun qulay qabul.",
      ru: "Контакты ортопеда-ортодонта Аброрбека Усарова в Ташкенте: +998 (95) 338-99-88, Telegram @Aura_smile_uz, Instagram @dr_abrorbek_usarov.",
      en: "Contact Dr. Abrorbek Usarov in Tashkent: +998 (95) 338-99-88, Telegram @Aura_smile_uz, Instagram @dr_abrorbek_usarov.",
    },
    keywords: {
      uz: "stomatolog telefon Toshkent, +998 95 338 99 88, Aura_smile_uz telegram, dr_abrorbek_usarov instagram, Toshkent stomatolog manzil",
      ru: "телефон стоматолога Ташкент, +998 95 338 99 88, Aura_smile_uz телеграм, запись Ташкент",
      en: "dentist phone Tashkent, Dr. Abrorbek Usarov contact, Aura_smile_uz telegram",
    },
  },
  "/qabul": {
    title: {
      uz: "Toshkentda stomatolog qabuliga yozilish | Dr. Abrorbek Usarov",
      ru: "Запись к ортопеду-ортодонту в Ташкенте | Dr. Abrorbek Usarov",
      en: "Book Dental Consultation in Tashkent | Dr. Abrorbek Usarov",
    },
    description: {
      uz: "Toshkent shahrida Dr. Abrorbek Usarov qabuliga onlayn yoziling: breket, elayner, vinir, sirkon, implant yoki restavratsiya. +998 (95) 338-99-88.",
      ru: "Онлайн-запись к ортопеду-ортодонту Аброрбеку Усарову в Ташкенте: брекеты, элайнеры, виниры, коронки, имплантация и реставрация.",
      en: "Book an appointment online with Dr. Abrorbek Usarov in Tashkent for braces, aligners, veneers, crowns, implants, or restoration.",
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
};

export const getServiceHeading = (service, lang) =>
  ({
    uz: `Toshkentda ${service.title.uz[0].toLowerCase()}${service.title.uz.slice(1)}`,
    ru: `${service.title.ru} в Ташкенте`,
    en: `${service.title.en} in Tashkent`,
  })[lang] || service.title.uz;

export const getSeoMeta = (cleanPathname = "/", lang = "uz") => {
  if (cleanPathname.startsWith("/xizmatlar/") || cleanPathname.startsWith("/services/")) {
    const slug = cleanPathname.split("/").filter(Boolean)[1];
    const svc = SERVICES.find((s) => s.slug === slug);
    if (svc) {
      return {
        title: `${getServiceHeading(svc, lang)} | Dr. Abrorbek Usarov`,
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
