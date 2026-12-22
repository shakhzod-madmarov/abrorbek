export const SERVICE_CATEGORIES = [
  { id: "all", label: { uz: "Barcha xizmatlar", ru: "Все услуги", en: "All treatments" } },
  { id: "ortho", label: { uz: "Ortodontiya", ru: "Ортодонтия", en: "Orthodontics" } },
  { id: "prosthetics", label: { uz: "Ortopediya va Restavratsiya", ru: "Ортопедия и реставрация", en: "Prosthodontics & Implants" } },
  { id: "diagnostics", label: { uz: "3D Rentgen (OSSTEM)", ru: "3D-рентген (OSSTEM)", en: "OSSTEM 3D X-Ray" } },
  { id: "whitening", label: { uz: "Zoom 4 Oqartirish", ru: "Отбеливание Zoom 4", en: "Zoom 4 Whitening" } },
];

export const SERVICES = [
  {
    slug: "breketlar",
    bookingId: "breketlar",
    category: "ortho",
    imageKey: "braces",
    imageAlt: {
      uz: "Toshkentda breket tizimi bilan tishlarni tekislash — Dr. Abrorbek Usarov",
      ru: "Выравнивание зубов брекетами в Ташкенте — Dr. Abrorbek Usarov",
      en: "Orthodontic braces treatment in Tashkent — Dr. Abrorbek Usarov",
    },
    shortTitle: { uz: "Breket", ru: "Брекеты", en: "Braces" },
    title: {
      uz: "Breket tizimlari",
      ru: "Брекет-системы",
      en: "Orthodontic braces",
    },
    shortDesc: {
      uz: "Qiyshiq tishlar va noto'g'ri prikusni zamonaviy Yevropa va Yaponiya breket tizimlari bilan tekislash. Toshkentda 8+ yillik tajriba bilan aniq reja.",
      ru: "Исправление прикуса и выравнивание зубов современными европейскими и японскими брекет-системами в Ташкенте. Прогноз сроков до начала лечения.",
      en: "Straightening teeth and correcting bite alignment in Tashkent with European & Japanese bracket systems and upfront timelines.",
    },
    overview: {
      uz: "Breket tizimi — har qanday murakkablikdagi prikus buzilishi va tish qiyshiqligini ishonchli to'g'irlash usuli. Toshkentda qabul olib boruvchi ortodont Dr. Abrorbek Usarov (EMU universiteti magistri) davolashni boshlashdan oldin rentgen va raqamli tahlil o'tkazadi: har bir tishning harakat yo'nalishi, davolash muddati va kutilayotgan natija bemorga tushunarli tilda ko'rsatiladi. Yevropa va Yaponiya breketlari tish ildiziga ortiqcha yuk bermasdan barqaror natija beradi.",
      ru: "Брекет-система — надёжный метод исправления прикуса и неровного зубного ряда любой сложности. Врач-ортодонт в Ташкенте Аброрбек Усаров (магистр EMU) перед установкой проводит рентген-диагностику и цифровой расчёт: пациент заранее видит план, этапы и примерные сроки. Европейские и японские системы бережно и предсказуемо перемещают зубы.",
      en: "Braces reliably correct crowding and complex bite discrepancies at any adult or teen age. In Tashkent, Dr. Abrorbek Usarov (Master's in Orthodontics/Prosthodontics, EMU University) evaluates digital X-rays and arch proportions upfront so you see your exact timeline and expected result before bonding.",
    },
    duration: { uz: "45–60 daq (o'rnatish) • 12–18 oy", ru: "45–60 мин (фиксация) • 12–18 мес", en: "45–60 min bonding • 12–18 mo" },
    anesthesia: { uz: "Og'riqsiz, anesteziya talab qilmaydi", ru: "Безболезненно, без анестезии", en: "Painless, no anaesthetic needed" },
    warrantyNote: { uz: "Yevropa & Yaponiya tizimlari", ru: "Системы Европы и Японии", en: "European & Japanese systems" },
    protocols: [
      {
        title: { uz: "Tinglash, diagnostika va reja", ru: "Осмотр, снимки и план", en: "Consultation & digital analysis" },
        desc: {
          uz: "Bemorning shikoyati tinglanadi, raqamli rentgen va fotoprotokol olinadi. Metall, keramik yoki o'z-o'zidan bog'lanuvchi breket va muddat kelishiladi.",
          ru: "Выслушиваются пожелания, делаются снимки и фотопротокол. Подбирается металлический, керамический или самолигирующий вариант и согласуются сроки.",
          en: "We review your X-rays and photos, listen to your goals, and select metal, ceramic, or self-ligating brackets with clear timelines.",
        },
      },
      {
        title: { uz: "Lupa ostida aniq o'rnatish", ru: "Точная фиксация", en: "Precision bonding" },
        desc: {
          uz: "Har bir breket tish yuzasiga lupa nazorati ostida aniq balandlikda yopishtiriladi. Jarayon og'riqsiz o'tadi.",
          ru: "Каждый брекет фиксируется под оптикой на выверенной высоте. Процедура проходит комфортно и без боли.",
          en: "Each bracket is placed under magnification at the optimal height in a comfortable, pain-free visit.",
        },
      },
      {
        title: { uz: "Oylik nazorat va retensiya", ru: "Коррекции и ретенция", en: "Monthly visits & retention" },
        desc: {
          uz: "Har 4–6 haftada yoylar sozlanadi, yakunda natija saqlanishi uchun ko'rinmas reteyner qo'yiladi.",
          ru: "Каждые 4–6 недель проводится активация дуг, а после снятия устанавливается невидный ретейнер для фиксации результата.",
          en: "Every 4–6 weeks wires are adjusted gently, followed by discreet retainers at completion so teeth remain straight.",
        },
      },
    ],
    comparison: {
      title: { uz: "Breket yoki Elayner — qaysi biri sizga mos?", ru: "Брекеты или элайнеры — что выбрать?", en: "Braces vs. Clear Aligners" },
      columns: [
        { uz: "Mezon", ru: "Критерий", en: "Criteria" },
        { uz: "Breket tizimlari", ru: "Брекет-системы", en: "Braces" },
        { uz: "Elaynerlar (kapa)", ru: "Элайнеры (капы)", en: "Clear aligners" },
      ],
      rows: [
        [
          { uz: "Ko'rinishi", ru: "Заметность", en: "Visibility" },
          { uz: "Metall yoki tish rangida keramik/safir", ru: "Металлические или керамические", en: "Metal or tooth-colored ceramic" },
          { uz: "Deyarli ko'rinmas shaffof kapa", ru: "Практически незаметные прозрачные", en: "Virtually invisible clear trays" },
        ],
        [
          { uz: "Murakkab prikuslar", ru: "Сложные случаи", en: "Complex bites" },
          { uz: "Har qanday murakkab holatda juda samarali", ru: "Максимально эффективны при любых аномалиях", en: "Maximum control for complex discrepancies" },
          { uz: "Yengil va o'rta darajadagi holatlar uchun ideal", ru: "Идеальны при лёгкой и средней сложности", en: "Ideal for mild to moderate corrections" },
        ],
        [
          { uz: "Ovqatlanish va tozalash", ru: "Еда и гигиена", en: "Meals & hygiene" },
          { uz: "Qattiq ovqatdan saqlanish va maxsus cho'tka kerak", ru: "Нужна специальная щётка и аккуратность с твёрдым", en: "Special brushing & avoiding hard foods" },
          { uz: "Ovqat va tozalashda yechib qo'yiladi", ru: "Снимаются во время еды и чистки", en: "Removable for eating and brushing" },
        ],
      ],
    },
    indications: [
      { uz: "Qiyshiq yoki zich joylashgan tishlar", ru: "Скученные или неровные зубы", en: "Crowded or crooked teeth" },
      { uz: "Noto'g'ri prikus va jag' nomutanosibligi", ru: "Нарушения прикуса", en: "Overbite, underbite, or crossbite" },
      { uz: "Tishlar orasidagi bo'shliqlar (diastema)", ru: "Промежутки между зубами", en: "Gaps and spacing between teeth" },
      { uz: "Vinir yoki implantdan oldin tishlarni tayyorlash", ru: "Подготовка перед винирами или имплантацией", en: "Pre-prosthetic alignment before veneers or implants" },
    ],
    faqs: [
      {
        question: { uz: "Toshkentda breket qo'yish narxi nimaga bog'liq?", ru: "От чего зависит цена установки брекетов в Ташкенте?", en: "What determines braces cost in Tashkent?" },
        answer: {
          uz: "Narx tanlangan breket turiga (metall, keramik, o'z-o'zidan bog'lanuvchi) va prikus murakkabligiga bog'liq. Ko'rikdan so'ng aniq narx va bo'lib to'lash imkoniyati oldindan aytiladi.",
          ru: "Стоимость зависит от выбранной системы (металл, керамика, самолигирующие) и сложности прикуса. Точную сумму называем сразу после осмотра и снимков.",
          en: "Cost depends on bracket type (metal, ceramic, self-ligating) and case complexity. Full upfront estimates are given right after exam and X-rays.",
        },
      },
      {
        question: { uz: "Breket necha oy taqiladi?", ru: "Сколько месяцев носят брекеты?", en: "How many months does braces treatment take?" },
        answer: {
          uz: "Ko'pchilik holatlarda 12 oydan 18 oygacha davom etadi; yengil holatlarda 8–10 oyda yakunlanishi ham mumkin.",
          ru: "В большинстве случаев лечение занимает 12–18 месяцев; в простых ситуациях — 8–10 месяцев.",
          en: "Most treatments finish in 12 to 18 months, while milder alignments can complete in 8–10 months.",
        },
      },
      {
        question: { uz: "Katta yoshda ham breket qo'ysa bo'ladimi?", ru: "Можно ли ставить брекеты после 25–40 лет?", en: "Can adults over 25–40 get braces?" },
        answer: {
          uz: "Ha. Tish va milk to'qimalari sog'lom bo'lsa, 20, 30 va 40 yoshdan oshgan bemorlarda ham tishlar xavfsiz tekislanadi.",
          ru: "Да. При здоровых дёснах и кости зубы безопасно выравниваются в любом взрослом возрасте.",
          en: "Yes. As long as gums and supporting bone are healthy, teeth align predictably at any adult age.",
        },
      },
    ],
  },
  {
    slug: "elaynerlar",
    bookingId: "elaynerlar",
    category: "ortho",
    imageKey: "aligners",
    imageAlt: {
      uz: "Toshkentda shaffof elaynerlar (kapa) bilan tish tekislash — Dr. Abrorbek Usarov",
      ru: "Прозрачные элайнеры в Ташкенте — Dr. Abrorbek Usarov",
      en: "Clear orthodontic aligners in Tashkent — Dr. Abrorbek Usarov",
    },
    shortTitle: { uz: "Elayner", ru: "Элайнеры", en: "Aligners" },
    title: {
      uz: "Elaynerlar (shaffof kapa)",
      ru: "Элайнеры (прозрачные капы)",
      en: "Clear aligners",
    },
    shortDesc: {
      uz: "Temir sim va breketlarsiz, suhbatda deyarli ko'rinmaydigan shaffof kapalar bilan Toshkentda tishlarni qulay va estetik tekislash.",
      ru: "Комфортное выравнивание зубов без замков и дуг в Ташкенте с помощью почти невидимых съёмных прозрачных кап.",
      en: "Discreet, comfortable teeth straightening in Tashkent without metal brackets using custom transparent removable trays.",
    },
    overview: {
      uz: "Elaynerlar — breket taqishni istamaydigan bemorlar uchun zamonaviy, qulay va ko'rinmas ortodontik yechim. Har bir shaffof kapa individual raqamli model asosida tayyorlanib, tishlarni bosqichma-bosqich siljitadi. Ovqatlanish va tish yuvish paytida osongina yechib qo'yiladi, nutqqa va ish uchrashuvlariga xalaqit bermaydi.",
      ru: "Элайнеры — современное эстетичное решение для тех, кто хочет исправить зубы в Ташкенте без заметных брекетов. Серия индивидуальных кап рассчитывается по 3D-модели и плавно перемещает зубы. Их легко снимать для еды и гигиены.",
      en: "Clear aligners provide an invisible orthodontic path for Tashkent professionals and students who prefer freedom from fixed brackets. Each digitally planned tray stage moves teeth gently and removes easily for meals and hygiene.",
    },
    duration: { uz: "30–45 daq (3D reja) • 6–14 oy", ru: "30–45 мин (3D-план) • 6–14 мес", en: "30–45 min scan • 6–14 mo" },
    anesthesia: { uz: "Kerak emas, mutlaqo qulay", ru: "Не требуется, максимально комфортно", en: "Not needed, fully comfortable" },
    warrantyNote: { uz: "Oldindan 3D natija prognozi", ru: "Цифровой прогноз результата", en: "Digital outcome preview" },
    protocols: [
      {
        title: { uz: "Raqamli modellashtirish", ru: "Цифровое моделирование", en: "Digital smile planning" },
        desc: {
          uz: "Tishlar o'lchami olinadi va har bir qadamning yakuniy natijasi raqamli ko'rinishda rejalashtiriladi.",
          ru: "Снимаются точные параметры зубов и рассчитывается пошаговое перемещение до финальной улыбки.",
          en: "Accurate scans map out every stage of alignment before tray production.",
        },
      },
      {
        title: { uz: "Kapalarni bosqichma-bosqich taqish", ru: "Поэтапное ношение кап", en: "Wearing custom tray stages" },
        desc: {
          uz: "Har bir kapa belgilangan kun davomida kuniga 20–22 soat taqiladi va keyingisiga almashtiriladi.",
          ru: "Каждая капа носится 20–22 часа в сутки и сменяется следующей строго по графику врача.",
          en: "Each aligner set is worn 20–22 hours daily and swapped smoothly on schedule.",
        },
      },
      {
        title: { uz: "Nazorat va mustahkamlash", ru: "Контроль и закрепление", en: "Check-ups & retention" },
        desc: {
          uz: "Shifokor ko'riklarida siljish aniqligi tekshiriladi, yakunda esa natijani saqlovchi reteyner beriladi.",
          ru: "На контрольных визитах оценивается точность движения зубов, а в конце фиксируется результат.",
          en: "Follow-up checks track alignment accuracy, finishing with clean retention care.",
        },
      },
    ],
    comparison: {
      title: { uz: "Elayner va Breket qiyosiy jadvali", ru: "Сравнение элайнеров и брекетов", en: "Aligners vs. Braces Overview" },
      columns: [
        { uz: "Xususiyat", ru: "Параметр", en: "Feature" },
        { uz: "Elaynerlar", ru: "Элайнеры", en: "Clear Aligners" },
        { uz: "Breketlar", ru: "Брекеты", en: "Braces" },
      ],
      rows: [
        [
          { uz: "Kundalik qulaylik", ru: "Комфорт в быту", en: "Daily comfort" },
          { uz: "Silliq polimer, lab va yonoqni shilmaydi", ru: "Гладкие капы, не натирают слизистую", en: "Smooth edges, zero metal irritation" },
          { uz: "Qisqa moslashuv davri talab qiladi", ru: "Требуется адаптация первые дни", en: "Short adjustment period initially" },
        ],
        [
          { uz: "Ko'riklar chastotasi", ru: "Частота визитов", en: "Visit frequency" },
          { uz: "Har 6–8 haftada (sayohatdagilar uchun qulay)", ru: "Раз в 6–8 недель (удобно при поездках)", en: "Every 6–8 weeks (ideal for travelers)" },
          { uz: "Har 4–6 haftada", ru: "Каждые 4–6 недель", en: "Every 4–6 weeks" },
        ],
      ],
    },
    indications: [
      { uz: "Yengil va o'rta darajadagi qiyshiq tishlar", ru: "Лёгкая и средняя скученность зубов", en: "Mild to moderate crowding" },
      { uz: "Old tishlar orasidagi bo'shliqlar", ru: "Щели и диастемы", en: "Gaps between front teeth" },
      { uz: "Ko'rinmas va yechib qo'yiladigan davolash istagi", ru: "Желание лечиться незаметно и комфортно", en: "Preference for discreet, removable treatment" },
      { uz: "Breketdan keyin qayta siljigan tishlar", ru: "Рецидив после прошлых брекетов", en: "Minor orthodontic relapse" },
    ],
    faqs: [
      {
        question: { uz: "Elayner bilan nutq o'zgaradimi?", ru: "Влияют ли элайнеры на дикцию?", en: "Do aligners affect speech?" },
        answer: {
          uz: "Kapalar juda yupqa va tishga zich o'tiradi. Birinchi 1–2 kunda moslashish bo'ladi, keyin esa deyarli sezilmaydi.",
          ru: "Капы очень тонкие и плотно прилегают к зубам. Адаптация занимает 1–2 дня, после чего речь полностью естественна.",
          en: "Trays are ultra-thin and precision-fitted. Most patients adapt completely within 1–2 days.",
        },
      },
      {
        question: { uz: "Band bemorlar yoki safarga chiqadiganlar uchun elayner qulaymi?", ru: "Удобны ли элайнеры при плотном графике или частых поездках?", en: "Are aligners convenient for busy schedules or travel?" },
        answer: {
          uz: "Ha. Elaynerlarda favqulodda sim sozlashlar bo'lmaydi — bemorga bir nechta bosqich kapalarini berib yuborish va kamroq ko'rik bilan davolash mumkin.",
          ru: "Да. Элайнеры не требуют экстренной коррекции дуг — выдаётся комплект кап на несколько этапов вперёд.",
          en: "Yes. You can collect multiple stage trays and need fewer emergency adjustment visits in Tashkent.",
        },
      },
    ],
  },
  {
    slug: "vinirlar",
    bookingId: "vinirlar",
    category: "prosthetics",
    imageKey: "veneers",
    imageAlt: {
      uz: "Toshkentda estetik keramik vinirlar — Dr. Abrorbek Usarov",
      ru: "Керамические виниры в Ташкенте — Dr. Abrorbek Usarov",
      en: "Aesthetic ceramic veneers in Tashkent — Dr. Abrorbek Usarov",
    },
    shortTitle: { uz: "Vinir", ru: "Виниры", en: "Veneers" },
    title: {
      uz: "Estetik vinirlar",
      ru: "Эстетические виниры",
      en: "Aesthetic veneers",
    },
    shortDesc: {
      uz: "Old tishlar rangi va shaklini yupqa Yevropa/Yaponiya keramika vinirlari bilan tabiiy va uzoq muddatli go'zallashtirish.",
      ru: "Естественное преображение цвета и формы передних зубов ультратонкими винирами из европейской и японской керамики в Ташкенте.",
      en: "Natural, long-lasting enhancement of front tooth shade and shape in Tashkent using ultra-thin European & Japanese ceramic veneers.",
    },
    overview: {
      uz: "Vinir — tishning old yuzasiga yopishtiriladigan yupqa, mustahkam keramik plastinka. Dr. Abrorbek Usarov «Vinirlar A dan Z gacha» va preparatsiya bo'yicha maxsus tayyorgarlik asosida tish emalini maksimal asrab, lupa ostida minimal ishlov beradi. Natijada tishlar sun'iy oppoq emas, yuzingizga mos tabiiy va yorqin tabassum hosil qiladi.",
      ru: "Винир — ультратонкая прочная керамическая накладка на переднюю поверхность зуба. Опираясь на специализацию по ортопедическому препарированию и эстетике, доктор Аброрбек Усаров работает под оптикой с минимальной обработкой эмали. Улыбка выглядит естественно, гармонично и не темнеет со временем.",
      en: "Veneers are ultra-thin ceramic shells bonded to the front surface of teeth. Using magnification loupes and minimally invasive techniques, Dr. Abrorbek Usarov preserves healthy enamel while tailoring natural translucency, shape, and shade to your face.",
    },
    duration: { uz: "2–3 tashrif (7–10 kun)", ru: "2–3 визита (7–10 дней)", en: "2–3 visits (7–10 days)" },
    anesthesia: { uz: "Yengil mahalliy anesteziya", ru: "Щадящая местная анестезия", en: "Gentle local anaesthetic" },
    warrantyNote: { uz: "Emal maksimal saqlanadi", ru: "Максимальное сохранение эмали", en: "Enamel-preserving preparation" },
    protocols: [
      {
        title: { uz: "Tabassum dizayni va rang tanlash", ru: "Дизайн улыбки и подбор оттенка", en: "Smile design & shade matching" },
        desc: {
          uz: "Yuz tuzilishi va lab chizig'iga qarab shakl va tabiiy rang birga tanlanadi, vaqtinchalik namuna ko'rsatiladi.",
          ru: "Под черты лица и линию губ подбирается форма и цвет, при необходимости демонстрируется прототип улыбки.",
          en: "Shape and natural shade are customized to your facial proportions and lip line with preview mock-ups.",
        },
      },
      {
        title: { uz: "Lupa ostida minimal tayyorlash", ru: "Бережная подготовка под оптикой", en: "Micro-conservative prep" },
        desc: {
          uz: "Faqat yuza qatlamga minimal ishlov beriladi, aniq o'lcham olinadi va qulay vaqtinchalik qoplamalar qo'yiladi.",
          ru: "Проводится микрообработка в пределах эмали, снимаются точные слепки и ставятся эстетичные временные накладки.",
          en: "Only a conservative outer enamel layer is contoured under loupes while comfortable temporaries protect your smile.",
        },
      },
      {
        title: { uz: "Kofferdam ostida fiksatsiya", ru: "Фиксация с коффердамом", en: "Isolated precision bonding" },
        desc: {
          uz: "Vinirlar Yaponiya va Yevropa adgeziv tizimlari bilan mustahkam yopishtiriladi hamda prikus tekshiriladi.",
          ru: "Виниры фиксируются по протоколу с коффердамом на премиальные адгезивы, после чего проверяется прикус.",
          en: "Veneers are bonded under rubber dam isolation using Japanese & European adhesives and checked for bite comfort.",
        },
      },
    ],
    comparison: {
      title: { uz: "Keramik Vinir yoki Kompozit Restavratsiya?", ru: "Керамические виниры или композитная реставрация?", en: "Ceramic Veneers vs. Composite Restoration" },
      columns: [
        { uz: "Mezon", ru: "Параметр", en: "Criteria" },
        { uz: "Keramik Vinirlar", ru: "Керамические виниры", en: "Ceramic Veneers" },
        { uz: "Kompozit Restavratsiya", ru: "Композитная реставрация", en: "Composite Restoration" },
      ],
      rows: [
        [
          { uz: "Xizmat muddati", ru: "Срок службы", en: "Longevity" },
          { uz: "10–15+ yil, rang va jilosi o'zgarmaydi", ru: "10–15+ лет, цвет и блеск не меняются", en: "10–15+ years with permanent gloss" },
          { uz: "5–7+ yil, vaqti-vaqti bilan jilolash kerak", ru: "5–7+ лет, требуется периодическая полировка", en: "5–7+ years with periodic polishing" },
        ],
        [
          { uz: "Tashriflar soni", ru: "Количество визитов", en: "Visits needed" },
          { uz: "2–3 tashrif (laboratoriya bosqichi)", ru: "2–3 визита (с лабораторией)", en: "2–3 visits (lab crafted)" },
          { uz: "1 tashrifda darhol natija", ru: "За 1 визит сразу", en: "Single-visit immediate result" },
        ],
      ],
    },
    indications: [
      { uz: "Old tishlar rangi oqartirishga ketmaganida", ru: "Стойкое потемнение цвета передних зубов", en: "Discoloration unresponsive to whitening" },
      { uz: "Siniq, yemirilgan yoki notekis tish chetlari", ru: "Сколы, трещины или стираемость эмали", en: "Chipped, worn, or uneven front edges" },
      { uz: "Tishlar orasida ko'rinadigan bo'shliqlar", ru: "Заметные щели между зубами", en: "Visible spacing between front teeth" },
      { uz: "Estetik va tabiiy tabassum yaratish", ru: "Желание получить гармоничную улыбку", en: "Desire for a natural, balanced smile" },
    ],
    faqs: [
      {
        question: { uz: "Vinir qo'yganda tishlar ko'p charxlanadimi?", ru: "Сильно ли обтачиваются зубы под виниры?", en: "Are teeth heavily shaved for veneers?" },
        answer: {
          uz: "Yo'q. Lupa nazorati ostida faqat 0.3–0.5 mm atrofida yuza emalga ishlov beriladi — tish tirik va sog'lom qoladi.",
          ru: "Нет. Работа под бинокулярами позволяет ограничиться минимальной обработкой в пределах эмали, сохраняя зуб живым.",
          en: "No. Working under magnifying loupes allows ultra-thin preparation strictly within enamel, keeping teeth vital.",
        },
      },
      {
        question: { uz: "Vinirlar rangi vaqt o'tib sarg'ayadimi?", ru: "Меняют ли виниры цвет от кофе и чая?", en: "Do ceramic veneers stain over time?" },
        answer: {
          uz: "Keramik vinirlar g'ovak emas — qahva, choy va ovqat rangini shimib olmaydi va yillar davomida dastlabki jilosini saqlaydi.",
          ru: "Керамика не впитывает пигменты кофе, чая и пищи, сохраняя первоначальный цвет и блеск долгие годы.",
          en: "High-grade dental ceramics are non-porous, resisting coffee or tea stains and keeping their luster for years.",
        },
      },
    ],
  },
  {
    slug: "metalkeramika-sirkon",
    bookingId: "metalkeramika-sirkon",
    category: "prosthetics",
    imageKey: "crowns",
    imageAlt: {
      uz: "Toshkentda sirkon va metallokeramika tojlar — Dr. Abrorbek Usarov",
      ru: "Циркониевые и металлокерамические коронки в Ташкенте — Dr. Abrorbek Usarov",
      en: "Zirconia and metal-ceramic dental crowns in Tashkent — Dr. Abrorbek Usarov",
    },
    shortTitle: { uz: "Sirkon va Metallokeramika", ru: "Цирконий и металлокерамика", en: "Zirconia & Crowns" },
    title: {
      uz: "Metallokeramika va sirkon tojlar",
      ru: "Металлокерамика и циркониевые коронки",
      en: "Metal-ceramic & zirconia crowns",
    },
    shortDesc: {
      uz: "Yemirilgan yoki yo'q tishlarni funksional va estetik tiklash: milkka zich o'tiradigan, qulay chaynash beruvchi sirkon va metallokeramika tojlar.",
      ru: "Функциональное и эстетичное восстановление разрушенных зубов в Ташкенте коронками из циркония и металлокерамики с точным прилеганием.",
      en: "Functional and aesthetic restoration of damaged or missing teeth in Tashkent with precision-fitted zirconia and metal-ceramic crowns.",
    },
    overview: {
      uz: "Ko'p yemirilgan yoki kanali davolangan tishlarni sinishdan himoya qilish, shuningdek yo'qolgan tish o'rnini to'ldirish uchun ortopedik toj va ko'priklar qo'yiladi. Dr. Abrorbek Usarov tishni minimal charxlab, pog'onali (ustup) texnika va lupa nazorati bilan tayyorlaydi — shunda toj milkka zich o'tiradi, milk qoraymaydi va yallig'lanmaydi.",
      ru: "При сильном разрушении зуба или после лечения каналов коронка защищает зуб от раскола и восстанавливает полноценное жевание. Доктор Аброрбек Усаров готовит зубы с минимальной обточкой и чётким уступом под бинокулярами — коронка идеально прилегает к десне без тёмной каймы и воспаления.",
      en: "When a tooth is heavily fractured or root-canal treated, a custom crown prevents breakage and restores chewing comfort. Dr. Abrorbek Usarov prepares teeth conservatively with magnifying loupes so the crown margin meets the gum seamlessly without dark lines.",
    },
    duration: { uz: "2–3 tashrif (vaqtinchalik toj bilan)", ru: "2–3 визита (с временной коронкой)", en: "2–3 visits (with temporary crown)" },
    anesthesia: { uz: "Mahalliy anesteziya", ru: "Местная анестезия", en: "Local anaesthetic" },
    warrantyNote: { uz: "Milksiz va zich yopishish", ru: "Плотное прилегание к десне", en: "Precision gingival margin fit" },
    protocols: [
      {
        title: { uz: "Asosni baholash va mustahkamlash", ru: "Оценка и укрепление основы", en: "Foundation & core assessment" },
        desc: {
          uz: "Rentgen orqali ildiz holati tekshiriladi; kerak bo'lsa tish ichi mustahkamlanib, aniq shakl tayyorlanadi.",
          ru: "По снимку проверяется состояние корней, при необходимости восстанавливается культя для надёжной опоры.",
          en: "Roots are evaluated via X-ray and rebuilt cleanly where needed so the crown rests on a solid base.",
        },
      },
      {
        title: { uz: "Lupa ostida tayyorlash va vaqtinchalik toj", ru: "Препарирование и временная коронка", en: "Loupe-guided prep & temporaries" },
        desc: {
          uz: "Tish ortiqcha charxlanmaydi. Doimiy toj tayyor bo'lguncha qulay vaqtinchalik toj bilan yurasiz.",
          ru: "Зуб обрабатывается бережно. На время работы лаборатории вы сразу получаете удобную временную коронку.",
          en: "Minimal tooth structure is reduced, and you wear a comfortable temporary crown until the final ceramic arrives.",
        },
      },
      {
        title: { uz: "Sinov va doimiy fiksatsiya", ru: "Примерка и постоянная фиксация", en: "Try-in & final cementation" },
        desc: {
          uz: "Tojning rangi, qo'shni tishlar bilan tegishi va prikus qulayligi birga tekshirilib, doimiy sementlanadi.",
          ru: "Проверяются цвет, контактные пункты и комфорт при смыкании, после чего коронка надёжно фиксируется.",
          en: "Shade, contacts, and bite harmony are verified with you before final cementation.",
        },
      },
    ],
    comparison: {
      title: { uz: "Sirkon toj yoki Metallokeramika — farqi nimada?", ru: "Цирконий или металлокерамика — в чём разница?", en: "Zirconia vs. Metal-Ceramic Crowns" },
      columns: [
        { uz: "Mezon", ru: "Критерий", en: "Criteria" },
        { uz: "Dioksid Sirkon toj", ru: "Диоксид циркония", en: "Zirconia Crown" },
        { uz: "Metallokeramika", ru: "Металлокерамика", en: "Metal-Ceramic" },
      ],
      rows: [
        [
          { uz: "Estetika va milk", ru: "Эстетика и десна", en: "Aesthetics & gums" },
          { uz: "Metallsiz, tabiiy nur o'tkazadi, milk qoraymaydi", ru: "Без металла, пропускает свет, десна не темнеет", en: "Metal-free translucency, zero dark gum line" },
          { uz: "Metall karkasli, chaynash sohasi uchun mos", ru: "Металлический каркас, подходит для жевательных зубов", en: "Metal base, durable for posterior molars" },
        ],
        [
          { uz: "Tishni charxlash", ru: "Обточка зуба", en: "Tooth reduction" },
          { uz: "Minimal va yengilroq konstruksiya", ru: "Минимальная и более тонкая стенка", en: "Minimal conservative prep" },
          { uz: "Karkas va keramika uchun biroz ko'proq joy kerak", ru: "Требует чуть больше места под каркас", en: "Slightly thicker preparation needed" },
        ],
      ],
    },
    indications: [
      { uz: "Yarimdan ko'pi yemirilgan yoki plombasi katta tishlar", ru: "Зубы с большими пломбами или разрушением >50%", en: "Teeth with large fillings or >50% loss" },
      { uz: "Kanali davolangan mo'rt tishlarni himoyalash", ru: "Защита депульпированных зубов от скола", en: "Protecting root-canal-treated teeth" },
      { uz: "Eski metallokeramika milk chetini qoraytirgan bo'lsa", ru: "Потемнение десны у старых коронок", en: "Dark gum lines from aging crowns" },
      { uz: "Chaynash qulayligi va tish shaklini tiklash", ru: "Восстановление жевания и анатомии", en: "Restoring bite comfort and tooth anatomy" },
    ],
    faqs: [
      {
        question: { uz: "Sirkon yaxshimi yoki metallokeramika?", ru: "Что выбрать: цирконий или металлокерамику?", en: "Zirconia vs. metal-ceramic — which should I choose?" },
        answer: {
          uz: "Sirkon metallsiz, yengil, biologik mos va tabiiy tishdek shaffof bo'lib milkda kulrang iz qoldirmaydi. Metallokeramika esa budjetga qulay va mustahkam muqobil variantdir.",
          ru: "Диоксид циркония не содержит металла, пропускает свет как свой зуб и бережён к десне. Металлокерамика — надёжное и более доступное решение.",
          en: "Zirconia is metal-free, biocompatible, and translucent like natural enamel without dark gum margins. Metal-ceramic offers a proven, budget-friendly option.",
        },
      },
      {
        question: { uz: "Toj tayyor bo'lguncha tishsiz yuramanmi?", ru: "Придётся ли ходить с обточенным зубом без коронки?", en: "Will I walk around without a crown while waiting?" },
        answer: {
          uz: "Yo'q. O'lcham olingan kuniyoq chiroyli va qulay vaqtinchalik toj o'rnatib beriladi.",
          ru: "Нет. В тот же визит устанавливается эстетичная и удобная временная коронка.",
          en: "Never. A protective, aesthetic temporary crown is placed in the same visit.",
        },
      },
    ],
  },
  {
    slug: "implantatsiya",
    bookingId: "implantatsiya",
    category: "prosthetics",
    imageKey: "implant",
    imageAlt: {
      uz: "Toshkentda tish implanti va sirkon toj — Dr. Abrorbek Usarov",
      ru: "Имплантация зубов и коронка на имплант в Ташкенте — Dr. Abrorbek Usarov",
      en: "Dental implant and zirconia crown in Tashkent — Dr. Abrorbek Usarov",
    },
    shortTitle: { uz: "Implant", ru: "Импланты", en: "Implants" },
    title: {
      uz: "Implant va implant ustiga protezlash",
      ru: "Имплантация и протезирование на имплантах",
      en: "Dental implants & implant prosthetics",
    },
    shortDesc: {
      uz: "Yo'qolgan tish o'rniga zamonaviy implant hamda ustiga tabiiy ko'rinishli sirkon/keramik toj qo'yish — qo'shni tishlarni charxlamasdan.",
      ru: "Восстановление утраченных зубов в Ташкенте с помощью имплантов и эстетичных коронок без обточки соседних здоровых зубов.",
      en: "Replacing missing teeth in Tashkent with implants and natural ceramic crowns without touching adjacent healthy teeth.",
    },
    overview: {
      uz: "Tish implantatsiyasi — yo'qolgan tish ildizini va toj qismini to'liq, o'z tishingizdek funksional tarzda tiklash usuli. Muhim bosqichlardan biri — implant ustiga ortopedik tojning aniq, chaynash kuchiga mos va milkka qulay qilib o'rnatilishidir. Toshkentdagi qabullarimizda jarrohlik va ortopedik rejalashtirish birgalikda olib boriladi.",
      ru: "Имплантация восстанавливает утраченный зуб целиком — от корня до коронки, возвращая естественное жевание без обточки соседних зубов. Ключевую роль играет точное ортопедическое планирование, чтобы коронка на импланте гармонично вписывалась в прикус и служила десятилетиями.",
      en: "Dental implants restore both root and crown function so you chew naturally without altering healthy adjacent teeth. Dr. Abrorbek Usarov coordinates surgical positioning with precision prosthodontics so your implant crown blends seamlessly.",
    },
    duration: { uz: "45–90 daq (bosqichli)", ru: "45–90 мин (поэтапно)", en: "45–90 min (staged)" },
    anesthesia: { uz: "Og'riqsiz mahalliy anesteziya", ru: "Комфортная местная анестезия", en: "Comfortable local anaesthetic" },
    warrantyNote: { uz: "Qo'shni tishlar charxlanmaydi", ru: "Соседние зубы не обтачиваются", en: "Adjacent teeth untouched" },
    protocols: [
      {
        title: { uz: "Diagnostika va ortopedik reja", ru: "Диагностика и ортопедический план", en: "Diagnostics & prosthetic plan" },
        desc: {
          uz: "Suyak hajmi va bo'lajak tojning prikusdagi joylashuvi birga hisoblanib, optimal implant tizimi tanlanadi.",
          ru: "Оценивается объём кости и точная позиция будущей коронки в прикусе до начала этапа.",
          en: "Bone volume and final crown positioning are planned upfront before implant selection.",
        },
      },
      {
        title: { uz: "Implant o'rnatish", ru: "Установка импланта", en: "Implant placement" },
        desc: {
          uz: "Steril sharoitda, og'riqsizlantirish ostida amalga oshiriladi; kerak bo'lsa old sohada vaqtinchalik yechim qilinadi.",
          ru: "Проводится в стерильных условиях под анестезией; в зоне улыбки при необходимости ставится временный зуб.",
          en: "Performed gently under sterile conditions and local anesthesia, with temporary aesthetics where needed.",
        },
      },
      {
        title: { uz: "Sirkon toj va chaynash nazorati", ru: "Установка коронки и проверка прикуса", en: "Final crown & bite balance" },
        desc: {
          uz: "Implant suyak bilan birikib bitgach, individual abutment va tabiiy rangdagi sirkon toj mustahkam o'rnatiladi.",
          ru: "После приживления снимаются точные слепки и фиксируется индивидуальная эстетичная коронка на имплант.",
          en: "After integration, custom impressions are taken and a natural zirconia crown is fitted for balanced chewing.",
        },
      },
    ],
    comparison: {
      title: { uz: "Implant yoki Tish ko'prigi — qaysi biri afzal?", ru: "Имплант или мостовидный протез?", en: "Dental Implant vs. Tooth Bridge" },
      columns: [
        { uz: "Mezon", ru: "Параметр", en: "Criteria" },
        { uz: "Implant + Sirkon toj", ru: "Имплант + Цирконий", en: "Implant + Zirconia" },
        { uz: "Tish ko'prigi (Most)", ru: "Мостовидный протез", en: "Ceramic Bridge" },
      ],
      rows: [
        [
          { uz: "Qo'shni tishlar", ru: "Соседние зубы", en: "Adjacent teeth" },
          { uz: "Mutlaqo charxlanmaydi va saqlanadi", ru: "Не обтачиваются, остаются здоровыми", en: "Completely untouched & preserved" },
          { uz: "Tayanch sifatida qo'shni 2 tish charxlanadi", ru: "Опорные соседние зубы обрабатываются", en: "Adjacent teeth shaped as supports" },
        ],
        [
          { uz: "Suyakni saqlash", ru: "Сохранение кости", en: "Bone preservation" },
          { uz: "Chaynash yukini berib, suyak erishini to'xtatadi", ru: "Предотвращает убыль костной ткани", en: "Preserves jawbone volume" },
          { uz: "Bo'sh joy ostidagi suyak vaqt o'tib kamayadi", ru: "Под промежутком кость постепенно убывает", en: "Bone under span slowly resorbs" },
        ],
      ],
    },
    indications: [
      { uz: "Bitta yoki bir nechta yo'qolgan tish", ru: "Отсутствие одного или нескольких зубов", en: "One or multiple missing teeth" },
      { uz: "Qo'shni sog'lom tishlarni charxlamaslik istagi", ru: "Нежелание обтачивать здоровые соседние зубы", en: "Desire to protect neighboring teeth" },
      { uz: "Olinadigan protezlardan qulaylikka o'tish", ru: "Замена неудобного съёмного протеза", en: "Replacing loose removable dentures" },
      { uz: "Tishlar siljishi va prikus buzilishining oldini olish", ru: "Профилактика смещения соседних зубов", en: "Preventing shifting of adjacent teeth" },
    ],
    faqs: [
      {
        question: { uz: "Implant qo'yish jarayoni og'riqlimi?", ru: "Больно ли устанавливать имплант?", en: "Is implant placement painful?" },
        answer: {
          uz: "Yo'q. Zamonaviy mahalliy og'riqsizlantirish bilan bemor faqat yengil teginishni sezadi, tiklanish esa ko'pchilikda tish oldirishdan ham yengil kechadi.",
          ru: "Нет. С современной анестезией пациент чувствует лишь лёгкое прикосновение, а заживление обычно легче, чем после удаления зуба.",
          en: "No. Modern local anesthesia keeps the procedure painless, and recovery is typically smoother than an extraction.",
        },
      },
      {
        question: { uz: "Implant ustiga qanday toj qo'yiladi?", ru: "Какую коронку ставят на имплант?", en: "What crown material goes on an implant?" },
        answer: {
          uz: "Odatda mustahkamlik va eng yuqori estetika uchun dioksid sirkon toj tavsiya etiladi.",
          ru: "Чаще всего мы рекомендуем коронку из диоксида циркония за её прочность, биосовместимость и естественный цвет.",
          en: "We typically recommend zirconia crowns for their superior strength, gum biocompatibility, and natural aesthetics.",
        },
      },
    ],
  },
  {
    slug: "restavratsiya",
    bookingId: "restavratsiya",
    category: "prosthetics",
    imageKey: "restoration",
    imageAlt: {
      uz: "Toshkentda tishlarni Yaponiya va Yevropa kompozitlari bilan restavratsiya qilish — Dr. Abrorbek Usarov",
      ru: "Художественная реставрация зубов в Ташкенте — Dr. Abrorbek Usarov",
      en: "Aesthetic composite tooth restoration in Tashkent — Dr. Abrorbek Usarov",
    },
    shortTitle: { uz: "Restavratsiya", ru: "Реставрация", en: "Restoration" },
    title: {
      uz: "Tish restavratsiyasi",
      ru: "Реставрация зубов",
      en: "Aesthetic tooth restoration",
    },
    shortDesc: {
      uz: "Siniq, kariesli yoki shaklini yo'qotgan tishlarni Yevropa va Yaponiya kompozitlari bilan tabiiy anatomik shaklida tiklash.",
      ru: "Восстановление сколотых и поражённых кариесом зубов японскими и европейскими материалами в Ташкенте с сохранением природной анатомии.",
      en: "Rebuilding chipped or decayed teeth layer by layer in Tashkent with European and Japanese composites to restore natural anatomy.",
    },
    overview: {
      uz: "Zamonaviy restavratsiya shunchaki teshikni yopish emas — bu tishning tabiiy do'mboqchalarini, yorug'lik o'tkazuvchanligini va qo'shni tish bilan zich aloqasini qayta tiklash san'atidir. Dr. Abrorbek Usarov har bir restavratsiyani kofferdam (rezina to'siq) va lupa yordamida, Yaponiya hamda Yevropa kompozit materiallari bilan bajaradi.",
      ru: "Современная реставрация — это не просто плоская пломба, а точное воссоздание бугорков зуба, прозрачности эмали и плотного контакта с соседним зубом. Доктор Аброрбек Усаров работает с коффердамом и оптикой, используя премиальные японские и европейские композиты.",
      en: "Modern composite restoration goes far beyond a flat filling — it recreates natural cusps, enamel translucency, and tight interdental contacts so food never traps. Every restoration is performed under rubber dam isolation and magnifying loupes using European and Japanese materials.",
    },
    duration: { uz: "50–75 daq (1 tashrif)", ru: "50–75 мин (1 визит)", en: "50–75 min (1 visit)" },
    anesthesia: { uz: "Og'riqsiz mahalliy anesteziya", ru: "Безболезненная анестезия", en: "Painless local anaesthetic" },
    warrantyNote: { uz: "Kofferdam & Lupa nazorati", ru: "Коффердам и оптика", en: "Rubber dam & loupes" },
    protocols: [
      {
        title: { uz: "Tozalash va kofferdam izolyatsiyasi", ru: "Удаление кариеса и коффердам", en: "Cleaning & dry isolation" },
        desc: {
          uz: "Zararlangan to'qima karies-indikator va lupa orqali to'liq tozalanadi, tish so'lakdan rezina to'siq bilan ajratiladi.",
          ru: "Поражённые ткани бережно удаляются под контролем кариес-маркера, зуб изолируется коффердамом.",
          en: "Decay is removed cleanly with caries-indicator dye under loupes while a rubber dam keeps the tooth dry.",
        },
      },
      {
        title: { uz: "Qavatma-qavat anatomik tiklash", ru: "Послойное воссоздание анатомии", en: "Layered anatomical sculpting" },
        desc: {
          uz: "Yaponiya va Yevropa kompozitlari bilan tishning tabiiy shakli, rangi va chaynash relyefi qavatma-qavat quriladi.",
          ru: "При помощи японских и европейских композитов послойно восстанавливаются естественный цвет, блеск и рельеф зуба.",
          en: "Using Japanese and European composites, shade, translucency, and natural occlusal anatomy are sculpted layer by layer.",
        },
      },
      {
        title: { uz: "Prikus tekshiruvi va jilolash", ru: "Выверка прикуса и полировка", en: "Bite adjustment & mirror polish" },
        desc: {
          uz: "Chaynashda ortiqcha bosim yo'qligi tekshiriladi va sirt oyna kabi silliqlanadi — tish plomba qilinganidek bilinmaydi.",
          ru: "Проверяется лёгкость смыкания, поверхность полируется до блеска эмали — реставрация незаметна.",
          en: "Bite contact is carefully balanced and polished to an enamel-like luster so the repair blends seamlessly.",
        },
      },
    ],
    indications: [
      { uz: "Old yoki chaynash tishi sinib ketganida", ru: "Сколы передних или жевательных зубов", en: "Chipped front or back teeth" },
      { uz: "Karies yoki eski rangi o'zgargan plombalar", ru: "Кариес или потемневшие старые пломбы", en: "Cavities or stained old fillings" },
      { uz: "Tishlar orasiga ovqat tiqilaverishi", ru: "Застревание пищи между зубами", en: "Food trapping between teeth" },
      { uz: "Tish shaklini bir tashrifda yaxshilash", ru: "Коррекция формы зуба за 1 визит", en: "Single-visit aesthetic shaping" },
    ],
    faqs: [
      {
        question: { uz: "Restavratsiya nega oddiy plombadan farq qiladi?", ru: "Чем реставрация отличается от обычной пломбы?", en: "How is restoration different from a basic filling?" },
        answer: {
          uz: "Oddiy plomba faqat bo'shliqni to'ldiradi va ko'pincha tekis qoladi. Restavratsiyada tishning tabiiy shakli, rangi, silliqligi va qo'shni tish bilan zich tegishi tiklanadi.",
          ru: "Обычная пломба лишь закрывает полость. Реставрация восстанавливает природную анатомию, прозрачность эмали и правильный контактный пункт.",
          en: "Basic fillings simply plug a cavity. Restoration recreates natural anatomy, natural shade layers, and tight contacts to protect gums and bite.",
        },
      },
    ],
  },
  {
    slug: "osstem-3d-rentgen",
    bookingId: "osstem-3d-rentgen",
    category: "diagnostics",
    featuredGroup: "tech",
    imageKey: "cbct",
    imageAlt: {
      uz: "Toshkentda OSSTEM 3D CBCT kompyuter tomografiyasi, panoramik OPG va TRG rentgen apparati — Dr. Abrorbek Usarov",
      ru: "3D-томограф OSSTEM (КТ, ОПТГ, ТРГ) в Ташкенте — Dr. Abrorbek Usarov",
      en: "OSSTEM 3D CBCT, panoramic OPG, and cephalometric imaging scanner in Tashkent",
    },
    shortTitle: { uz: "OSSTEM 3D Rentgen", ru: "3D-рентген OSSTEM", en: "OSSTEM 3D X-Ray" },
    title: {
      uz: "OSSTEM 3D Rentgen (KT, OPG, TRG)",
      ru: "OSSTEM 3D-рентген (КТ, ОПТГ, ТРГ)",
      en: "OSSTEM 3D CBCT & TRG Diagnostics",
    },
    shortDesc: {
      uz: "Past dozali 3-in-1 raqamli diagnostika: 10 soniyada 3D kompyuter tomografiyasi (50–80 mkm), panoramik OPG va breketlar uchun TRG tasvir.",
      ru: "Цифровая диагностика 3-в-1 со сниженной нагрузкой: 3D КТ за 10 секунд (50–80 мкм), ОПТГ и ортодонтический снимок ТРГ в Ташкенте.",
      en: "Low-dose 3-in-1 imaging (~10s scan, 50–80 µm resolution) in Tashkent: 3D CBCT, panoramic OPG, and cephalometric TRG for braces & implants.",
    },
    overview: {
      uz: "Aniq davolash rejasi to'g'ri tashxisdan boshlanadi. Klinikamizdagi zamonaviy Janubiy Koreya OSSTEM 3-in-1 apparati bir qurilmada uchta asosiy tekshiruvni bajaradi: 3D kompyuter tomografiyasi (CBCT), panoramik OPG va ortodontik telerentgenogramma (TRG). Taxminan 10 soniyalik skanerlash va 50–80 mikrometr aniqlikdagi 3D model implant qo'yishda nerv kanali hamda suyak qalinligini millimetrigacha ko'rish, breket va elaynerlarda esa jag' nisbatini aniq hisoblash imkonini beradi. Metal Artifact Reduction (MAR) algoritmi eski metall toj va plombalar atrofidagi shu'lalarni tozalaydi, past dozali protokol esa bemor xavfsizligini ta'minlaydi.",
      ru: "Точное лечение начинается с достоверной диагностики. Система OSSTEM 3-в-1 объединяет 3D компьютерную томографию (CBCT), панорамный снимок (ОПТГ) и боковую телерентгенограмму (ТРГ) для ортодонта. Быстрое сканирование (~10 секунд) с разрешением 50–80 мкм и сниженной дозой облучения позволяет точно оценить толщину кости и расположение нервов перед имплантацией, рассчитать углы прикуса перед брекетами и обнаружить скрытые очаги под старыми коронками без бликов (благодаря MAR).",
      en: "Accurate treatment begins with clear diagnostics. The OSSTEM 3-in-1 digital imaging unit performs low-dose 3D Cone Beam CT (CBCT), 2D panoramic OPG, and lateral cephalometric scans (TRG) in roughly 10 seconds at 50–80 µm resolution. Metal Artifact Reduction (MAR) clears scattering around existing crowns and fillings, letting Dr. Abrorbek map nerve canals and bone volume before implants and measure jaw angles before braces or aligners.",
    },
    duration: { uz: "10 soniya skan • 10–15 daq tahlil", ru: "10 сек скан • 10–15 мин разбор", en: "10s scan • 10–15 min review" },
    anesthesia: { uz: "To'liq noinvaziv va og'riqsiz", ru: "Бесконтактно и без боли", en: "Non-invasive & painless" },
    warrantyNote: { uz: "Past doza • MAR texnologiyasi", ru: "Низкая доза • Фильтр MAR", en: "Low-dose protocol • MAR" },
    protocols: [
      {
        title: { uz: "Qulay joylashish va tezkor skan", ru: "Точная укладка и скан за ~10 сек", en: "Guided positioning & 10s scan" },
        desc: {
          uz: "Bemor ochiq apparatda qulay joylashtiriladi. Atigi ~10 soniya ichida harakat xatosiz aniq 3D KT, OPG yoki TRG tasvir olinadi.",
          ru: "Открытая конструкция без замкнутого пространства. Сканирование занимает около 10 секунд, исключая смазывание кадра.",
          en: "Open standing or seated positioning takes only ~10 seconds per scan, minimizing motion blur and anxiety.",
        },
      },
      {
        title: { uz: "MAR va 50–80 mkm 3D tahlil", ru: "3D-анализ (50–80 мкм) с фильтром MAR", en: "50–80 µm 3D review with MAR" },
        desc: {
          uz: "Eski metall tojlar va plombalarning shu'lasi yumshatilib, ildiz kanallari, kistalar, gaymor bo'shlig'i va jag' bo'g'imi tiniq tekshiriladi.",
          ru: "Алгоритм MAR убирает артефакты от металла — врач чётко видит каналы корней, кисты, гайморовы пазухи и сустав челюсти.",
          en: "MAR clears metal scattering so root canals, hidden inflammation, sinus boundaries, and jawbone thickness are evaluated clearly.",
        },
      },
      {
        title: { uz: "Bemor bilan birgalikda rejani ko'rish", ru: "Совместный разбор 3D-снимка", en: "Shared visual treatment plan" },
        desc: {
          uz: "Ekran orqali tish va suyagingiz holati sizga tushunarli tilda ko'rsatiladi va davolash bosqichlari kelishiladi.",
          ru: "На экране врач наглядно показывает состояние корней и кости и вместе с вами утверждает понятный план лечения.",
          en: "You view your 3D scan on screen alongside clear explanations so every treatment step is transparent before you decide.",
        },
      },
    ],
    comparison: {
      title: { uz: "Qaysi rentgen tekshiruvi qachon kerak?", ru: "Какой снимок выбрать: прицельный, ОПТГ или 3D КТ?", en: "Dental X-ray types compared" },
      columns: [
        { uz: "Tekshiruv turi", ru: "Тип снимка", en: "Imaging type" },
        { uz: "Nimani ko'rsatadi", ru: "Что показывает", en: "What it reveals" },
        { uz: "Qachon tavsiya etiladi", ru: "Когда необходим", en: "Best used for" },
      ],
      rows: [
        [
          { uz: "2D Panoramik (OPG)", ru: "ОПТГ (панорама)", en: "2D Panoramic (OPG)" },
          { uz: "Barcha tishlar va jag'larning umumiy tekis tasviri", ru: "Общая плоская картина всех зубов и зачатков", en: "Flat overview of all teeth & jawbones" },
          { uz: "Birlamchi ko'rik, aql tishlari va umumiy holatni baholash", ru: "Первичный осмотр и оценка общих изменений", en: "Initial screening & wisdom tooth review" },
        ],
        [
          { uz: "TRG (Sefalometriya)", ru: "ТРГ (телерентгенограмма)", en: "Cephalometric (TRG)" },
          { uz: "Jag'larning profil burchagi va tish o'qlari nisbati", ru: "Профиль челюстей, углы наклона зубов и прикус", en: "Side-profile skeletal & tooth angles" },
          { uz: "Breket va elayner o'rnatishdan oldin aniq ortodontik hisob", ru: "Обязательный расчёт перед брекетами и элайнерами", en: "Mandatory orthodontic calculation pre-braces" },
        ],
        [
          { uz: "OSSTEM 3D KT (CBCT)", ru: "3D-томография OSSTEM (КЛКТ)", en: "OSSTEM 3D CBCT" },
          { uz: "Suyak kengligi, nerv kanali va ildizlar 3 o'lchamda", ru: "Объёмная модель кости, каналов и нервов в 3D", en: "True 3D depth of bone, canals & nerve paths" },
          { uz: "Implantatsiya, murakkab kanal davolash va eski toj tahlili", ru: "Имплантация, сложные каналы, кисты и протезирование", en: "Implant planning, hidden fractures & crowns" },
        ],
      ],
    },
    indications: [
      { uz: "Breket va elayner o'rnatishdan oldin aniq ortodontik tahlil (TRG + OPG)", ru: "Расчёт прикуса (ТРГ и ОПТГ) перед установкой брекетов или элайнеров", en: "Pre-orthodontic TRG & OPG analysis before braces or aligners" },
      { uz: "Tish implanti oldidan suyak hajmi va nerv masofasini o'lchash", ru: "3D-замеры кости и расстояния до нерва перед имплантацией", en: "Bone volume and nerve mapping prior to dental implants" },
      { uz: "Eski tojlar va plombalar ostida yashirin yallig'lanishni aniqlash", ru: "Поиск скрытого воспаления или кист под старыми пломбами и коронками", en: "Detecting hidden inflammation under aging crowns or fillings" },
      { uz: "Aql tishlari joylashuvi va chaynash bo'g'imi (VMNS) diagnostikasi", ru: "Оценка положения зубов мудрости и сустава челюсти", en: "Impacted wisdom teeth and jaw joint assessment" },
    ],
    faqs: [
      {
        question: { uz: "OSSTEM 3D KT rentgen nurlanishi sog'liqqa xavflimi?", ru: "Опасна ли доза облучения при 3D КТ на аппарате OSSTEM?", en: "Is OSSTEM 3D CBCT radiation safe?" },
        answer: {
          uz: "Zamonaviy OSSTEM 3D tomografi past dozali rejimda atigi ~10 soniya ishlaydi — uning nurlanishi oddiy tibbiy KT ga qaraganda bir necha barobar kam bo'lib, diagnostika uchun xavfsiz darajada.",
          ru: "Цифровой томограф OSSTEM работает в низкодозовом режиме всего около 10 секунд — лучевая нагрузка в разы ниже медицинской КТ и безопасна для плановой диагностики.",
          en: "Digital OSSTEM CBCT uses an optimized low-dose ~10-second scan — far lower exposure than medical CT scans and safe for routine dental planning.",
        },
      },
      {
        question: { uz: "Breket qo'yishdan oldin TRG va OPG nega kerak?", ru: "Зачем перед брекетами нужны и ОПТГ, и ТРГ?", en: "Why do I need OPG and TRG before braces or aligners?" },
        answer: {
          uz: "OPG tish ildizlari va aql tishlari holatini, TRG esa yuqori va pastki jag'lar burchagi hamda yuz profili nisbatini ko'rsatadi — busiz tishlarni xavfsiz harakatlantirish rejasi aniq bo'lmaydi.",
          ru: "ОПТГ показывает здоровье корней и зубов мудрости, а боковая ТРГ позволяет ортодонту математически точно рассчитать углы наклона зубов и движение челюстей.",
          en: "OPG verifies root health and wisdom teeth while lateral TRG lets your orthodontist calculate jaw proportions and safe tooth-movement angles.",
        },
      },
      {
        question: { uz: "3D rentgen natijasi necha daqiqada tayyor bo'ladi?", ru: "Как быстро выдаются результаты 3D-снимка?", en: "How quickly are 3D scan results ready?" },
        answer: {
          uz: "Tasvir olingandan so'ng 2–3 daqiqa ichida shifokor kompyuterida 3D formatda ochiladi va siz bilan birgalikda tahlil qilinadi.",
          ru: "Снимок появляется в программе сразу через 2–3 минуты — доктор тут же проводит разбор и объясняет дальнейшие шаги.",
          en: "Reconstructions load in 2–3 minutes so Dr. Abrorbek can review your 3D imaging with you immediately during the same visit.",
        },
      },
    ],
  },
  {
    slug: "zoom-4-oqartirish",
    bookingId: "zoom-4-oqartirish",
    category: "whitening",
    featuredGroup: "tech",
    imageKey: "whitening",
    imageAlt: {
      uz: "Toshkentda Zoom 4 sovuq LED chiroq bilan tishlarni xavfsiz oqartirish — Dr. Abrorbek Usarov",
      ru: "Безопасное LED-отбеливание зубов Zoom 4 в Ташкенте — Dr. Abrorbek Usarov",
      en: "Safe Zoom 4 cold-LED teeth whitening unit in Tashkent",
    },
    shortTitle: { uz: "Zoom 4 Oqartirish", ru: "Отбеливание Zoom 4", en: "Zoom 4 Whitening" },
    title: {
      uz: "Zoom 4 tish oqartirish",
      ru: "Отбеливание зубов Zoom 4",
      en: "Zoom 4 LED Teeth Whitening",
    },
    shortDesc: {
      uz: "Sovuq LED yorug'lik va ACP himoya geli bilan emalga zarar bermasdan 1 tashrifda (45–60 daq) tishlarni 4–8 tongacha tabiiy oqartirish.",
      ru: "Бережное осветление эмали на 4–8 тонов за 1 визит (45–60 мин) холодным LED-светом Zoom 4 с защитным минеральным гелем ACP в Ташкенте.",
      en: "Brighten natural enamel 4–8 shades in a single 45–60 min Tashkent visit using cold 400–505 nm LED light and soothing ACP remineralizing gel.",
    },
    overview: {
      uz: "Zoom 4 — zamonaviy klinik tish oqartirish tizimi bo'lib, eski issiq lampalardan farqli ravishda sovuq ko'k LED yorug'lik (400–505 nm) bilan ishlaydi. Shu bois tish nervi (pulpa) qizib ketmaydi va sezuvchanlik xavfi minimal bo'ladi. Muolajadan oldin milklar maxsus yorug'likda qotuvchi himoya to'sig'i (LiquiDam) bilan to'liq berkitiladi, oqartirish yakunida esa tishlar yuzasiga ACP (amorf kalsiy fosfat) geli surtilib emal minerallari va silliqligi tiklanadi. Qahva, choy, tamaki va vaqt o'tishi bilan to'plangan pigmentlar bir tashrifda 4–8 tongacha tabiiy ravishda ochartiriladi.",
      ru: "Zoom 4 — современная система профессионального отбеливания с холодным LED-светом (400–505 нм). В отличие от старых тепловых ламп, она не перегревает пульпу зуба и позволяет гибко регулировать мощность. Перед сеансом дёсны надёжно изолируются жидким коффердамом, а после осветления на 4–8 тонов зубы покрываются гелем с аморфным фосфатом кальция (ACP) для реминерализации эмали и снижения чувствительности.",
      en: "Zoom 4 delivers predictable in-office tooth brightening using cold 400–505 nm LED light rather than high-heat lamps, avoiding pulp overheating and minimizing post-visit zings. Gums are completely shielded with a liquid barrier before light-activated gel gently breaks down coffee, tea, and aging stains in 45–60 minutes, followed by Amorphous Calcium Phosphate (ACP) gel to seal enamel tubules and restore glossy smoothness.",
    },
    duration: { uz: "45–60 daq (1 tashrif)", ru: "45–60 мин (1 визит)", en: "45–60 min (1 visit)" },
    anesthesia: { uz: "Og'riqsiz • 3 quvvat rejimi", ru: "Комфортно • 3 режима мощности", en: "Gentle • 3 LED intensity modes" },
    warrantyNote: { uz: "Sovuq LED + ACP emal himoyasi", ru: "Холодный LED + защита эмали ACP", en: "Cold LED + ACP enamel care" },
    protocols: [
      {
        title: { uz: "Ko'rik, rang aniqlash va milk izolyatsiyasi", ru: "Подготовка и защита дёсен", en: "Shade check & gum shielding" },
        desc: {
          uz: "VITA shkalasi bo'yicha boshlang'ich rang qayd etiladi, emal butunligi tekshiriladi va milklar suyuq himoya to'sig'i bilan to'liq yopiladi.",
          ru: "Фиксируется исходный оттенок по шкале VITA, проверяется эмаль и наносится защитный барьер на десну.",
          en: "Current shade is recorded on the VITA scale, enamel health is verified, and gums are shielded cleanly.",
        },
      },
      {
        title: { uz: "Sovuq LED (400–505 nm) seanslari", ru: "Активация холодным LED-светом", en: "Adjustable cold-LED cycles" },
        desc: {
          uz: "Tishlarga oqartiruvchi gel surtilib, bemor sezuvchanligiga mos quvvatda 15 daqiqalik sovuq LED sikllari o'tkaziladi.",
          ru: "Гель мягко расщепляет пигменты внутри дентина за 3–4 цикла по 15 минут без перегрева тканей зуба.",
          en: "Light-activated gel targets internal stain molecules over gentle 15-minute cold-LED cycles customized to your comfort.",
        },
      },
      {
        title: { uz: "ACP mineralizatsiya va rang barqarorligi", ru: "Реминерализация гелем ACP", en: "ACP remineralizing finish" },
        desc: {
          uz: "Seans yakunida ACP (amorf kalsiy fosfat) geli emal teshikchalarini yopadi va natijani uzoq saqlash bo'yicha 'oq parhez' tavsiya qilinadi.",
          ru: "После процедуры эмаль укрепляется составом ACP, закрывающим микропоры, и выдаётся памятка по уходу.",
          en: "Soothing ACP gel seals microscopic enamel pores, followed by simple aftercare guidance to lock in brightness.",
        },
      },
    ],
    comparison: {
      title: { uz: "AirFlow chistka, Zoom 4 yoki Vinir — qaysi biri kerak?", ru: "Профгигиена, Zoom 4 или виниры — что выбрать?", en: "Polishing vs. Zoom 4 vs. Veneers" },
      columns: [
        { uz: "Usul", ru: "Метод", en: "Option" },
        { uz: "Nima beradi", ru: "Результат", en: "What it changes" },
        { uz: "Kimlarga mos", ru: "Кому подходит", en: "Best suited for" },
      ],
      rows: [
        [
          { uz: "Professional tozalash (Chistka)", ru: "Профессиональная гигиена", en: "Dental hygiene cleaning" },
          { uz: "Tish toshlari va tashqi dog'larni ketkazib, o'z rangini ochadi", ru: "Убирает камень и внешний налёт до родного оттенка", en: "Removes tartar & surface stains" },
          { uz: "Oqartirishdan oldin har bir bemor uchun birinchi qadam", ru: "Обязательный первый этап перед любым отбеливанием", en: "Essential preparation before whitening" },
        ],
        [
          { uz: "Zoom 4 LED Oqartirish", ru: "Отбеливание Zoom 4 LED", en: "Zoom 4 Cold-LED Whitening" },
          { uz: "O'z tabiiy tishingizni ichki qatlamdan 4–8 tonga oqartiradi", ru: "Осветляет природную эмаль на 4–8 тонов без обточки", en: "Brightens healthy enamel 4–8 shades" },
          { uz: "Sog'lom, tekis shakldagi tishlarni tabiiy oqartirmoqchi bo'lganlarga", ru: "Тем, кто хочет осветлить свои здоровые зубы", en: "Healthy teeth with coffee/tea/age stains" },
        ],
        [
          { uz: "Keramik Vinirlar", ru: "Керамические виниры", en: "Porcelain Veneers" },
          { uz: "Rang bilan birga tish shakli va bo'shliqni ham doimiy o'zgartiradi", ru: "Меняют одновременно цвет, форму зубов и убирают щели", en: "Redesigns tooth shape, gaps & shade permanently" },
          { uz: "Old tishlarda plomba, siniq, bo'shliq yoki tetratsiklin rangi bo'lsa", ru: "При сколах, пломбах на передних зубах или стойком дисколорите", en: "Teeth with front fillings, chips, gaps or deep discoloration" },
        ],
      ],
    },
    indications: [
      { uz: "Qahva, choy yoki tamaki sababli tishlarning sarg'ayishi", ru: "Потемнение эмали от кофе, чая или курения", en: "Yellowing from coffee, tea, or lifestyle staining" },
      { uz: "Tishlarni charxlamasdan tabiiy ravishda 4–8 tonga oqartirish istagi", ru: "Желание осветлить здоровые зубы без виниров и обточки", en: "Brightening healthy natural teeth without veneers" },
      { uz: "Breket olingandan keyin tabassum rangini yangilash", ru: "Обновление оттенка улыбки после снятия брекетов", en: "Refreshing smile brightness after braces removal" },
      { uz: "Tadbir yoki to'ydan oldin tezkor 1 tashriflik natija", ru: "Быстрый эстетический результат за 1 час перед важным событием", en: "Single-visit smile brightening before special events" },
    ],
    faqs: [
      {
        question: { uz: "Zoom 4 oqartirish tish emaliga zarar yetkazmaydimi?", ru: "Не портит ли Zoom 4 зубную эмаль?", en: "Does Zoom 4 damage tooth enamel?" },
        answer: {
          uz: "Yo'q. Sovuq LED yorug'lik emalni eritmaydi, balki dentin qatlamidagi organik pigmentlarni parchalaydi; yakundagi ACP geli esa kaltsiy va fosfat bilan emalni mustahkamlaydi.",
          ru: "Нет. Холодный свет разрушает только органические пигменты, не меняя структуру эмали, а финальный гель ACP восполняет минералы.",
          en: "No. Cold LED targets organic stain molecules without eroding enamel structure, and post-treatment ACP gel replenishes calcium and phosphate.",
        },
      },
      {
        question: { uz: "Old tishdagi plomba yoki vinir ham oqaradimi?", ru: "Отбелятся ли пломбы, виниры или коронки?", en: "Do fillings, veneers, or crowns whiten too?" },
        answer: {
          uz: "Yo'q — oqartiruvchi gel faqat tabiiy tish emaliga ta'sir qiladi. Agar old tishda eski plomba bo'lsa, oqartirishdan 10–14 kun o'tib plomba yangi oq rangga moslab almashtiriladi.",
          ru: "Нет, гель осветляет только живую эмаль. Если на переднем зубе есть пломба, её при необходимости меняют через 10–14 дней под новый оттенок.",
          en: "No — whitening only brightens natural enamel. Any visible old front fillings can be matched to your brighter shade 10–14 days afterward.",
        },
      },
      {
        question: { uz: "Natija qancha vaqt saqlanadi?", ru: "Сколько держится эффект после Zoom 4?", en: "How long do Zoom 4 results last?" },
        answer: {
          uz: "Yaxshi gigiyena va muntazam chistka bilan natija o'rtacha 1.5 yildan 3 yilgacha saqlanadi; birinchi 48 soatda bo'yovchi ichimliklardan saqlanish muhim.",
          ru: "При регулярной гигиене эффект сохраняется от 1,5 до 3 лет; в первые 48 часов важно соблюдать «белую диету».",
          en: "Results typically last 1.5–3 years with normal brushing and routine cleanings, especially when avoiding dark staining drinks during the first 48 hours.",
        },
      },
    ],
  },
];

export const getServiceBySlug = (slug) => SERVICES.find((s) => s.slug === slug) || null;
