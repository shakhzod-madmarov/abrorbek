import { useId } from "react";
import { CertificatesSection } from "../components/CertificatesSection";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { GraduationCapIcon } from "../components/MedicalIcons";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { DOCTOR } from "../constants/doctor";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const AboutDoctor = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/shifokor", lang);
  const standardsHeadingId = useId();
  const equipmentHeadingId = useId();

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/shifokor")), path: "/shifokor" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/shifokor",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/shifokor"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={DOCTOR.fullName}
        lead={t(DOCTOR.bio)}
      />

      <section aria-labelledby={standardsHeadingId} className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <img
              src={DOCTOR.photo.src}
              srcSet={DOCTOR.photo.srcSet}
              sizes="(min-width: 1024px) 460px, 100vw"
              width={DOCTOR.photo.width}
              height={DOCTOR.photo.height}
              alt={`${DOCTOR.fullName} — ${t(DOCTOR.role)}`}
              decoding="async"
              className="aspect-[4/5] w-full rounded-2xl border border-brand-steel/20 object-cover object-top"
            />
            <div className="mt-5 space-y-3 rounded-2xl border border-brand-steel/20 bg-surface-mist p-5">
              <h2 className="font-display text-lg font-bold text-brand-deep">
                {t({ uz: "Ta'lim va ilmiy daraja", ru: "Образование", en: "Education & credentials" })}
              </h2>
              <ul className="space-y-3 text-sm text-brand-steel">
                {DOCTOR.education.map((edu) => (
                  <li key={edu.institution.en} className="flex items-start gap-2.5">
                    <GraduationCapIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-tealDeep" />
                    <span>
                      <strong className="block text-brand-deep">{t(edu.institution)}</strong>
                      {t(edu.degree)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-8 rounded-2xl border border-brand-teal/35 bg-brand-deep p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                {t({ uz: "Klinik tamoyil • Toshkent", ru: "Принцип работы • Ташкент", en: "Clinical philosophy • Tashkent" })}
              </p>
              <p className="mt-2 font-display text-xl font-bold leading-snug text-white">
                {t(DOCTOR.tagline)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD9E6]">
                {t({
                  uz: "Toshkent shahrida zamonaviy Yevropa va Yaponiya mahsulotlari hamda standartlari asosida funksional va estetik xizmatlar: breket, elayner, metallokeramika, sirkon, vinir, implant hamda restavratsiya.",
                  ru: "Приём в Ташкенте с использованием современных европейских и японских материалов и протоколов: брекеты, элайнеры, металлокерамика и цирконий, виниры, импланты и реставрация зубов.",
                  en: "Providing dental care in Tashkent using modern European & Japanese standards: braces, aligners, metal-ceramic & zirconia crowns, veneers, implants, and tooth restorations.",
                })}
              </p>
              <p className="mt-3 border-t border-brand-steel/40 pt-3 text-xs leading-relaxed text-brand-tealLight">
                <strong className="text-white">
                  {t({ uz: "Toshkent tumanlari bo'yicha qabul:", ru: "Приём пациентов из районов Ташкента:", en: "Serving Tashkent districts:" })}
                </strong>{" "}
                {(DOCTOR.tashkentDistrictsLocalized[lang] || DOCTOR.tashkentDistricts).join(" • ")}
              </p>
            </div>

            <h2 id={standardsHeadingId} className="section-title">
              {t({ uz: "Ish yondashuvi va standartlar", ru: "Подход к лечению", en: "Standards of care" })}
            </h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-relaxed text-brand-deep marker:text-brand-tealDeep">
              {(DOCTOR.features[lang] || DOCTOR.features.uz).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby={equipmentHeadingId} className="border-t border-brand-steel/15 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={equipmentHeadingId} className="section-title">
            {t({ uz: "Texnologiya va klinik usullar", ru: "Технологии и методы", en: "Technology & clinical methods" })}
          </h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTOR.technologies.map((tech) => (
              <div key={tech.name.en} className="border-t-2 border-brand-teal pt-4">
                <dt className="font-display text-lg font-bold text-brand-deep">{t(tech.name)}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-brand-steel">{t(tech.detail)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CertificatesSection />
      <ClinicTourShowcase />
      <InlineBookingSection />
    </>
  );
};
