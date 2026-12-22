import { useId } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

const SYMPTOMS = [
  { to: "/tish-muammolari/qiyshiq-tishlar", label: { uz: "Qiyshiq tishlarni tekislash", ru: "Кривые зубы", en: "Crooked teeth" } },
  { to: "/tish-muammolari/notogri-prikus", label: { uz: "Prikus noto'g'ri", ru: "Неправильный прикус", en: "Bite misalignment" } },
  { slug: "elaynerlar", label: { uz: "Ko'rinmas elayner kerak", ru: "Прозрачные элайнеры", en: "Invisible aligners" } },
  { slug: "breketlar", label: { uz: "Toshkentda breket qo'yish", ru: "Брекеты в Ташкенте", en: "Braces in Tashkent" } },
  { to: "/tish-muammolari/tishlar-orasida-boshliq", label: { uz: "Tishlar orasida bo'shliq", ru: "Щель между зубами", en: "Gaps between teeth" } },
  { slug: "vinirlar", label: { uz: "Estetik vinirlar", ru: "Керамические виниры", en: "Ceramic veneers" } },
  { to: "/tish-muammolari/tish-sindi", label: { uz: "Tish sindi yoki plomba tushdi", ru: "Откололся зуб / выпала пломба", en: "Chipped tooth / lost filling" } },
  { slug: "restavratsiya", label: { uz: "Tish restavratsiyasi", ru: "Реставрация зубов", en: "Tooth restoration" } },
  { to: "/tish-muammolari/eski-toj-qoraygan", label: { uz: "Eski toj cheti qoraygan", ru: "Потемнела десна у коронки", en: "Dark crown margin" } },
  { slug: "metalkeramika-sirkon", label: { uz: "Sirkon va metallokeramika toj", ru: "Циркониевые коронки", en: "Zirconia & ceramic crowns" } },
  { to: "/tish-muammolari/yoqolgan-tish", label: { uz: "Tish yo'q, implant kerak", ru: "Отсутствует зуб", en: "Missing tooth" } },
  { slug: "implantatsiya", label: { uz: "Implant ustiga toj qo'yish", ru: "Коронка на имплант", en: "Implant prosthetics" } },
  { to: "/tish-muammolari/tish-yeyilishi-va-jag-ogrigi", label: { uz: "Tish yeyilishi va jag' chirsillashi", ru: "Стираемость зубов и щёлканье челюсти", en: "Tooth wear & TMJ clicking" } },
  { to: "/tish-muammolari/tish-sezuvchanligi-va-ogrigi", label: { uz: "Sovuq-issiqqa sezuvchanlik", ru: "Боль от холодного или при накусывании", en: "Cold sensitivity & biting pain" } },
  { slug: "zoom-4-oqartirish", label: { uz: "Zoom 4 bilan tish oqartirish", ru: "Отбеливание зубов Zoom 4", en: "Zoom 4 teeth whitening" } },
  { slug: "zoom-4-oqartirish", label: { uz: "Sarg'aygan emal va qahva dog'lari", ru: "Пигментный налёт и потемнение эмали", en: "Yellowing enamel & coffee stains" } },
  { slug: "osstem-3d-rentgen", label: { uz: "OSSTEM 3D Rentgen (KT, TRG)", ru: "3D-рентген OSSTEM (КТ, ОПТГ, ТРГ)", en: "OSSTEM 3D CBCT & TRG X-ray" } },
  { slug: "osstem-3d-rentgen", label: { uz: "Aql tishi va ildiz kanali 3D surati", ru: "3D-снимок зубов мудрости и каналов", en: "3D wisdom tooth & root canal scan" } },
];

export const SymptomIndex = ({ className = "bg-white" }) => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <span className="section-kicker">
              {t({ uz: "Belgilar bo'yicha yo'l", ru: "Навигация по задачам", en: "Symptom guide" })}
            </span>
            <h2 id={headingId} className="section-title">
              {t({ uz: "Sizni nima bezovta qilyapti?", ru: "Какая у вас задача?", en: "What would you like to solve?" })}
            </h2>
            <p className="section-lead">
              {t({
                uz: "Holatni tanlang — qisqa tashxis belgilari va qulay yechim bilan tanishing.",
                ru: "Выберите ситуацию — узнайте о причинах, сроках и подходящем методе лечения.",
                en: "Select a concern to review symptoms and recommended treatment options.",
              })}
            </p>
          </div>
          <Link to={localizePath("/tish-muammolari", lang)} className="link-action">
            {t({ uz: "Barcha muammolar", ru: "Все решения", en: "All concerns" })}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SYMPTOMS.map((s) => (
            <li key={s.label.en}>
              <Link
                to={localizePath(s.to || `/xizmatlar/${s.slug}`, lang)}
                className="group flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-brand-steel/15 bg-white px-4 py-3 text-sm font-semibold text-brand-deep transition-all hover:border-brand-tealDeep/45 hover:bg-surface-mist/60"
              >
                <span>{t(s.label)}</span>
                <span aria-hidden="true" className="text-brand-tealDeep transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
