const L = (uz, ru, en) => ({ uz, ru, en });

export const PROBLEMS = [
  {
    slug: "qiyshiq-tishlar",
    serviceSlug: "breketlar",
    bookingId: "breketlar",
    urgent: false,
    title: L("Qiyshiq yoki zich tishlar", "Кривые или скученные зубы", "Crooked or crowded teeth"),
    heading: L("Tishlar qiyshiq yoki zich joylashgan — Toshkentda qanday to'g'rilanadi?", "Как выровнять кривые или скученные зубы в Ташкенте?", "How are crooked or crowded teeth straightened?"),
    seoTitle: L(
      "Qiyshiq tishlarni to'g'rilash Toshkentda — breket va elayner | Dr. Abrorbek Usarov",
      "Выравнивание кривых зубов в Ташкенте: брекеты и элайнеры | Dr. Abrorbek Usarov",
      "Straightening crooked teeth in Tashkent — braces & aligners | Dr. Abrorbek Usarov"
    ),
    description: L(
      "Qiyshiq yoki zich tishlarni Toshkentda breket va elaynerlar bilan og'riqsiz to'g'rilash. Qachon breket, qachon elayner yaxshiroq? Dr. Abrorbek Usarov, +998 95 338 99 88.",
      "Безболезненное выравнивание кривых и скученных зубов в Ташкенте брекетами и элайнерами у доктора Аброрбека Усарова (ТГСИ, магистр EMU).",
      "Gentle correction of crooked or crowded teeth in Tashkent using braces and clear aligners by Dr. Abrorbek Usarov."
    ),
    keywords: L(
      "qiyshiq tishlar Toshkent, tish tekislash, breket qo'yish Toshkent, elayner Toshkent, ortodont Toshkent, katta yoshda breket, тишларни текислаш Тошкент, брекет қўйиш",
      "кривые зубы Ташкент, скученность зубов, выравнивание зубов без брекетов, брекеты цена Ташкент, ортодонт Ташкент, элайнеры Ташкент",
      "crooked teeth Tashkent, crowded teeth, braces Tashkent, clear aligners Uzbekistan, orthodontist Tashkent"
    ),
    intro: L(
      "Qiyshiq yoki zich joylashgan tishlar nafaqat tabassum estetikasiga ta'sir qiladi, balki tishlar orasini tozalashni qiyinlashtirib, karies va milk yallig'lanishiga sabab bo'ladi. Muammoning darajasiga qarab Toshkentdagi klinikamizda breket yoki shaffof elaynerlar bilan qulay yechim tanlanadi.",
      "Скученность зубов влияет не только на улыбку, но и затрудняет гигиену, вызывая кариес и воспаление дёсен. В зависимости от клинической ситуации подбираются брекеты или прозрачные элайнеры.",
      "Crowded or crooked teeth affect smile confidence and make brushing harder, raising the risk of cavities and gum irritation. Depending on your case, either braces or clear aligners offer a comfortable solution."
    ),
    signs: [
      L("Tishlar bir-birining ustiga chiqib qolgan", "Зубы находят друг на друга", "Teeth overlapping or twisted"),
      L("Tabassumda old tishlar chizig'i notekis", "Неровная линия улыбки", "Uneven front tooth alignment"),
      L("Tishlar orasiga ovqat tez-tez tiqiladi", "Между зубами застревает пища", "Food traps easily in tight spaces"),
      L("Chaynash va tozalash noqulay", "Неудобно жевать и чистить зубы", "Difficult flossing or uneven wear"),
    ],
    causes: [
      L("Jag'da tishlar uchun joy yetishmasligi", "Дефицит места в зубной дуге", "Insufficient jaw arch space"),
      L("Bolalikda sut tishlarining erta tushishi", "Ранняя потеря молочных зубов", "Early loss of baby teeth"),
      L("Aql tishlarining boshqa tishlarni siqishi", "Давление прорезающихся зубов мудрости", "Wisdom teeth pushing arch alignment"),
      L("Irsiy jag' tuzilishi", "Наследственные особенности челюсти", "Genetic jaw proportions"),
    ],
    firstAid: [
      L("Breket yoki elayner tanlashdan oldin ortodont ko'rigi va rentgen tahlili qildiring.", "Перед выбором брекетов или элайнеров пройдите диагностику у ортодонта.", "Schedule an orthodontic exam and digital X-ray evaluation before choosing an appliance."),
      L("Tishlarni qiyshiq sohalarda tish ipi yoki irrigator bilan yaxshilab tozalang.", "Уделяйте внимание гигиене скученных участков с помощью нити и ирригатора.", "Use floss or a water flosser daily in crowded areas."),
    ],
    urgentSigns: [
      L("Tishlar siljishi tufayli milk tez-tez qonayapti", "Десна регулярно кровоточит в месте скученности", "Gums bleed frequently around crowded teeth"),
      L("Jag' bo'g'imida chirsillash yoki og'riq paydo bo'ldi", "Появились щелчки или дискомфорт в суставе челюсти", "Jaw clicking or joint soreness"),
    ],
    treatment: L(
      "Ko'rikda tishlarning raqamli tahlili olinadi. Yengil va o'rta holatlarda ko'rinmas elaynerlar, murakkabroq holatlarda esa zamonaviy Yevropa va Yaponiya breketlari tavsiya qilinadi. Har bosqich oldindan bemor bilan kelishiladi.",
      "На приёме проводится диагностика и расчёт прикуса. В лёгких и средних случаях подойдут элайнеры, в более сложных — современные брекеты. План и сроки обсуждаются заранее.",
      "We evaluate your bite digitally at consultation. Clear aligners suit mild-to-moderate cases, while braces handle complex movements efficiently. Full plans and timelines are shared upfront."
    ),
    faqs: [
      {
        question: L("Katta yoshda ham tishlarni tekislash mumkinmi?", "Можно ли выровнять зубы во взрослом возрасте?", "Can adults still straighten crooked teeth?"),
        answer: L(
          "Albatta. Zamonaviy breket va elaynerlar 20, 30, 40 yoshdan oshgan bemorlarda ham samarali ishlaydi.",
          "Конечно. Современные брекеты и элайнеры эффективно работают в любом взрослом возрасте.",
          "Absolutely. Modern braces and clear aligners work predictably for adults of any age."
        ),
      },
      {
        question: L("Qachon breket, qachon elayner tanlagan ma'qul?", "Когда лучше элайнеры, а когда брекеты?", "When should I pick aligners vs braces?"),
        answer: L(
          "Agar qiyshiqlik yengil-o'rta bo'lsa va ko'rinmaslik muhim bo'lsa — elayner; murakkab prikus yoki jag' siljitish kerak bo'lsa — breket eng aniq natija beradi.",
          "При лёгкой и средней скученности и желании лечиться незаметно выбирают элайнеры; при сложных аномалиях прикуса точнее работают брекеты.",
          "Aligners excel when aesthetics matter for mild/moderate crowding; braces deliver unmatched control for complex rotations and bite shifts."
        ),
      },
    ],
  },
  {
    slug: "notogri-prikus",
    serviceSlug: "breketlar",
    bookingId: "breketlar",
    urgent: false,
    title: L("Noto'g'ri prikus (tishlash)", "Неправильный прикус", "Bite misalignment"),
    heading: L("Prikus noto'g'ri bo'lsa nima oqibatlar va qanday yechimlar bor?", "Почему важно исправлять неправильный прикус в Ташкенте?", "Why does bite alignment matter and how is it fixed?"),
    seoTitle: L(
      "Noto'g'ri prikusni to'g'rilash Toshkentda — ortoped va ortodont | Dr. Abrorbek Usarov",
      "Исправление прикуса в Ташкенте у ортопеда-ортодонта | Dr. Abrorbek Usarov",
      "Bite correction in Tashkent — prosthodontist & orthodontist | Dr. Abrorbek Usarov"
    ),
    description: L(
      "Yuqori va pastki jag' prikusini Toshkentda funksional va estetik to'g'rilash. Tish yeyilishi va jag' og'rig'ining oldini olish. Dr. Abrorbek Usarov.",
      "Функциональное и эстетическое исправление прикуса в Ташкенте для защиты зубов от стираемости и комфорта сустава.",
      "Functional and aesthetic bite correction in Tashkent to prevent tooth wear and TMJ discomfort by Dr. Abrorbek Usarov."
    ),
    keywords: L(
      "prikus to'g'rilash Toshkent, jag' noto'g'ri, chuqur prikus, ochiq prikus, ortodont Toshkent, ortoped Toshkent, прикус тўғрилаш Тошкент",
      "неправильный прикус Ташкент, глубокий прикус, открытый прикус, исправление прикуса у взрослых Ташкент, ортодонт Ташкент",
      "bite correction Tashkent, malocclusion, overbite treatment Uzbekistan, orthodontist Tashkent"
    ),
    intro: L(
      "Noto'g'ri prikus tufayli ba'zi tishlarga ortiqcha yuk tushadi, emal tez yeyiladi, chaynash bo'g'imida chirsillash paydo bo'ladi va yuz simmetriyasi o'zgarishi mumkin. Ortoped va ortodont mutaxassis birgalikda ham chiroyli, ham sog'lom prikus yaratadi.",
      "При неправильном прикусе часть зубов испытывает перегрузку, стирается эмаль, может появляться дискомфорт в височно-нижнечелюстном суставе. Комплексный подход ортодонта и ортопеда восстанавливает правильную функцию.",
      "An imbalanced bite overloads specific teeth, accelerates enamel wear, and can strain the jaw joint. Combining orthodontic alignment with prosthodontic balance restores both function and aesthetics."
    ),
    signs: [
      L("Yuqori tishlar pastkilarini haddan tashqari yopib turadi yoki tegmaydi", "Зубы не смыкаются или перекрываются слишком сильно", "Deep overbite, open bite, or underbite"),
      L("Chaynash bir tomonda qulayroq, ikkinchi tomon charchaydi", "Жевать удобнее только на одной стороне", "Chewing feels uneven or tiring"),
      L("Tish chetlari tez yeyilib, qisqarayotgandek", "Быстрая стираемость краёв зубов", "Accelerated enamel flattening or wear"),
      L("Og'iz ochilganda jag' bo'g'imida tovush yoki chirsillash", "Щелчки в суставе при открывании рта", "Clicking or popping near the jaw joint"),
    ],
    causes: [
      L("Yuqori va pastki jag'larning nomutanosib rivojlanishi", "Несовпадение размеров верхней и нижней челюсти", "Upper and lower jaw size mismatch"),
      L("Yo'qolgan tish o'rni uzoq vaqt bo'sh qolishi", "Длительное отсутствие удалённых зубов", "Long-term unreplaced missing teeth"),
      L("Eski baland yoki past plomba va tojlar", "Завышающие или стёртые старые пломбы и коронки", "Worn or poorly balanced old dental work"),
    ],
    firstAid: [
      L("Jag' bo'g'imi chirsillasa, qattiq ovqatni kichik bo'laklarga bo'lib yeng.", "При дискомфорте в суставе избегайте чрезмерно твёрдой пищи.", "Avoid chewing very hard objects if your jaw clicks."),
      L("Toj yoki vinir qo'ydirishdan oldin albatta prikusni baholating.", "Перед протезированием или винирами обязательно проверьте прикус.", "Have your overall bite evaluated before placing veneers or crowns."),
    ],
    urgentSigns: [
      L("Og'iz ochishda qattiq og'riq yoki qulflanish", "Резкая боль или ограничение открывания рта", "Painful or locked jaw opening"),
      L("Tishlarda yorilish va tez yeyilish", "Появление трещин на эмали от нагрузки", "Visible enamel cracks from overload"),
    ],
    treatment: L(
      "Ortoped-ortodont sifatida avval sabab aniqlanadi: ba'zida breket yoki elayner orqali tishlar joyiga qaytariladi, ba'zida esa yeyilgan tishlar restavratsiya yoki sirkon tojlar bilan tiklanib, prikus balandligi muvozanatlashtiriladi.",
      "Как ортопед и ортодонт, я оцениваю прикус комплексно: иногда достаточно брекетов или элайнеров, а при выраженной стираемости — восстановления высоты коронками или реставрациями.",
      "As both orthodontist and prosthodontist, I treat both alignment and tooth form—combining braces/aligners with restorative or ceramic crowns whenever bite height needs rebuilding."
    ),
    faqs: [
      {
        question: L("Prikusni tuzatmasdan vinir qo'ysa bo'ladimi?", "Можно ли ставить виниры без исправления прикуса?", "Can I get veneers if my bite is off?"),
        answer: L(
          "Agar prikusda kuchli bosim bo'lsa, avval uni to'g'irlash kerak — aks holda vinirlar sinishi mumkin. Ko'rikda xavfsiz reja tuzib beramiz.",
          "При сильной перегрузке прикуса сначала нужно устранить причину, иначе виниры могут скалываться. На осмотре подберём безопасный план.",
          "If severe bite overload exists, correcting alignment first protects your veneers from chipping. We assess this carefully at exam."
        ),
      },
    ],
  },
  {
    slug: "tishlar-orasida-boshliq",
    serviceSlug: "vinirlar",
    bookingId: "vinirlar",
    urgent: false,
    title: L("Tishlar orasidagi bo'shliq (diastema)", "Щели между зубами (диастема)", "Gaps between teeth"),
    heading: L("Old tishlar orasidagi bo'shliqni Toshkentda qanday yopish mumkin?", "Как убрать щели между зубами в Ташкенте?", "How can gaps between front teeth be closed?"),
    seoTitle: L(
      "Tishlar orasidagi bo'shliqni yopish Toshkentda — vinir, elayner, restavratsiya | Dr. Abrorbek",
      "Закрытие щелей между зубами в Ташкенте: виниры, элайнеры, реставрация | Dr. Abrorbek",
      "Closing gaps between teeth in Tashkent — veneers, aligners, bonding | Dr. Abrorbek"
    ),
    description: L(
      "Diastema va tremalarni bemor holatiga qarab elayner, breket, kompozit restavratsiya yoki keramik vinir bilan yopish. Toshkent, Dr. Abrorbek Usarov.",
      "Устранение диастемы и трем в Ташкенте элайнерами, брекетами, реставрацией или винирами — подбор метода после осмотра.",
      "Closing dental gaps comfortably in Tashkent using aligners, braces, composite bonding, or ceramic veneers."
    ),
    keywords: L(
      "tishlar orasidagi bo'shliq, diastema yopish Toshkent, old tish orasi ochiq, vinir Toshkent, restavratsiya, elayner, диастема ёпиш Тошкент",
      "щель между передними зубами как убрать Ташкент, диастема закрытие цена, тремы, виниры на передние зубы, реставрация диастемы",
      "tooth gaps, diastema closure Tashkent, veneers, bonding, clear aligners"
    ),
    intro: L(
      "Old tishlar orasidagi bo'shliqni yopishning uchta zamonaviy yo'li bor: ortodontik siljitish (elayner/breket), bir tashriflik estetik restavratsiya yoki keramik vinirlar. Qaysi usul tishlaringiz uchun eng bezarar va chiroyli ekanini ko'rikda birga hal qilamiz.",
      "Закрыть промежутки между зубами можно тремя способами: элайнерами/брекетами, художественной реставрацией за 1 визит или керамическими винирами. Выбор зависит от ширины щелей и формы зубов.",
      "Front tooth gaps can be closed via orthodontics (aligners/braces), single-visit composite restoration, or ceramic veneers. Your exam clarifies which method preserves tooth proportion best."
    ),
    signs: [
      L("Old ikki tish orasida bo'shliq (diastema)", "Щель между центральными резцами", "Space between the two center front teeth"),
      L("Bir nechta tishlar orasida ochiq joylar (trema)", "Промежутки между несколькими зубами", "Spacing across multiple front teeth"),
    ],
    causes: [
      L("Tishlar hajmi jag' o'lchamidan kichikligi", "Несоответствие размера зубов и челюсти", "Smaller teeth relative to arch width"),
      L("Pastki yoki yuqori lab yuganchasining past birikishi", "Низкое прикрепление уздечки губы", "Low labial frenum attachment"),
      L("Tishlar siljishi", "Смещение зубного ряда", "Gradual tooth shifting"),
    ],
    firstAid: [
      L("Bo'shliqlar kattalashib borayotganini sezsangiz, milk holatini tekshirtiring.", "Если щели увеличиваются, проверьте состояние десны и прикуса.", "Have gums and bite checked if gaps appear to widen over time."),
    ],
    urgentSigns: [
      L("Bo'shliqlar bilan birga tishlarda qimirlash bor", "Щели сопровождаются подвижностью зубов", "Gaps accompanied by tooth mobility"),
    ],
    treatment: L(
      "Agar tishlar shakli va rangi ideal bo'lsa, elaynerlar tishlarni tabiiy surib yaqinlashtiradi. Agar tish shakli kichik yoki rangi xira bo'lsa, estetik restavratsiya yoki yupqa vinirlar ideal mutanosiblik beradi.",
      "Если форма и цвет зубов хорошие, элайнеры или брекеты бережно сдвинут их. Если зубы мелкие или есть сколы, эстетическая реставрация или виниры создадут идеальные пропорции.",
      "If tooth shape is already balanced, aligners gently close spacing; if teeth are narrow or chipped, artistic bonding or veneers establish ideal proportions."
    ),
    faqs: [
      {
        question: L("Bir kunning o'zida bo'shliqni yopish mumkinmi?", "Можно ли убрать щель за один визит?", "Can a gap be closed in one visit?"),
        answer: L(
          "Ha, o'rta va kichik bo'shliqlarni Yaponiya va Yevropa kompozitlari bilan estetik restavratsiya orqali bir tashrifda tabiiy yopish mumkin.",
          "Да, небольшие и средние промежутки можно закрыть художественной реставрацией в одно посещение.",
          "Yes, small to moderate gaps can often be closed naturally in a single appointment using composite artistry."
        ),
      },
    ],
  },
  {
    slug: "tish-sindi",
    serviceSlug: "restavratsiya",
    bookingId: "restavratsiya",
    urgent: true,
    title: L("Tish sindi yoki plomba tushdi", "Скол зуба или выпала пломба", "Chipped tooth or lost filling"),
    heading: L("Tish sinib ketdi yoki plomba tushdi — Toshkentda qanday tiklanadi?", "Скол зуба или выпала пломба — восстановление в Ташкенте", "Chipped tooth or lost filling — how is it repaired?"),
    seoTitle: L(
      "Singan tishni tiklash Toshkentda — restavratsiya, vinir, sirkon toj | Dr. Abrorbek",
      "Восстановление сколотого зуба в Ташкенте | Dr. Abrorbek Usarov",
      "Repairing a chipped tooth in Tashkent — composite & crowns | Dr. Abrorbek"
    ),
    description: L(
      "Singan old yoki chaynash tishini lupa va kofferdam ostida tabiiy shaklda tiklash: Toshkentda estetik restavratsiya, vinir yoki sirkon toj. Dr. Abrorbek Usarov.",
      "Эстетическая реставрация сколов, восстановление выпавшей пломбы или установка коронки под оптикой в Ташкенте.",
      "Precision repair of chipped teeth and lost fillings in Tashkent under loupes: layered restoration, veneers, or zirconia crowns."
    ),
    keywords: L(
      "tish sindi nima qilish kerak, old tish sindi Toshkent, tish restavratsiyasi Toshkent, plomba tushdi, sirkon toj, тиш синди Тошкент",
      "откололся передний зуб что делать Ташкент, скол зуба наращивание цена Ташкент, выпала пломба что делать, реставрация зуба",
      "chipped tooth repair Tashkent, broken front tooth, composite restoration, zirconia crown"
    ),
    intro: L(
      "Tish qirrasi uchib ketganda yoki eski plomba tushganda og'riq bo'lmasa ham ochiq dentin tez yemiriladi. Kichik va o'rta sinishlarni bir tashrifda estetik restavratsiya bilan, katta yemirilishlarni esa sirkon toj yoki vinir bilan mustahkam tiklaymiz.",
      "Даже без боли сколотый зуб и открытый дентин быстро разрушаются. Небольшие сколы восстанавливаются композитом за 1 визит, а значительные — винирами или циркониевыми коронками.",
      "Even without pain, chipped teeth expose softer dentin that wears quickly. Small-to-moderate chips rebuild cleanly in one visit, while larger fractures are protected with veneers or zirconia crowns."
    ),
    signs: [
      L("Tishda o'tkir qirra yoki ko'rinadigan siniq", "Острый край или заметный скол", "Sharp edge or visible chip"),
      L("Sovuq yoki shirindan qisqa zirqirash", "Чувствительность на холодное", "Sensitivity to cold or sweets"),
      L("Eski plomba tushib, bo'shliq qoldi", "Выпала старая пломба", "Missing filling leaving a cavity"),
    ],
    causes: [
      L("Qattiq narsani tishlash (yong'oq, danak)", "Твёрдая пища и перегрузка", "Biting hard foods"),
      L("Eski plomba ostidagi yashirin karies", "Вторичный кариес под старой пломбой", "Hidden decay under old fillings"),
      L("Prikus bosimi va tish g'ijirlatish", "Перегрузка из-за прикуса", "Uneven bite forces"),
    ],
    firstAid: [
      L("O'sha tomonda qattiq narsa chaynamang.", "Не жуйте твёрдую пищу на повреждённой стороне.", "Avoid biting hard foods on that tooth."),
      L("O'tkir qirra tilni shilsa, tezda ko'rikka keling.", "Если край ранит язык, запишитесь на приём в ближайшие дни.", "Book promptly if a sharp edge irritates your tongue."),
    ],
    urgentSigns: [
      L("Tish ichidan qon yoki qizil nuqta (nerv) ko'rinsa", "Видна красная точка нерва или кровоточивость", "Visible red nerve spot or bleeding"),
      L("Doimiy yoki tungi og'riq boshlansa", "Появилась постоянная или ночная боль", "Continuous or nighttime throbbing pain"),
    ],
    treatment: L(
      "Rentgen nazoratidan so'ng kofferdam va lupa yordamida Yaponiya hamda Yevropa kompozitlari bilan tish rangi va shakli qayta quriladi. Tish devorining yarmi yo'qolgan bo'lsa, mustahkamlik uchun sirkon toj taklif qilinadi.",
      "После контрольного снимка зуб изолируется коффердамом и послойно восстанавливается под оптикой. При разрушении более половины коронки надёжнее защитить зуб циркониевой коронкой.",
      "After verifying root health, the tooth is isolated and sculpted seamlessly with Japanese/European composites. Heavily compromised teeth receive protective zirconia crowns."
    ),
    faqs: [
      {
        question: L("Old tishdagi restavratsiya bilinib qolmaydimi?", "Будет ли заметна реставрация на переднем зубе?", "Will a front tooth restoration be noticeable?"),
        answer: L(
          "Yo'q. Emalning tabiiy shaffofligi va rang o'tishlari qavatma-qavat takrorlanadi — natija tabiiy tishdan ajralmaydi.",
          "Нет. Послойное нанесение передаёт природную прозрачность и оттенок эмали — граница незаметна.",
          "No. Multi-layered shading reproduces natural enamel translucency so the repair is virtually invisible."
        ),
      },
    ],
  },
  {
    slug: "yoqolgan-tish",
    serviceSlug: "implantatsiya",
    bookingId: "implantatsiya",
    urgent: false,
    title: L("Yo'qolgan tish o'rnini to'ldirish", "Отсутствие одного или нескольких зубов", "Missing teeth"),
    heading: L("Tish yo'qolgan bo'lsa: implant, ko'prik yoki qanday yechim yaxshi?", "Что лучше при потере зуба в Ташкенте: имплант или мост?", "Missing tooth: implant vs. ceramic bridge?"),
    seoTitle: L(
      "Yo'qolgan tish o'rniga implant Toshkentda | Dr. Abrorbek Usarov",
      "Имплант или коронка при потере зуба в Ташкенте | Dr. Abrorbek Usarov",
      "Replacing missing teeth in Tashkent — implants & bridges | Dr. Abrorbek"
    ),
    description: L(
      "Yo'qolgan tish o'rniga qo'shni tishlarni charxlamasdan implant yoki sirkon ko'prik bilan funksional tiklash. Toshkent Aura Smile.",
      "Восстановление отсутствующих зубов в Ташкенте имплантами без обточки соседних или циркониевыми мостами.",
      "Functional replacement of missing teeth in Tashkent using implants or zirconia bridges without harming healthy neighbors."
    ),
    keywords: L(
      "yo'q tish Toshkent, tish implanti Toshkent, implant qo'yish narxi Toshkent, tish ko'prigi, sirkon toj, имплант Тошкент",
      "нет зуба что делать Ташкент, имплантация зубов Ташкент цены, зубной мост или имплант что лучше",
      "missing tooth Tashkent, dental implant Uzbekistan, zirconia bridge"
    ),
    intro: L(
      "Bir tish yo'qolganda ham vaqt o'tib qo'shni tishlar bo'sh joyga og'adi, qarama-qarshi tish cho'zilib chiqadi va chaynash buziladi. Zamonaviy yechim — suyakka implant va ustiga tabiiy sirkon toj, yoki klinik holatga ko'ra nozik ko'prik protezdir.",
      "Даже потеря одного зуба ведёт к смещению соседних зубов, выдвижению антагониста и нарушению прикуса. Современное решение — имплант с циркониевой коронкой, сохраняющий соседние зубы целыми.",
      "Leaving even one missing tooth unreplaced allows neighboring teeth to tilt and opposing teeth to drift. Modern implants restore full chewing without altering healthy adjacent teeth."
    ),
    signs: [
      L("Bir yoki bir nechta tish sug'urilgan bo'sh joy", "Пробел на месте удалённого зуба", "Space from one or more extracted teeth"),
      L("Chaynash noqulayligi va yukning bir tomonga tushishi", "Перегрузка противоположной стороны при жевании", "Chewing strain shifted to the other side"),
      L("Qo'shni tishlarning qiyshayib siljiy boshlashi", "Наклон соседних зубов в сторону дефекта", "Tilting of teeth next to the gap"),
    ],
    causes: [
      L("Oldin sug'urilgan tishlar", "Ранее удалённые зубы", "Past extractions"),
      L("Jarohat yoki yorilgan ildiz", "Травма или перелом корня", "Trauma or root fracture"),
    ],
    firstAid: [
      L("Tish olingan joyga ko'p yil o'tmasdan diagnostika qildiring — suyak hajmi saqlanib turganda implant qo'yish osonroq.", "Не откладывайте консультацию на годы после удаления, пока сохраняется достаточный объём кости.", "Schedule an evaluation before jawbone shrinkage and neighboring tooth tilting progress."),
    ],
    urgentSigns: [
      L("Qo'shni tishlar sezilarli qiyshayib, prikus o'zgara boshladi", "Заметное смещение зубов и изменение прикуса", "Noticeable shifting of adjacent teeth or bite changes"),
    ],
    treatment: L(
      "Ko'rikda suyak va prikus baholanadi. Agar tishlar bo'sh joyga og'ib ketgan bo'lsa, avval elayner yoki breket bilan joy ochilib, so'ng implant va sirkon toj bilan uzoq muddatli chaynash tiklanadi.",
      "На консультации оцениваются кость и прикус. Если соседние зубы уже наклонились, сначала можно аккуратно вернуть их на место, а затем восстановить зуб имплантом и циркониевой коронкой.",
      "We assess bone and alignment upfront. If adjacent teeth have drifted into the gap, minor orthodontic uprighting followed by an implant and zirconia crown restores ideal mechanics."
    ),
    faqs: [
      {
        question: L("Implant o'rniga ko'prik qo'ysachi?", "Когда ставят мост вместо импланта?", "When is a bridge chosen over an implant?"),
        answer: L(
          "Agar qo'shni tishlar allaqachon katta plombali yoki tojga muhtoj bo'lsa, ko'prik qulay bo'lishi mumkin; qo'shni tishlar sog'lom bo'lsa, ularni charxlamaslik uchun implant afzal.",
          "Если соседние зубы уже разрушены и нуждаются в коронках, мост оправдан; если они здоровы — лучше имплант.",
          "If neighboring teeth already need crowns, a bridge works well; if they are healthy and untouched, an implant protects them."
        ),
      },
    ],
  },
  {
    slug: "eski-toj-qoraygan",
    serviceSlug: "metalkeramika-sirkon",
    bookingId: "metalkeramika-sirkon",
    urgent: false,
    title: L("Eski toj cheti qoraygan yoki noqulay", "Потемнела десна у старой коронки", "Dark line or poor fit on old crowns"),
    heading: L("Eski tojlar milk chetini qoraytirsa yoki noqulay bo'lsa nima qilish kerak?", "Что делать, если старые коронки темнеют или натирают десну?", "How to fix aging crowns with dark gum lines?"),
    seoTitle: L(
      "Eski tojlarni sirkon va vinirga almashtirish Toshkentda | Dr. Abrorbek Usarov",
      "Замена старых коронок на цирконий в Ташкенте | Dr. Abrorbek Usarov",
      "Replacing old crowns with zirconia in Tashkent — Dr. Abrorbek"
    ),
    description: L(
      "Milk chetini qoraytirgan yoki ovqat kiradigan eski tojlarni Toshkentda lupa ostida aniq sirkon tojlar va vinirlarga almashtirish. Dr. Abrorbek Usarov.",
      "Бережная замена старых металлокерамических коронок в Ташкенте на эстетичный диоксид циркония с точным прилеганием у десны.",
      "Precision replacement of aging crowns causing gum discoloration in Tashkent with metal-free zirconia and veneers."
    ),
    keywords: L(
      "eski toj almashtirish Toshkent, milk qorayishi, sirkon toj Toshkent, vinir, ortoped stomatolog Toshkent",
      "замена старых коронок Ташкент, потемнела десна у коронки, циркониевые коронки Ташкент, ортопед Ташкент",
      "old crown replacement Tashkent, dark gum line, zirconia crowns, prosthodontist"
    ),
    intro: L(
      "Eski metallokeramika tojlar vaqt o'tishi bilan milk chetida kulrang chiziq berishi, cheti ochilib ovqat kirishi yoki rangi sun'iy ko'rinishi mumkin. Zamonaviy metallsiz sirkon tojlar va keramik vinirlar milk bilan tabiiy uyg'unlashadi.",
      "Старые коронки нередко дают серую полосу у десны, вызывают воспаление или теряют герметичность. Современный диоксид циркония полностью биосовместим и выглядит как живой зуб.",
      "Aging metal-based crowns often leave a grey shadow at the gum line or leak around loose edges. Modern metal-free zirconia restores healthy pink gums and natural translucency."
    ),
    signs: [
      L("Toj ostidagi milk cheti ko'kimtir yoki qoraygan", "Синюшная или тёмная кайма десны вокруг коронки", "Grey or dark shadow along the gum margin"),
      L("Toj chetida bo'shliq seziladi, ovqat yoki hid yig'iladi", "Под край коронки попадает пища", "Food traps or odor around crown edge"),
      L("Milk toj atrofida qizargan yoki qonaydi", "Десна вокруг старой коронки кровоточит", "Red or bleeding gum around crown"),
    ],
    causes: [
      L("Metall karkasning milk chetiga ta'siri", "Просвечивание или окисление металла", "Metal substructure showing through gum margin"),
      L("Eski sementning yemirilishi va mikromobillik", "Рассасывание старого цемента", "Washout of aging dental cement"),
      L("Pog'onasiz eskirgan tayyorlash usuli", "Неточное прилегание старой конструкции", "Imprecise margin fit"),
    ],
    firstAid: [
      L("Toj cheti bo'shagan yoki qimirlayotgan bo'lsa, darhol ko'rikka yoziling — ostidagi tish chirishidan saqlanasiz.", "Если коронка шатается или под неё попадает пища, не ждите: под ней быстро развивается кариес.", "Have loose or leaking crowns checked promptly before hidden decay softens the underlying tooth."),
    ],
    urgentSigns: [
      L("Toj ostidagi tishda og'riq yoki milk shishi", "Боль или отёк десны под коронкой", "Pain or gum swelling under an existing crown"),
    ],
    treatment: L(
      "Eski tojlar ehtiyotkorlik bilan olinadi, ostidagi tish rentgen va lupa ostida tekshirilib tozalanadi. Zarur bo'lsa ildiz mustahkamlanib, milkka zich va muloyim o'tiradigan Yevropa/Yaponiya keramikasi yoki sirkon toj o'rnatiladi.",
      "Старая конструкция аккуратно снимается, зуб проверяется под оптикой и на снимке. Затем изготавливается точная безметалловая коронка из циркония с чистым, щадящим прилеганием у десны.",
      "Old crowns are gently removed and the underlying tooth is checked via X-ray and loupes before fitting precision-margin, metal-free zirconia crowns."
    ),
    faqs: [
      {
        question: L("Eski tojni almashtirgandan keyin milk rangi tiklanadimi?", "Восстановится ли здоровый вид десны после замены на цирконий?", "Does gum color recover after switching to zirconia?"),
        answer: L(
          "Ha. Metall cheti olinib, milkka mos zich pog'onali sirkon toj qo'yilgandan so'ng milk yallig'lanishi yo'qoladi va tabiiy pushti rangi qaytadi.",
          "Да. Когда убирается раздражающий край металла и ставится точная циркониевая коронка, десна быстро успокаивается и обретает здоровый вид.",
          "Yes. Once irritating metal margins are replaced by smooth, accurate zirconia margins, gums heal back to healthy pink."
        ),
      },
    ],
  },
  {
    slug: "tish-yeyilishi-va-jag-ogrigi",
    serviceSlug: "metalkeramika-sirkon",
    bookingId: "metalkeramika-sirkon",
    urgent: false,
    title: L("Tish yeyilishi va jag' bo'g'imi chirsillashi", "Стираемость зубов и щёлканье челюсти", "Tooth wear & TMJ discomfort"),
    heading: L("Nega tishlar yeyilib qisqaradi va jag' bo'g'imi chirsillaydi?", "Почему стираются зубы и щёлкает челюсть — лечение в Ташкенте", "Why teeth wear down and jaws click"),
    seoTitle: L(
      "Tish yeyilishi, bruksizm va jag' chirsillashi davolash Toshkentda | Dr. Abrorbek",
      "Лечение стираемости зубов и дисфункции ВНЧС в Ташкенте | Dr. Abrorbek",
      "Tooth wear, bruxism & TMJ bite balance in Tashkent | Dr. Abrorbek"
    ),
    description: L(
      "Tishlar yeyilishi, tunda tish g'ijirlatish (bruksizm) va jag' bo'g'imi chirsillashini prikusni tiklash, kapa, restavratsiya va sirkon tojlar bilan davolash. Toshkent.",
      "Восстановление высоты прикуса и защита зубов при стираемости, бруксизме и щёлканье челюсти в Ташкенте у ортопеда-ортодонта.",
      "Restoring vertical bite height and protecting teeth from wear, bruxism, and jaw clicking in Tashkent."
    ),
    keywords: L(
      "tish yeyilishi Toshkent, bruksizm davolash, tunda tish g'ijirlatish, jag' bo'g'imi chirsillaydi, prikus balandligi, ortoped Toshkent, тиш ейилиши",
      "стираемость зубов Ташкент, бруксизм лечение, щёлкает челюсть при жевании Ташкент, гнатология, повышение прикуса",
      "tooth wear Tashkent, bruxism guard, TMJ jaw clicking, bite elevation prosthodontics"
    ),
    intro: L(
      "Ko'p bemorlar old tishlari qisqarib ketgani, qirralari tekislanib sarg'aygani yoki chaynashda quloq oldida chirsillash borligidan shikoyat qiladi. Bu ko'pincha noto'g'ri prikus, orqa tishlar yo'qligi yoki tunda tish g'ijirlatish (bruksizm) natijasida tishlarga ortiqcha yuk tushishidan kelib chiqadi.",
      "Пациенты часто замечают, что передние зубы стали короче, края стёрлись и стали чувствительными, а сустав челюсти щёлкает. Причина — перегрузка из-за неправильного прикуса, потери жевательных зубов или ночного скрежета (бруксизма).",
      "Patients often notice shortened front teeth, flattened edges, or jaw clicking near the ear. This usually stems from bite overload, missing molars, or nighttime clenching (bruxism)."
    ),
    signs: [
      L("Old tishlar cheti tekis kesilgandek qisqargan", "Укороченные, плоские края передних зубов", "Flattened or shortened tooth edges"),
      L("Ertalab chakkada yoki chaynash mushaklarida charchoq", "Утренняя усталость жевательных мышц", "Morning jaw muscle soreness"),
      L("Og'iz ochganda jag' bo'g'imida chirsillash", "Щелчки в суставе у уха при зевании или еде", "Clicking near the ear when chewing"),
      L("Plomba va tojlarning tez-tez sinib ketishi", "Частые сколы пломб и коронок", "Repeated chipping of fillings or crowns"),
    ],
    causes: [
      L("Noto'g'ri prikus va chaynash yuklamasi muvozanatsizligi", "Нарушение прикуса и перегрузка", "Malocclusion and uneven bite forces"),
      L("Tunda beixtiyor tish qisish (bruksizm)", "Ночной бруксизм и стресс", "Nighttime clenching / bruxism"),
      L("Chaynash tishlari yo'qligi sabab old tishlarga yuk tushishi", "Перегрузка передних зубов при потере боковых", "Overload on front teeth after back tooth loss"),
    ],
    firstAid: [
      L("Yeyilgan tishlarga prikusni tekshirmasdan oddiy vinir yoki plomba qo'ydirmang — qayta sinishi mumkin.", "Не ставьте виниры без оценки прикуса — при стираемости они будут скалываться.", "Avoid placing veneers before diagnosing bite overload, or restorations may fracture."),
      L("Chaynash bo'g'imi chirsillasa, juda qattiq mahsulotlar va saqich chaynashni kamaytiring.", "Ограничьте жвачку и чрезмерно твёрдую пищу.", "Avoid chewing gum and very hard foods while joints feel strained."),
    ],
    urgentSigns: [
      L("Og'izni ochishda og'riq yoki jag' qulflanib qolishi", "Резкая боль или заклинивание челюсти", "Jaw pain or locking on opening"),
      L("Sovuq va issiqqa keskin sezuvchanlik", "Резкая боль на холодное от истончённой эмали", "Sharp sensitivity from exposed dentin"),
    ],
    treatment: L(
      "Ortoped va ortodont sifatida avval chaynash mushaklari va prikus balandligi baholanadi. Kerak bo'lsa bo'shashish kapasi, yo'qolgan orqa tishlarni implant bilan tiklash hamda yeyilgan tishlarni anatomik restavratsiya yoki sirkon tojlar bilan himoyalash rejasi tuziladi.",
      "На диагностике оценивается прикус и состояние сустава. По показаниям подбирается разгрузочная капа, восстанавливаются отсутствующие боковые зубы, а стёртые зубы возвращаются к природной высоте.",
      "We assess jaw balance and lost vertical height. Treatment may combine a protective night guard, replacing missing back support, and rebuilding worn teeth with anatomical composites or zirconia."
    ),
    faqs: [
      {
        question: L("Yeyilgan tishlarni oldingi balandligiga qaytarish mumkinmi?", "Можно ли вернуть стёртым зубам прежнюю высоту?", "Can worn teeth be restored to original height?"),
        answer: L(
          "Ha. To'g'ri funksional hisob-kitob bilan tishlarning yo'qolgan balandligi zamonaviy kompozitlar yoki keramika orqali xavfsiz tiklanadi.",
          "Да. При правильном ортопедическом расчёте высота зубов безопасно восстанавливается композитами или керамикой.",
          "Yes. With proper prosthodontic planning, lost tooth height is safely rebuilt using composite or ceramic restorations."
        ),
      },
    ],
  },
  {
    slug: "tish-sezuvchanligi-va-ogrigi",
    serviceSlug: "restavratsiya",
    bookingId: "restavratsiya",
    urgent: true,
    title: L("Tish sezuvchanligi va tishlashda og'riq", "Чувствительность зубов и боль при накусывании", "Tooth sensitivity & pain on biting"),
    heading: L("Tish sovuq-issiqdan zirqirasa yoki tishlaganda og'risa nima sababdan?", "Почему зуб реагирует на холодное или болит при накусывании?", "Why do teeth hurt with cold or biting?"),
    seoTitle: L(
      "Tish sezuvchanligi va og'rig'i Toshkentda — karies, plomba, restavratsiya | Dr. Abrorbek",
      "Чувствительность и боль в зубе в Ташкенте — лечение | Dr. Abrorbek Usarov",
      "Sensitive teeth & biting pain in Tashkent | Dr. Abrorbek Usarov"
    ),
    description: L(
      "Tish sovuq-issiqdan zirqirashi, eski plomba ostida og'riq va yorilish belgilari. Qachon karies davolash, restavratsiya yoki toj kerak? Toshkent, Dr. Abrorbek Usarov.",
      "Почему возникает чувствительность к холодному и боль при накусывании в Ташкенте. Диагностика скрытого кариеса и бережное восстановление.",
      "Causes of sensitivity to cold/hot and biting pain in Tashkent, and when composite restoration or crown protection saves the tooth."
    ),
    keywords: L(
      "tish sovuqdan og'riydi, tish sezuvchanligi Toshkent, eski plomba ostida og'riq, tishlashda og'riq, karies davolash Toshkent, тиш оғриғи Тошкент",
      "зуб болит от холодного и сладкого Ташкент, боль при накусывании, скрытый кариес под пломбой, лечение зубов Ташкент",
      "tooth sensitivity Tashkent, pain when biting, decay under old filling, composite restoration"
    ),
    intro: L(
      "Sovuq suv, shirinlik yoki chaynash paytida tishda qisqa zirqirash paydo bo'lishi emalning yupqalashgani, mikroyorilish yoki eski plomba ostida yashirin karies boshlanganidan darak berishi mumkin. Qancha erta murojaat qilinsa, tish nervini saqlab qolgan holda oddiy restavratsiya bilan bitkazish oson bo'ladi.",
      "Краткая боль от холодного, сладкого или при накусывании часто указывает на скрытый кариес, микротрещину или разгерметизацию старой пломбы. Своевременный визит позволяет сохранить зуб живым.",
      "Short sharp twinges from cold drinks, sweets, or chewing frequently signal worn enamel, micro-cracks, or decay under an aging filling. Early intervention saves the nerve via conservative restoration."
    ),
    signs: [
      L("Sovuq suv, havo yoki shirindan tez o'tuvchi zirqirash", "Резкая короткая реакция на холодное и сладкое", "Sharp brief twinge from cold or sweets"),
      L("Ovqat chaynaganda aynan bitta nuqtada sanchish", "Точечная боль при жевании твёрдой пищи", "Sharp pinch when biting on one spot"),
      L("Eski plomba chetida qora chiziq ko'rinishi", "Тёмная граница вокруг старой пломбы", "Dark margin around an old filling"),
    ],
    causes: [
      L("Eski plomba tagida boshlangan yashirin karies", "Вторичный кариес под пломбой", "Secondary decay under an aging filling"),
      L("Emal yorilishi yoki milk bo'ynining ochilishi", "Клиновидный дефект или трещина эмали", "Enamel micro-crack or exposed neck"),
      L("Plomba yoki toj prikusda baland kelishi", "Перегрузка зуба из-за завышающей пломбы", "High spot on a recent filling or bite"),
    ],
    firstAid: [
      L("Og'riyotgan tishga issiq kompress yoki aspirin qo'ymang.", "Не прикладывайте тепло или таблетки на десну.", "Never apply heat or aspirin tablets to the tooth or gum."),
      L("Juda issiq va juda sovuq ichimliklarni aralashtirmang, sezuvchan tishlar uchun yumshoq cho'tka ishlating.", "Используйте мягкую щётку и избегайте резких перепадов температуры.", "Use a soft brush and avoid sudden hot-cold temperature swings."),
    ],
    urgentSigns: [
      L("Og'riq kechasi yotganda kuchayib, o'z-o'zidan uzoq davom etsa", "Самопроизвольная ночная и пульсирующая боль", "Spontaneous throbbing pain at night"),
      L("Milkda shish yoki harorat ko'tarilsa", "Отёк десны или повышение температуры", "Gum swelling or fever"),
    ],
    treatment: L(
      "Rentgen va lupa orqali tish sinchiklab tekshiriladi. Karies va eski sifatsiz plomba kofferdam ostida tozalanib, Yaponiya kompozitlari bilan germetik restavratsiya qilinadi; yorilish xavfi bo'lgan tish esa mustahkam sirkon toj bilan himoyalanadi.",
      "Под увеличением и по рентгену оценивается глубина поражения. Старая пломба и кариес убираются под коффердамом, затем зуб герметично восстанавливается японским композитом или защищается коронкой.",
      "X-rays and loupe inspection pinpoint the exact issue. Old failing material is removed under rubber dam isolation and sealed cleanly with Japanese composites—or protected with a zirconia crown if cracked."
    ),
    faqs: [
      {
        question: L("Og'riq o'tib ketsa ham shifokorga borish kerakmi?", "Нужно ли к врачу, если зуб поболел и перестал?", "Should I come even if the toothache stops?"),
        answer: L(
          "Ha. Og'riq yo'qolishi ba'zan karies to'xtaganini emas, tish nervi zaiflashib yallig'lanish ildizga o'tayotganini bildiradi. Erta tekshiruv tishni saqlab qoladi.",
          "Да. Затихание боли не означает выздоровление — кариес продолжает разрушать зуб внутри. Ранний визит спасает зуб.",
          "Yes. Temporary relief does not heal a cavity or crack; early inspection prevents deeper nerve inflammation."
        ),
      },
    ],
  },
];

