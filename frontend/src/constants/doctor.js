const cert = (slug, year, issuer, title) => ({
  slug,
  year,
  issuer,
  title,
  src: `/photos/sertifikatlar/${slug}-1400.webp`,
  thumb: `/photos/sertifikatlar/${slug}-640.webp`,
  width: 1400,
  height: 1050,
});

export const DOCTOR = {
  id: "abrorbek-usarov",
  brandName: "Dr. Abrorbek Usarov",
  shortBrand: "DR. ABRORBEK",
  name: "Dr. Abrorbek Usarov",
  fullName: "Abrorbek Usarov Baxtiyor o'g'li",
  domain: "dr-abrorbek.uz",
  siteUrl: "https://dr-abrorbek.uz",
  alternateNames: [
    "Stomatolog Abrorbek",
    "Dr. Abrorbek Usarov",
    "Abrorbek Usarov Baxtiyor o'g'li",
    "Dr. Abrorbek Usarov Toshkent",
    "Stomatolog Abrorbek Usarov",
    "Ortoped Ortodont Toshkent",
    "Стоматолог Аброрбек Усаров Ташкент",
    "Ортопед Ортодонт Ташкент",
  ],
  photo: {
    src: "/photos/shifokorlar/abrorbek-usarov-800.webp",
    srcSet: "/photos/shifokorlar/abrorbek-usarov-400.webp 400w, /photos/shifokorlar/abrorbek-usarov-800.webp 800w",
    width: 800,
    height: 1000,
  },
  role: {
    uz: "Ortoped va Ortodont stomatolog",
    ru: "Стоматолог-ортопед и ортодонт",
    en: "Prosthodontist & Orthodontist",
  },
  experienceYears: 8,
  education: [
    {
      institution: {
        uz: "Toshkent Davlat Stomatologiya instituti (TDSI)",
        ru: "Ташкентский государственный стоматологический институт (ТГСИ)",
        en: "Tashkent State Dental Institute (TSDI)",
      },
      degree: {
        uz: "Stomatologiya fakulteti — oliy tibbiy ta'lim",
        ru: "Стоматологический факультет — высшее медицинское образование",
        en: "Faculty of Dentistry — DDS / dental medical degree",
      },
    },
    {
      institution: {
        uz: "EMU universiteti (Toshkent)",
        ru: "Университет EMU (Ташкент)",
        en: "EMU University (Tashkent)",
      },
      degree: {
        uz: "Magistratura — ortodontiya va ortopedik stomatologiya",
        ru: "Магистратура — ортодонтия и ортопедическая стоматология",
        en: "Master's degree (Magistr) — orthodontics & prosthodontics",
      },
    },
  ],
  tagline: {
    uz: "Har bir bemor go'zal tabassumga va mamnun bo'lishga loyiq",
    ru: "Каждый пациент достоин красивой улыбки и удовлетворённости результатом",
    en: "Every patient deserves a beautiful smile and full satisfaction",
  },
  subTagline: {
    uz: "Toshkent shahrida 8 yildan ortiq tajribaga ega ortoped va ortodont stomatolog. Toshkent Davlat Stomatologiya instituti bitiruvchisi, EMU universiteti magistri. Yevropa va Yaponiya standartlari asosida breket, elayner, vinir, sirkon, implant va restavratsiya.",
    ru: "Стоматолог-ортопед и ортодонт в Ташкенте с опытом более 8 лет. Выпускник ТГСИ и магистр университета EMU. Брекеты, элайнеры, виниры, цирконий, имплантация и реставрация по европейским и японским стандартам.",
    en: "Tashkent-based prosthodontist and orthodontist with over 8 years of experience. Graduate of Tashkent State Dental Institute and Master's graduate at EMU University delivering care to European and Japanese standards.",
  },
  bio: {
    uz: "Usarov Abrorbek Baxtiyor o'g'li — Toshkent shahrida 8 yildan ortiq amaliy tajribaga ega ortoped va ortodont stomatolog. Toshkent Davlat Stomatologiya institutini tamomlab, EMU universitetida magistratura (Magistr) bosqichida tahsil olgan. Hozirda Toshkent shahrida bemorlarni qabul qiladi — har bir bemorni tinglab, og'riqsiz va qulay yechim berishga intiladi.",
    ru: "Усаров Аброрбек Бахтиёр угли — стоматолог-ортопед и ортодонт в городе Ташкенте со стажем более 8 лет. Окончил ТГСИ и магистратуру университета EMU. Ведёт приём в Ташкенте: внимательно выслушивает каждого пациента и подбирает безболезненное решение по стандартам Европы и Японии.",
    en: "Abrorbek Usarov Baxtiyor o'g'li is a Tashkent prosthodontist and orthodontist with over 8 years of clinical experience. A graduate of Tashkent State Dental Institute with Master's training at EMU University, he sees patients in Tashkent City, focusing on attentive listening and gentle, predictable care.",
  },
  quote: {
    uz: "Har bir bemorni tinglab, muammosiga qulay va oson yechim topish — eng muhim maqsadim. Har bir bemor go'zal tabassumga va mamnun bo'lishga loyiq.",
    ru: "Выслушать каждого пациента и предложить комфортное и простое решение — моя главная цель. Каждый пациент достоин красивой улыбки и довольного результата.",
    en: "Listening carefully to each patient to offer a comfortable, straightforward solution is my priority. Every patient deserves a beautiful smile and peace of mind.",
  },
  phones: [
    {
      display: "+998 (97) 646-93-03",
      href: "tel:+998976469303",
      raw: "+998976469303",
      primary: true,
      label: { uz: "Qabul telefoni (asosiy)", ru: "Основной телефон", en: "Direct phone" },
    },
    {
      display: "+998 (95) 338-99-88",
      href: "tel:+998953389988",
      raw: "+998953389988",
      primary: false,
      label: { uz: "Qo'shimcha raqam", ru: "Дополнительный номер", en: "Reception phone" },
    },
  ],
  social: {
    telegram: "https://t.me/Aura_smile_uz",
    telegramHandle: "@Aura_smile_uz",
    instagram: "https://www.instagram.com/dr_abrorbek_usarov/",
    instagramHandle: "@dr_abrorbek_usarov",
  },
  cities: [
    {
      id: "tashkent",
      name: { uz: "Toshkent shahri, Farhod ko'chasi", ru: "г. Ташкент, ул. Фархадская", en: "Farkhad street, Tashkent" },
      detail: {
        uz: "Toshkent shahri, Farhod ko'chasi (Chilonzor / Uchtepa hududi — aniq mo'ljal qabulga yozilganda yuboriladi)",
        ru: "г. Ташкент, ул. Фархадская (Чиланзар / Учтепа — точный ориентир отправляется при записи)",
        en: "Farkhad street, Tashkent (Chilonzor / Uchtepa area — exact landmark shared upon booking)",
      },
    },
  ],
  tashkentDistricts: [
    "Chilonzor",
    "Uchtepa",
    "Yakkasaroy",
    "Shayxontohur",
    "Yunusobod",
    "Mirzo Ulug'bek",
    "Mirobod",
    "Olmazor",
    "Yashnobod",
    "Sergeli",
    "Bektemir",
    "Yangihayot",
  ],
  addressParts: {
    streetAddress: {
      uz: "Farhod ko'chasi, Toshkent",
      ru: "ул. Фархадская, Ташкент",
      en: "Farkhad street, Tashkent",
    },
    locality: { uz: "Toshkent", ru: "Ташкент", en: "Tashkent" },
    region: { uz: "Toshkent shahri", ru: "г. Ташкент", en: "Tashkent City" },
    postalCode: "100000",
    country: "UZ",
  },
  address: {
    uz: "Toshkent shahri, Farhod ko'chasi (Chilonzor / Uchtepa)",
    ru: "г. Ташкент, ул. Фархадская (Чиланзар / Учтепа)",
    en: "Farkhad street, Tashkent (Chilonzor / Uchtepa)",
  },
  languagesSpoken: { uz: "o'zbek, rus", ru: "узбекский, русский", en: "Uzbek, Russian" },
  hours: {
    badge: { uz: "Har kuni 09:00–20:00 (yozilish orqali)", ru: "Приём 09:00–20:00 по записи", en: "Appointments 09:00–20:00" },
    schedule: {
      uz: "Dushanba–Shanba, 09:00–20:00 (Toshkent, Farhod ko'chasi)",
      ru: "Пн–Сб, 09:00–20:00 (Ташкент, ул. Фархадская)",
      en: "Mon–Sat, 09:00–20:00 (Farkhad street, Tashkent)",
    },
  },
  geo: {
    lat: 41.288084,
    lng: 69.183626,
  },
  maps: {
    yandexCityUrl: "https://yandex.uz/maps/10335/tashkent/?text=Farhod%20ko%27chasi%2C%20Toshkent",
    googleMapsCityUrl: "https://maps.google.com/?q=Farkhad+street,+Tashkent",
    yandexWidgetSrc: "https://yandex.uz/map-widget/v1/?ll=69.183626%2C41.288084&z=14&pt=69.183626,41.288084,pm2blm",
  },
  features: {
    uz: [
      "Har bir bemorni shaxsan tinglab, muammosiga og'riqsiz, qulay va oson yechim taklif qilish",
      "Zamonaviy Yevropa va Yaponiya materiallari hamda xalqaro davolash standartlari",
      "Funksional chaynash qulayligi va tabiiy estetik tabassum uyg'unligi",
      "Stomatologik lupa va kofferdam (rezina to'siq) ostida aniq va toza ishlash",
      "Toshkent shahrining barcha tumanlaridan bemorlar uchun qulay qabul tartibi",
    ],
    ru: [
      "Индивидуальный приём: внимательно выслушиваю жалобы и подбираю безболезненное, понятное решение",
      "Современные европейские и японские материалы и клинические протоколы",
      "Баланс правильной жевательной функции и естественной эстетики улыбки",
      "Работа под стоматологической оптикой (бинокулярами) и с коффердамом",
      "Удобная запись для жителей всех районов города Ташкента",
    ],
    en: [
      "Listening closely to every patient to provide painless, comfortable, easy-to-follow treatment plans",
      "Modern European and Japanese dental materials and clinical protocols",
      "Harmonizing comfortable chewing function with natural smile aesthetics",
      "Precision work under dental magnifying loupes and rubber dam isolation",
      "Convenient appointment scheduling for patients across all Tashkent districts",
    ],
  },
  technologies: [
    {
      name: {
        uz: "OSSTEM 3D Rentgen (CBCT / OPG / TRG)",
        ru: "3D-томограф OSSTEM (КТ / ОПТГ / ТРГ)",
        en: "OSSTEM 3D CBCT & Cephalometric X-Ray",
      },
      detail: {
        uz: "3-in-1 raqamli diagnostika (~10 soniyada skanerlash, 50–80 mkm aniqlik, past rentgen dozasi). Breket/elayner uchun TRG va implant uchun suyak-nerv 3D xaritasi.",
        ru: "Диагностика 3-в-1 (сканирование ~10 сек, точность 50–80 мкм, сниженная лучевая нагрузка): 3D КТ, ОПТГ и ортодонтический снимок ТРГ перед брекетами или имплантацией.",
        en: "3-in-1 low-dose imaging (~10s scan, 50–80 µm resolution): 3D CBCT, panoramic OPG, and orthodontic cephalometry (TRG) for braces, aligners, and implant planning.",
      },
    },
    {
      name: {
        uz: "Zoom 4 sovuq LED oqartirish va ACP himoya",
        ru: "Холодное LED-отбеливание Zoom 4 + ACP",
        en: "Zoom 4 Cold-LED Whitening + ACP",
      },
      detail: {
        uz: "400–505 nm sovuq ko'k LED yorug'lik nervni qizdirmasdan tishni 1 tashrifda 4–8 tongacha oqartiradi; milk LiquiDam bilan himoyalanadi, yakunda ACP gel emalni mustahkamlaydi.",
        ru: "Холодный LED-спектр 400–505 нм осветляет эмаль на 4–8 тонов без перегрева пульпы; десна защищается коффердамом, а гель ACP снижает чувствительность.",
        en: "Cold 400–505 nm LED light brightens enamel 4–8 shades in one visit without overheating pulp; gums are shielded and ACP remineralizing gel protects enamel.",
      },
    },
    {
      name: {
        uz: "Stomatologik lupa bilan aniq nazorat",
        ru: "Оптическое увеличение (бинокуляры)",
        en: "Dental magnifying loupes",
      },
      detail: {
        uz: "Vinir, toj va tish restavratsiyalarini kattalashtirish ostida bajarish — chetlarning mukammal zich yopishishi va minimal charxlash kafolati.",
        ru: "Подготовка под виниры, коронки и реставрации под увеличением — идеальное прилегание и бережное сохранение тканей зуба.",
        en: "Preparing veneers, crowns, and restorations under magnification ensures ultra-tight margins and minimal tooth reduction.",
      },
    },
    {
      name: {
        uz: "Yevropa va Yaponiya materiallari",
        ru: "Материалы Европы и Японии",
        en: "European & Japanese materials",
      },
      detail: {
        uz: "Sertifikatlangan Yevropa va Yaponiya kompozitlari, adgeziv tizimlari, keramik hamda sirkon bloklari — mustahkamlik va tabiiy rang.",
        ru: "Сертифицированные европейские и японские композиты, адгезивные системы, керамика и диоксид циркония — прочность и естественный блеск.",
        en: "Certified European and Japanese composites, bonding systems, ceramics, and zirconia for lasting strength and natural translucency.",
      },
    },
    {
      name: {
        uz: "Kofferdam (rezina to'siq) izolatsiyasi",
        ru: "Изоляция коффердамом",
        en: "Rubber dam isolation",
      },
      detail: {
        uz: "Restavratsiya va vinirlarni yopishtirishda tish so'lakdan to'liq ajratiladi — bu plomba va keramikaning uzoq yillar mustahkam turishini ta'minlaydi.",
        ru: "Полная изоляция зуба от слюны при реставрации и фиксации виниров — залог надёжного сцепления и долгого срока службы.",
        en: "Keeping the working tooth completely dry during restorations and veneer bonding guarantees durable adhesion.",
      },
    },
    {
      name: {
        uz: "Funksional prikus va bo'g'im hisobi",
        ru: "Функциональный расчёт прикуса",
        en: "Functional bite & TMJ alignment",
      },
      detail: {
        uz: "Har bir toj, vinir yoki implant ustidagi tish chaynash yuklamasiga moslab qo'yiladi — chaynash qulay va charchoqsiz bo'ladi.",
        ru: "Каждая коронка, винир и протез на импланте моделируется с учётом жевательной нагрузки — без дискомфорта и перегрузки.",
        en: "Every crown, veneer, and implant restoration is balanced to your natural bite for effortless, comfortable chewing.",
      },
    },
  ],
  certificates: [
    cert("ortho-academy-mini-rezidentura-2025", 2025, "Ortho Academy", {
      uz: "Ortodontiya bo'yicha «Mini-Rezidentura» dasturi",
      ru: "Программа «Мини-резидентура» по ортодонтии",
      en: "“Mini-Residency” orthodontics programme",
    }),
    cert("dental-academy-vinirlar-a-z-2025", 2025, "Dental Academy, Toshkent", {
      uz: "«Vinirlar A dan Z gacha» kursi, 16 soat",
      ru: "Курс «Виниры от А до Я», 16 часов",
      en: "“Veneers from A to Z” course, 16 hours",
    }),
    cert("dental-academy-toj-vinir-preparatsiya-2024", 2024, "Dental Academy", {
      uz: "Toj va vinir uchun tishni tayyorlash (ortopediya kursi)",
      ru: "Препарирование зубов под коронки и виниры (курс ортопедии)",
      en: "Mastering Advanced Techniques in Crown and Veneer Preparation",
    }),
    cert("bek-dental-ortodontiya-2024", 2024, "Bek Dental — Project Orthofocus", {
      uz: "«Ortodontiyada zamonaviy davolash usullari 2.0», 32 soat",
      ru: "«Современные методы лечения в ортодонтии 2.0», 32 часа",
      en: "“Modern orthodontic treatment methods 2.0”, 32 hours",
    }),
    cert("dental-academy-restavratsiya-2024", 2024, "Dental Academy & Bek Dental Academy", {
      uz: "Frontal va jag' tishlari restavratsiyasi — amaliy kurs",
      ru: "Реставрация фронтальных и жевательных зубов — практический курс",
      en: "Front and posterior tooth restoration — hands-on course",
    }),
  ],
};
