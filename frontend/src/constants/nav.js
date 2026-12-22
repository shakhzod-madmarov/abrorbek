export const UI_COPY = {
  nav: {
    links: [
      { path: "/", label: { uz: "Bosh sahifa", ru: "Главная", en: "Home" } },
      { path: "/shifokor", label: { uz: "Shifokor haqida", ru: "О враче", en: "About Doctor" } },
      { path: "/xizmatlar", label: { uz: "Xizmatlar", ru: "Услуги", en: "Treatments" } },
      { path: "/galereya", label: { uz: "Galereya", ru: "Галерея", en: "Gallery" } },
      { path: "/aloqa", label: { uz: "Aloqa", ru: "Контакты", en: "Contact" } },
    ],
    bookBtn: { uz: "Qabulga yozilish", ru: "Записаться", en: "Book a visit" },
  },
  hero: {
    pill: {
      uz: "Toshkent • Ortoped-Ortodont",
      ru: "Ташкент • Ортопед-ортодонт",
      en: "Tashkent • Prosthodontist & Orthodontist",
    },
    titlePart1: {
      uz: "Sog'lom tish va",
      ru: "Здоровые зубы и",
      en: "Healthy function,",
    },
    titleHighlight: {
      uz: "go'zal tabassum",
      ru: "гармоничная улыбка",
      en: "confident smiles",
    },
    titlePart2: {
      uz: "Toshkentda og'riqsiz va qulay stomatologik yechimlar",
      ru: "Бережное и точное лечение в Ташкенте",
      en: "Comfort-first dental care in Tashkent",
    },
    ctaPrimary: {
      uz: "Qabulga yozilish",
      ru: "Записаться на приём",
      en: "Book Appointment",
    },
    lead: {
      uz: "Ortoped va ortodont Abrorbek Usarov — 8+ yillik tajriba, EMU universiteti magistri. Har bir bemorni tinglab, Yevropa va Yaponiya standartlari asosida qulay davolash taklif qilamiz.",
      ru: "Врач-ортопед и ортодонт Аброрбек Усаров — стаж 8+ лет, магистр EMU. Внимательный приём и современные протоколы Европы и Японии в клинике Aura Smile.",
      en: "Dr. Abrorbek Usarov brings 8+ years clinical experience and a Master's degree from EMU University — listening carefully to deliver lasting, comfortable results.",
    },
    tour: {
      uz: "Ish jarayoni",
      ru: "Видео приёма",
      en: "Clinical workflow",
    },
    links: [
      { path: "/xizmatlar/breketlar", label: { uz: "Breket tizimlari", ru: "Брекет-системы", en: "Braces" } },
      { path: "/xizmatlar/elaynerlar", label: { uz: "Elaynerlar", ru: "Элайнеры", en: "Clear aligners" } },
      { path: "/xizmatlar/vinirlar", label: { uz: "Vinir va Sirkon", ru: "Виниры и Цирконий", en: "Veneers & Zirconia" } },
      { path: "/xizmatlar/implantatsiya", label: { uz: "Implant va Restavratsiya", ru: "Импланты и Реставрация", en: "Implants & Restorations" } },
    ],
  },
  sections: {
    servicesKicker: { uz: "Klinik yo'nalishlar", ru: "Клинические направления", en: "Clinical expertise" },
    servicesTitle: { uz: "Toshkentda stomatologik xizmatlar", ru: "Стоматологические услуги в Ташкенте", en: "Dental treatments in Tashkent" },
    servicesSubtitle: {
      uz: "Yevropa va Yaponiya materiallari asosida funksional hamda estetik yechimlar.",
      ru: "Функциональное и эстетическое лечение по стандартам Европы и Японии.",
      en: "Functional and aesthetic treatments built on European and Japanese protocols.",
    },
    detailsBtn: { uz: "Batafsil", ru: "Подробнее", en: "Details" },
    allServicesBtn: { uz: "Barcha xizmatlar", ru: "Все услуги", en: "All treatments" },
  },
  footer: {
    navHeading: {
      uz: "Dr. Abrorbek Usarov sayti navigatsiyasi va Toshkent manzili",
      ru: "Навигация и контакты Dr. Abrorbek Usarov в Ташкенте",
      en: "Dr. Abrorbek Usarov navigation and Tashkent location",
    },
    aboutText: {
      uz: "Toshkent shahrida 8+ yillik tajribaga ega ortoped va ortodont stomatolog.",
      ru: "Стоматолог-ортопед и ортодонт в Ташкенте, опыт более 8 лет.",
      en: "Prosthodontist & orthodontist in Tashkent City, 8+ years experience.",
    },
    quickLinks: { uz: "Bo'limlar", ru: "Разделы", en: "Pages" },
    coreServices: { uz: "Xizmatlar", ru: "Услуги", en: "Treatments" },
    contactTitle: { uz: "Aloqa va manzil", ru: "Контакты и адрес", en: "Contact & location" },
    leaveReview: { uz: "Fikr qoldirish", ru: "Оставить отзыв", en: "Leave feedback" },
    yandexDirections: { uz: "Toshkent (Yandex Xarita)", ru: "Ташкент (Яндекс Карты)", en: "Tashkent map" },
    fullMapBtn: { uz: "Aloqa va manzil", ru: "Контакты и адрес", en: "Contact & address" },
    mapFrameTitle: {
      uz: "Toshkent shahri xaritasi — Dr. Abrorbek Usarov",
      ru: "Карта Ташкента — Dr. Abrorbek Usarov",
      en: "Tashkent City Map — Dr. Abrorbek Usarov",
    },
    copyrightPrefix: {
      uz: "Dr. Abrorbek Usarov — Toshkent. Barcha huquqlar himoyalangan.",
      ru: "Dr. Abrorbek Usarov — Ташкент. Все права защищены.",
      en: "Dr. Abrorbek Usarov — Tashkent. All rights reserved.",
    },
  },
};

export const navLabel = (path) => UI_COPY.nav.links.find((l) => l.path === path)?.label;