export const PROBLEMS_HUB = {
  title: L("Tish muammolari va yechimlar", "Проблемы с зубами и решения", "Dental concerns & solutions"),
  lead: L(
    "Sizni bezovta qilayotgan holatni tanlang: belgilari, sabablari va Toshkentda Dr. Abrorbek Usarov klinikasida qanday qulay yechim berilishini ko'ring.",
    "Выберите беспокоящую вас ситуацию: признаки, причины и как доктор Аброрбек Усаров в Ташкенте помогает решить её комфортно и надолго.",
    "Select a dental concern to explore symptoms, causes, and how Dr. Abrorbek Usarov resolves it comfortably in Tashkent."
  ),
  seoTitle: L(
    "Tish muammolari: qiyshiq tishlar, prikus, sinish, tojlar | Dr. Abrorbek Toshkent",
    "Проблемы с зубами: прикус, сколы, стираемость, коронки | Dr. Abrorbek Ташкент",
    "Dental concerns: crooked teeth, bite, chipped teeth & crowns | Dr. Abrorbek Tashkent"
  ),
  description: L(
    "Qiyshiq tishlar, noto'g'ri prikus, tishlar orasidagi bo'shliq, tish sinishi, tish yeyilishi, sezuvchanlik, yo'qolgan tish va eski toj muammolari bo'yicha mutaxassis maslahati Toshkentda.",
    "Решения при скученности зубов, неправильном прикусе, сколах, стираемости, чувствительности, отсутствии зубов и старых коронках в Ташкенте.",
    "Clinical guidance in Tashkent for crooked teeth, bite issues, gaps, broken teeth, wear, sensitivity, missing teeth, and aging crowns."
  ),
  keywords: L(
    "qiyshiq tishlar Toshkent, prikus, tish sindi, diastema, tish yeyilishi, tish sezuvchanligi, yo'qolgan tish, eski toj, Dr. Abrorbek Usarov",
    "кривые зубы Ташкент, прикус, скол зуба, диастема, стираемость зубов, чувствительность зубов, отсутствие зуба, старые коронки",
    "crooked teeth Tashkent, bite correction, chipped tooth, tooth wear, tooth sensitivity, missing tooth, zirconia crown"
  ),
};

export const getProblemBySlug = (slug) => PROBLEMS.find((p) => p.slug === slug) || null;
