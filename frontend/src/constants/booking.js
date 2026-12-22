export const BOOKING_CITIES = [
  { id: "tashkent", label: { uz: "Toshkent, Farhod ko'chasi (Chilonzor / Uchtepa)", ru: "Ташкент, ул. Фархадская (Чиланзар / Учтепа)", en: "Farkhad street, Tashkent (Chilonzor / Uchtepa)" } },
];

export const BOOKING_UI = {
  title: { uz: "Dr. Abrorbek Usarov qabuliga yozilish", ru: "Запись к доктору Аброрбеку Усарову", en: "Book with Dr. Abrorbek Usarov" },
  subtitle: {
    uz: "Toshkent shahridagi qabul uchun yo'nalish, kun va qulay vaqtni tanlang. Aniq klinika manzili bog'langanimizda yuboriladi.",
    ru: "Выберите направление, день и удобное время приёма в Ташкенте. Точный адрес клиники сообщим при подтверждении записи.",
    en: "Choose your treatment, preferred day, and time slot in Tashkent. We will confirm your visit and send the exact clinic location.",
  },
  handoffSubtitle: {
    uz: "Xizmat, kun va vaqtni tanlab so‘rov tayyorlang — Toshkentdagi qabul manzili va vaqti Telegram (@Aura_smile_uz) yoki telefon orqali tasdiqlanadi.",
    ru: "Выберите услугу, день и время — отправьте заявку в Telegram (@Aura_smile_uz) или позвоните для уточнения адреса в Ташкенте.",
    en: "Select treatment, date and time to prepare your request — confirm via Telegram (@Aura_smile_uz) or phone for exact Tashkent directions.",
  },
  loading: {
    uz: "Bo'sh vaqtlar yuklanmoqda…",
    ru: "Загружаем свободное время…",
    en: "Loading available slots…",
  },
  fields: {
    city: { uz: "Qabul shahri", ru: "Город приёма", en: "City" },
    service: { uz: "Xizmat turi", ru: "Направление", en: "Treatment" },
    date: { uz: "Kun", ru: "День", en: "Day" },
    time: { uz: "Vaqt", ru: "Время", en: "Time" },
    details: { uz: "Bemor ma'lumotlari", ru: "Данные пациента", en: "Patient details" },
    name: { uz: "Ism va familiya", ru: "Имя и фамилия", en: "Full name" },
    phone: { uz: "Telefon raqami", ru: "Номер телефона", en: "Phone number" },
    dob: { uz: "Tug'ilgan sana", ru: "Дата рождения", en: "Date of birth" },
    note: {
      uz: "Shikoyat yoki izoh (ixtiyoriy)",
      ru: "Жалоба или пожелание (необязательно)",
      en: "Symptoms or note (optional)",
    },
  },
  placeholders: {
    name: { uz: "Azizbek Karimov", ru: "Азизбек Каримов", en: "Azizbek Karimov" },
    note: {
      uz: "Masalan: elayner yoki vinir bo'yicha maslahat kerak",
      ru: "Например: консультация по элайнерам или винирам",
      en: "For example: consultation about aligners or veneers",
    },
  },
  moreDays: { uz: "Keyingi kunlarni ko'rsatish", ru: "Показать ещё дни", en: "Show more days" },
  chosen: { uz: "Tanlangan vaqt", ru: "Выбранное время", en: "Selected slot" },
  notChosen: { uz: "Vaqt hali tanlanmagan", ru: "Время ещё не выбрано", en: "No time chosen yet" },
  submit: { uz: "Qabulga yozilish", ru: "Записаться на приём", en: "Confirm booking" },
  submitHandoff: { uz: "Qabulga so'rov tayyorlash", ru: "Сформировать заявку", en: "Prepare appointment request" },
  submitting: { uz: "Yuborilmoqda…", ru: "Отправляем…", en: "Sending…" },
  privacy: {
    uz: "Ma'lumotlaringiz faqat Dr. Abrorbek Usarov qabulini kelishish uchun ishlatiladi.",
    ru: "Данные используются только для согласования записи к доктору Аброрбеку Усарову.",
    en: "Your details are used solely to schedule your visit with Dr. Abrorbek Usarov.",
  },
  urgent: {
    uz: "Tezkor savol yoki Toshkentdagi qabul manzilini aniqlash uchun qo'ng'iroq qiling:",
    ru: "Для уточнения адреса и расписания в Ташкенте позвоните по номеру:",
    en: "To check open slots or exact directions in Tashkent, call:",
  },
  sent: {
    title: {
      uz: "So'rovingiz muvaffaqiyatli yuborildi",
      ru: "Ваша заявка отправлена",
      en: "Your appointment request was sent",
    },
    text: {
      uz: "Shifokor yordamchisi qo'ng'iroq qilib, tanlangan shaharda qabul vaqtini tasdiqlaydi.",
      ru: "Координатор перезвонит и подтвердит время приёма в выбранном городе.",
      en: "Our coordinator will call to confirm your time in your chosen city.",
    },
    telegram: {
      uz: "Telegramda bog'lanish (@Aura_smile_uz)",
      ru: "Написать в Telegram (@Aura_smile_uz)",
      en: "Message on Telegram (@Aura_smile_uz)",
    },
    again: { uz: "Yana bir kishini yozish", ru: "Записать ещё одного пациента", en: "Book another visit" },
  },
  handoff: {
    title: {
      uz: "So'rovingiz tayyor — Telegram orqali yuboring",
      ru: "Заявка готова — подтвердите в Telegram",
      en: "Request prepared — confirm via Telegram",
    },
    text: {
      uz: "Tayyor so‘rov matnini nusxalab Telegram (@Aura_smile_uz) ga yuboring yoki +998 (97) 646-93-03 raqamiga qo‘ng‘iroq qiling.",
      ru: "Скопируйте текст заявки в Telegram (@Aura_smile_uz) или позвоните по номеру +998 (97) 646-93-03.",
      en: "Copy your prepared request to Telegram (@Aura_smile_uz) or call +998 (97) 646-93-03 directly.",
    },
    copyBtn: { uz: "Matnni nusxalash", ru: "Скопировать текст", en: "Copy summary" },
    copiedBtn: { uz: "Nusxalandi!", ru: "Скопировано!", en: "Copied!" },
    telegramBtn: { uz: "Telegramga o'tish (@Aura_smile_uz)", ru: "Открыть Telegram (@Aura_smile_uz)", en: "Open Telegram (@Aura_smile_uz)" },
  },
  undelivered: {
    uz: "So'rovni yuborishda xatolik bo'ldi. Iltimos, qo'ng'iroq qiling:",
    ru: "Не удалось отправить заявку автоматически. Позвоните по номеру:",
    en: "Could not send automatically. Please call directly:",
  },
  errors: {
    name: { uz: "Ism va familiyani yozing.", ru: "Укажите имя и фамилию.", en: "Enter the patient's full name." },
    phone: {
      uz: "Raqamni to'liq yozing: +998 (XX) XXX-XX-XX.",
      ru: "Введите номер полностью: +998 (XX) XXX-XX-XX.",
      en: "Enter the full number: +998 (XX) XXX-XX-XX.",
    },
    dob: {
      required: { uz: "Tug'ilgan sanani yozing.", ru: "Укажите дату рождения.", en: "Enter the date of birth." },
      incomplete: {
        uz: "Sanani to'liq yozing, masalan 05.04.1990.",
        ru: "Введите дату полностью, например 05.04.1990.",
        en: "Enter the full date, for example 05.04.1990.",
      },
      invalid: {
        uz: "Bunday sana yo'q. Kun, oy va yilni tekshiring.",
        ru: "Такой даты нет. Проверьте день, месяц и год.",
        en: "That date doesn't exist. Check day, month and year.",
      },
      future: {
        uz: "Bu sana hali kelmagan. Yilni tekshiring.",
        ru: "Эта дата ещё не наступила. Проверьте год.",
        en: "That date is in the future. Check the year.",
      },
    },
    time: { uz: "Vaqtni tanlang.", ru: "Выберите время.", en: "Choose a time." },
    taken: {
      uz: "Bu vaqt hozirgina band bo'ldi. Boshqa vaqtni tanlang.",
      ru: "Это время уже занято. Выберите другое.",
      en: "That slot was just taken. Please pick another.",
    },
  },
};
