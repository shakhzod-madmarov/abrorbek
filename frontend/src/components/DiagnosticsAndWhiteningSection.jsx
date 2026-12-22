import { useId } from "react";
import { Link } from "react-router-dom";
import { ASSETS, treatmentSrcSet } from "../assets/assets";
import { UI_COPY } from "../constants/nav";
import { getServiceBySlug } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

const TECH_SPECS = {
  "osstem-3d-rentgen": {
    tag: { uz: "3D Diagnostika • Koreya", ru: "3D-диагностика • Корея", en: "3D Diagnostics • Korea" },
    highlights: {
      uz: ["10 soniyada tezkor skan va 50–80 mkm aniqlik", "3D KT + OPG + ortodontik TRG tasvir", "Past dozali rejim va MAR metall filtri"],
      ru: ["Быстрый скан (~10 сек) и точность 50–80 мкм", "3-в-1: 3D КТ + ОПТГ + ТРГ для брекетов", "Сниженная доза и фильтр MAR без бликов"],
      en: ["~10s scan at ultra-sharp 50–80 µm resolution", "3-in-1 unit: 3D CBCT, OPG & orthodontic TRG", "Low-dose protocol & Metal Artifact Reduction"],
    },
  },
  "zoom-4-oqartirish": {
    tag: { uz: "Estetik oqartirish", ru: "Эстетическое отбеливание", en: "Cold-LED Whitening" },
    highlights: {
      uz: ["Sovuq LED (400–505 nm) nervni qizdirmaydi", "1 tashrifda (45–60 daq) 4–8 tongacha natija", "LiquiDam milk himoyasi + ACP mineral gel"],
      ru: ["Холодный LED (400–505 нм) без перегрева пульпы", "Осветление на 4–8 тонов за 1 визит (45–60 мин)", "Защита дёсен LiquiDam и реминерализация ACP"],
      en: ["Cold 400–505 nm LED prevents pulp overheating", "Brightens 4–8 shades in one 45–60 min visit", "LiquiDam gum shield + soothing ACP enamel gel"],
    },
  },
};

export const DiagnosticsAndWhiteningSection = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const headingId = useId();
  const items = [
    getServiceBySlug("osstem-3d-rentgen"),
    getServiceBySlug("zoom-4-oqartirish"),
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="border-t border-brand-steel/15 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <span className="section-kicker">
              {t({ uz: "Zamonaviy uskunalar", ru: "Оснащение и диагностика", en: "Diagnostic & whitening suite" })}
            </span>
            <h2 id={headingId} className="section-title">
              {t({ uz: "OSSTEM 3D Rentgen va Zoom 4 Texnologiyasi", ru: "3D-диагностика OSSTEM и отбеливание Zoom 4", en: "OSSTEM 3D CBCT & Zoom 4 LED Technology" })}
            </h2>
            <p className="section-lead">
              {t({
                uz: "Aniq 3D diagnostika bilan xavfsiz davolash rejasi hamda emalga zarar bermaydigan sovuq LED oqartirish.",
                ru: "Точное планирование по 3D-снимкам OSSTEM и бережное осветление эмали холодным LED-светом Zoom 4.",
                en: "Precision 3D imaging before orthodontics or implants alongside cold-LED enamel brightening.",
              })}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {items.map((svc) => {
            const meta = TECH_SPECS[svc.slug];
            const detailPath = localizePath(`/xizmatlar/${svc.slug}`, lang);
            const bullets = meta.highlights[lang] || meta.highlights.uz;
            return (
              <article
                key={svc.slug}
                className="aura-card group grid overflow-hidden sm:grid-cols-5"
              >
                <Link to={detailPath} className="block overflow-hidden bg-surface-mist sm:col-span-2">
                  <img
                    src={ASSETS.treatments[svc.imageKey]}
                    srcSet={treatmentSrcSet(svc.imageKey)}
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 40vw, calc(100vw - 32px)"
                    alt={t(svc.imageAlt)}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:aspect-auto"
                  />
                </Link>
                <div className="flex flex-col p-6 sm:col-span-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-tealDeep">
                    {t(meta.tag)}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-brand-deep">
                    <Link to={detailPath} className="transition-colors hover:text-brand-tealDeep">
                      {t(svc.title)}
                    </Link>
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-brand-steel">
                    {bullets.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-tealDeep" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-brand-steel/12 pt-4">
                    <Link to={detailPath} className="link-action">
                      {t(UI_COPY.sections.detailsBtn)}
                      <span aria-hidden="true">→</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => openBooking({ serviceId: svc.bookingId, source: "home-equipment" })}
                      className="link-action !font-bold !text-brand-navy hover:!text-brand-tealDeep"
                    >
                      {t(UI_COPY.nav.bookBtn)}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
