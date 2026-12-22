import { useId, useState } from "react";
import { CLINIC_FAQS } from "../constants/faq";
import { useLanguage } from "../context/LanguageContext";
import { ChevronDownIcon } from "./MedicalIcons";

export const FaqAccordion = ({ items = CLINIC_FAQS, title }) => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();
  const headingId = `${baseId}-heading`;

  return (
    <section aria-labelledby={headingId} className="bg-surface-mist py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <span className="section-kicker">
          {t({ uz: "Savol va javoblar", ru: "Вопросы и ответы", en: "FAQ" })}
        </span>
        <h2 id={headingId} className="section-title">
          {title || t({ uz: "Ko'p beriladigan savollar", ru: "Частые вопросы", en: "Frequently asked questions" })}
        </h2>

        <div className="aura-card mt-8 divide-y divide-brand-steel/12 px-5 sm:px-7">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${baseId}-panel-${idx}`;
            const buttonId = `${baseId}-btn-${idx}`;
            return (
              <div key={item.id || idx}>
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brand-tealDeep"
                  >
                    <span className="font-display text-base font-bold text-brand-deep sm:text-[1.05rem]">{t(item.question)}</span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-brand-tealDeep transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                  <p className="pb-5 text-[0.97rem] leading-relaxed text-brand-steel">{t(item.answer)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
