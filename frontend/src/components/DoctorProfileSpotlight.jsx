import { useId } from "react";
import { Link } from "react-router-dom";
import { DOCTOR } from "../constants/doctor";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { GraduationCapIcon } from "./MedicalIcons";

const APPROACH_ITEMS = [
  {
    id: "listening",
    title: { uz: "Har bir bemorni diqqat bilan tinglash", ru: "Внимание к каждому пациенту", en: "Listening carefully first" },
    desc: {
      uz: "Shoshilmasdan shikoyat va xohishlaringizni eshitib, tishingiz holatiga mos qulay, og'riqsiz va tushunarli yechim taklif qilamiz.",
      ru: "Без спешки выслушиваю жалобы и ожидания, чтобы предложить комфортное, безболезненное и понятное решение.",
      en: "Taking the time to understand your concerns and tailor comfortable, straightforward, painless solutions.",
    },
  },
  {
    id: "materials",
    title: { uz: "Yevropa va Yaponiya materiallari hamda standartlari", ru: "Материалы и стандарты Европы и Японии", en: "European & Japanese standards" },
    desc: {
      uz: "Funksional chaynash va tabiiy estetikani ta'minlaydigan zamonaviy Yevropa va Yaponiya sertifikatlangan tizimlaridan foydalanamiz.",
      ru: "Применяю современные сертифицированные материалы Европы и Японии для прочности, функции и естественной эстетики.",
      en: "Certified European and Japanese restorative, prosthetic, and orthodontic materials designed for durability and beauty.",
    },
  },
  {
    id: "education",
    title: { uz: "TDSI va EMU universiteti Magistr tayyorgarligi", ru: "ТГСИ и магистратура университета EMU", en: "TSDI & EMU Master's training" },
    desc: {
      uz: "8 yildan ortiq amaliy tajriba, oliy stomatologik ta'lim, magistratura va doimiy xalqaro malaka oshirish kurslari.",
      ru: "Более 8 лет клинического опыта, базовое высшее образование в ТГСИ, магистратура EMU и регулярное повышение квалификации.",
      en: "Over 8 years of hands-on clinical practice backed by Tashkent State Dental Institute, EMU Master's training, and accredited courses.",
    },
  },
  {
    id: "cities",
    title: { uz: "Toshkent shahrida qulay qabul", ru: "Удобный приём в Ташкенте", en: "Accessible Tashkent care" },
    desc: {
      uz: "Toshkent shahrining barcha tumanlaridan keluvchi bemorlar uchun qulay vaqtlar, oldindan rejalashtirish va doimiy aloqa.",
      ru: "Удобный график приёма в Ташкенте для жителей всех районов города, прозрачный план и поддержка врача.",
      en: "Convenient scheduling across Tashkent for patients from every district with continuous follow-up.",
    },
  },
];

export const DoctorProfileSpotlight = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-brand-steel/25 bg-brand-deep text-white shadow-card">
            <img
              src={DOCTOR.photo.src}
              srcSet={DOCTOR.photo.srcSet}
              sizes="(min-width: 1024px) 460px, calc(100vw - 32px)"
              width={DOCTOR.photo.width}
              height={DOCTOR.photo.height}
              alt={`${DOCTOR.fullName} — ${t(DOCTOR.role)}`}
              loading="lazy"
              decoding="async"
              className="aspect-[4/4] w-full object-cover object-top"
            />
            <div className="space-y-4 p-5 sm:p-6">
              <div>
                <h3 className="font-display text-xl font-bold text-white">{DOCTOR.fullName}</h3>
                <p className="mt-0.5 text-sm font-semibold text-brand-teal">{t(DOCTOR.role)}</p>
              </div>
              <ul className="space-y-2 border-t border-brand-steel/40 pt-4 text-sm text-[#D6E4F0]">
                {DOCTOR.education.map((edu) => (
                  <li key={edu.institution.en} className="flex items-start gap-2.5">
                    <GraduationCapIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                    <span>
                      <strong className="font-semibold text-white">{t(edu.institution)}</strong> — {t(edu.degree)}
                    </span>
                  </li>
                ))}
              </ul>
              <blockquote className="rounded-xl border border-brand-teal/25 bg-brand-navy p-3.5 text-sm italic leading-relaxed text-[#E3F3F3]">
                “{t(DOCTOR.quote)}”
              </blockquote>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="section-kicker">
            {t({ uz: "Klinik yondashuv", ru: "Подход врача", en: "Clinical philosophy" })}
          </span>
          <h2 id={headingId} className="section-title">
            {t({ uz: "Har bir bemor uchun aniq va qulay reja", ru: "Внимательный подход и ясный план лечения", en: "Thoughtful diagnostics & tailored care" })}
          </h2>
          <p className="section-lead">{t(DOCTOR.bio)}</p>

          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            {APPROACH_ITEMS.map((item) => (
              <div key={item.id} className="rounded-2xl border border-brand-steel/15 bg-surface-mist/60 p-5">
                <dt className="font-display text-base font-bold text-brand-deep">{t(item.title)}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-brand-steel">{t(item.desc)}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link to={localizePath("/shifokor", lang)} className="btn-aura-primary">
              {t({ uz: "Shifokor haqida batafsil", ru: "Подробнее о враче", en: "Full doctor profile" })}
            </Link>
            <Link to={localizePath("/galereya", lang)} className="btn-aura-secondary">
              {t({ uz: "Sertifikatlarni ko'rish", ru: "Смотреть сертификаты", en: "View certificates" })}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
