import { useId } from "react";
import { useLanguage } from "../context/LanguageContext";

const GUIDES = [
  {
    id: "braces-aligners",
    title: { uz: "Breket va elaynerlar", ru: "Брекеты и элайнеры", en: "Braces & aligners" },
    points: {
      uz: [
        "Har ovqatdan keyin breket atrofini maxsus cho'tka va yorshik bilan tozalang; elaynerlarni esa iliq suvda yuving.",
        "Qattiq mahsulotlarni (yong'oq, qattiq olma) tishlab uzmasdan, maydalab iste'mol qiling.",
        "Belgilangan oylik ko'riklarga o'z vaqtida keling — bu muddatni qisqartiradi.",
      ],
      ru: [
        "Чистите зубы после еды ортодонтической щёткой и ёршиками; элайнеры промывайте прохладной водой.",
        "Твёрдую пищу нарезайте кусочками и не откусывайте передними зубами.",
        "Не пропускайте плановые визиты — от них зависит точность и срок лечения.",
      ],
      en: [
        "Brush carefully after meals around brackets; rinse clear aligners gently with cool water.",
        "Cut hard foods like apples or nuts into small pieces instead of biting directly.",
        "Keep scheduled monthly check-ups so alignment stays right on track.",
      ],
    },
  },
  {
    id: "veneers-crowns",
    title: { uz: "Vinir va sirkon tojlar", ru: "Виниры и циркониевые коронки", en: "Veneers & zirconia crowns" },
    points: {
      uz: [
        "Tishlarni kuniga 2 marta yumshoq cho'tka bilan tozalang va milk atrofini irrigator bilan parvarish qiling.",
        "Tishlar bilan yong'oq chaqish yoki qattiq narsa tishlashdan saqlaning.",
        "Har 6 oyda profilaktik ko'rik va professional chistkaga kelib turing.",
      ],
      ru: [
        "Чистите зубы мягкой щёткой 2 раза в день и используйте нить или ирригатор вдоль десны.",
        "Не раскусывайте орехи, лёд или твёрдые предметы.",
        "Приходите на профилактический осмотр и гигиену каждые 6 месяцев.",
      ],
      en: [
        "Brush twice daily with a soft brush and keep gum margins clean with floss or a water flosser.",
        "Avoid cracking nuts, ice, or hard objects with your teeth.",
        "Visit every 6 months for routine checks and professional hygiene.",
      ],
    },
  },
  {
    id: "implants-restoration",
    title: { uz: "Implant va restavratsiya", ru: "Импланты и реставрация", en: "Implants & restorations" },
    points: {
      uz: [
        "Implant va restavratsiya atrofidagi tishlar orasini kechqurun tish ipi yoki irrigator bilan tozalang.",
        "Restavratsiya jilosini uzoq saqlash uchun har 6 oyda silliqlash ko'rigidan o'ting.",
        "Chaynashda noqulaylik sezilsa, darhol murojaat qiling — prikus bir necha daqiqada moslanadi.",
      ],
      ru: [
        "Очищайте межзубные промежутки вокруг импланта и реставраций нитью или ирригатором каждый вечер.",
        "Для сохранения зеркального блеска композита проходите полировку каждые 6 месяцев.",
        "Если чувствуете дискомфорт при смыкании, сообщите — прикус корректируется за несколько минут.",
      ],
      en: [
        "Clean around implants and restored teeth every evening with floss or an oral irrigator.",
        "Schedule routine polishing every 6 months to maintain enamel-like luster.",
        "If your bite ever feels slightly high, reach out for a quick fine adjustment.",
      ],
    },
  },
];

export const PatientCareGuides = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="section-kicker">
          {t({ uz: "Tavsiyalar", ru: "Рекомендации", en: "Aftercare" })}
        </span>
        <h2 id={headingId} className="section-title">
          {t({ uz: "Davolashdan keyingi parvarish", ru: "Уход после лечения", en: "Care after treatment" })}
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <article key={guide.id} className="rounded-2xl border border-brand-steel/15 bg-surface-mist/50 p-6">
              <h3 className="font-display text-lg font-bold text-brand-deep">{t(guide.title)}</h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-brand-steel marker:text-brand-tealDeep">
                {(guide.points[lang] || guide.points.uz).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
