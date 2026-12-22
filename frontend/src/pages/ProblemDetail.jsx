import { useId } from "react";
import { Link, useParams } from "react-router-dom";
import { BreadcrumbNav } from "../components/BreadcrumbNav";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PhoneIcon } from "../components/MedicalIcons";
import { Seo } from "../components/Seo";
import { DOCTOR } from "../constants/doctor";
import { navLabel, UI_COPY } from "../constants/nav";
import { getProblemBySlug, PROBLEMS, PROBLEMS_HUB } from "../constants/problems";
import { getServiceBySlug } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";
import { NotFound } from "./NotFound";

const PHONE = DOCTOR.phones[0];

const COPY = {
  signs: { uz: "Belgilari", ru: "Признаки", en: "Signs" },
  causes: { uz: "Sabablari", ru: "Причины", en: "Common causes" },
  firstAid: { uz: "Ko'rikgacha maslahat", ru: "Рекомендации до приёма", en: "Guidance before your visit" },
  firstAidNote: {
    uz: "Aniq tashxis va qulay yechim ko'rikda rentgen asosida belgilanadi.",
    ru: "Точный диагноз и оптимальный план подбираются на осмотре со снимком.",
    en: "An accurate diagnosis and tailored plan are set after clinical examination.",
  },
  urgent: { uz: "Diqqat qiling, agar:", ru: "Обратите внимание, если:", en: "Pay attention if:" },
  urgentCall: {
    uz: "Maslahat va qabulga yozilish uchun qo'ng'iroq qiling:",
    ru: "Позвоните для консультации и записи:",
    en: "Call to book an evaluation:",
  },
  treatment: { uz: "Dr. Abrorbek Usarov qanday yechim beradi", ru: "Решение в клинике доктора Аброрбека Усарова", en: "How Dr. Abrorbek Usarov treats it" },
  aboutService: { uz: "Xizmat haqida batafsil", ru: "Подробнее об услуге", en: "More about the treatment" },
  others: { uz: "Boshqa tish muammolari", ru: "Другие проблемы с зубами", en: "Other dental concerns" },
};

export const ProblemDetail = () => {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const headingId = useId();
  const signsId = useId();
  const aidId = useId();
  const treatId = useId();
  const othersId = useId();

  const problem = getProblemBySlug(slug);
  if (!problem) return <NotFound />;

  const service = getServiceBySlug(problem.serviceSlug);
  const pathname = `/tish-muammolari/${problem.slug}`;
  const meta = { title: t(problem.seoTitle), description: t(problem.description), keywords: t(problem.keywords) };
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(PROBLEMS_HUB.title), path: "/tish-muammolari" },
    { name: t(problem.title), path: pathname },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname,
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
    faqs: problem.faqs,
    condition: { ...problem, serviceTitle: t(service.title) },
  });

  const callButton = (
    <a href={PHONE.href} className="btn-aura-secondary inline-flex items-center gap-2 text-base">
      <PhoneIcon className="h-5 w-5 text-brand-tealDeep" />
      <span>{PHONE.display}</span>
    </a>
  );
  const bookButton = (
    <button
      type="button"
      onClick={() => openBooking({ serviceId: problem.bookingId, source: "problem" })}
      className="btn-aura-primary text-base"
    >
      {t(UI_COPY.nav.bookBtn)}
    </button>
  );

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname={pathname}
        lang={lang}
        jsonLd={jsonLd}
      />

      <section aria-labelledby={headingId} className="bg-surface-mist py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <BreadcrumbNav items={breadcrumbs} />
          <h1 id={headingId} className="page-title">
            {t(problem.heading || problem.title)}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-steel sm:text-lg">{t(problem.intro)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {bookButton}
            {callButton}
          </div>
        </div>
      </section>

      <section aria-labelledby={signsId} className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-4xl gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <h2 id={signsId} className="section-title">
              {t(COPY.signs)}
            </h2>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-brand-deep marker:text-brand-tealDeep">
              {problem.signs.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">{t(COPY.causes)}</h2>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-brand-deep marker:text-brand-tealDeep">
              {problem.causes.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby={aidId} className="border-t border-brand-steel/15 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-4xl gap-8 px-4 sm:px-6 md:grid-cols-5">
          <div className="md:col-span-3">
            <h2 id={aidId} className="section-title">
              {t(COPY.firstAid)}
            </h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-relaxed text-brand-deep marker:font-bold marker:text-brand-tealDeep">
              {problem.firstAid.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-brand-steel">{t(COPY.firstAidNote)}</p>
          </div>
          <aside className="rounded-2xl border border-brand-steel/25 bg-surface-slate p-5 md:col-span-2" aria-label={t(COPY.urgent)}>
            <p className="font-display text-lg font-bold text-brand-deep">{t(COPY.urgent)}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-brand-deep marker:text-brand-tealDeep">
              {problem.urgentSigns.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-medium text-brand-steel">{t(COPY.urgentCall)}</p>
            <a href={PHONE.href} className="mt-1 inline-block whitespace-nowrap text-lg font-bold text-brand-tealDeep underline">
              {PHONE.display}
            </a>
          </aside>
        </div>
      </section>

      <section aria-labelledby={treatId} className="bg-surface-mist py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 id={treatId} className="section-title">
            {t(COPY.treatment)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-deep sm:text-lg">{t(problem.treatment)}</p>
          <Link to={localizePath(`/xizmatlar/${service.slug}`, lang)} className="link-action mt-4 inline-block">
            {t(COPY.aboutService)}: {t(service.title)}
          </Link>
        </div>
      </section>

      <FaqAccordion items={problem.faqs} />
      <InlineBookingSection defaultServiceId={problem.bookingId} />

      <section aria-labelledby={othersId} className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 id={othersId} className="section-title">
            {t(COPY.others)}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PROBLEMS.filter((p) => p.slug !== problem.slug).map((p) => (
              <li key={p.slug}>
                <Link
                  to={localizePath(`/tish-muammolari/${p.slug}`, lang)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-brand-steel/30 bg-white px-4 text-sm font-semibold text-brand-deep transition-colors hover:border-brand-navy"
                >
                  {t(p.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};
