import { useId, useRef } from "react";
import { Link } from "react-router-dom";
import { CertificatesSection } from "../components/CertificatesSection";
import { ClinicTourShowcase } from "../components/ClinicTourShowcase";
import { DiagnosticsAndWhiteningSection } from "../components/DiagnosticsAndWhiteningSection";
import { DoctorProfileSpotlight } from "../components/DoctorProfileSpotlight";
import { FaqAccordion } from "../components/FaqAccordion";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { CloseIcon, MapPinIcon, PhoneIcon, PlayIcon } from "../components/MedicalIcons";
import { PatientCareGuides } from "../components/PatientCareGuides";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { SymptomIndex } from "../components/SymptomIndex";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { DOCTOR } from "../constants/doctor";
import { CLINIC_FAQS } from "../constants/faq";
import { UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICES } from "../constants/services";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Home = () => {
  const { lang, t } = useLanguage();
  const { openBooking } = useBooking();
  const meta = getSeoMeta("/", lang);
  const homeFaqs = CLINIC_FAQS.slice(0, 6);
  const heroStats = {
    uz: [
      { value: "8+", label: "Yillik tajriba", accent: "text-brand-teal" },
      { value: "EMU", label: "Magistr darajasi", accent: "text-white" },
      { value: String(SERVICES.length), label: "Xizmat yo'nalishi", accent: "text-brand-tealLight" },
    ],
    ru: [
      { value: "8+", label: "Лет опыта", accent: "text-brand-teal" },
      { value: "EMU", label: "Степень магистра", accent: "text-white" },
      { value: String(SERVICES.length), label: "Направлений", accent: "text-brand-tealLight" },
    ],
    en: [
      { value: "8+", label: "Years experience", accent: "text-brand-teal" },
      { value: "EMU", label: "Master's degree", accent: "text-white" },
      { value: String(SERVICES.length), label: "Treatment areas", accent: "text-brand-tealLight" },
    ],
  }[lang];
  const servicesHeadingId = useId();
  const dialogRef = useRef(null);
  const videoRef = useRef(null);

  const playVideo = () => {
    dialogRef.current.showModal();
    videoRef.current.play().catch(() => {
      // Native controls remain available if autoplay is blocked.
    });
  };

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/",
    pageTitle: meta.title,
    pageDescription: meta.description,
    faqs: homeFaqs,
    includeHeroVideo: true,
    includeCatalog: true,
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/"
        lang={lang}
        jsonLd={jsonLd}
      />

      <section className="clinic-hero" aria-labelledby="clinic-heading">
        <div className="hero-photo">
          <img
            src="/dr_abrorbek_video_poster.webp"
            alt={t({
              uz: "Dr. Abrorbek Usarov Toshkentda stomatologik lupa va kofferdam ostida davolash jarayonida",
              ru: "Доктор Аброрбек Усаров в Ташкенте во время лечения под бинокулярами и с коффердамом",
              en: "Dr. Abrorbek Usarov treating a patient under dental loupes and rubber dam isolation in Tashkent",
            })}
            width={720}
            height={1280}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_58%]"
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/dr_abrorbek_video_poster.webp"
            src="/dr_abrorbek_clinical.mp4"
            aria-hidden="true"
            className="hero-bg-video pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
          />
          <button
            type="button"
            onClick={playVideo}
            aria-haspopup="dialog"
            className="tour-play inline-flex min-h-12 items-center gap-3 rounded-full border border-brand-teal/55 px-4 text-sm font-bold text-white backdrop-blur-sm transition-colors"
          >
            <PlayIcon className="h-4 w-4 text-brand-teal" />
            <span>{t(UI_COPY.hero.tour)}</span>
            <span className="text-xs font-medium text-brand-tealLight">0:23</span>
          </button>
        </div>

        <div className="hero-inner mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="hero-copy">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-teal/40 bg-[#0B132B]/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#DDF6F5] sm:text-xs">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-brand-teal" />
                <span>{t(UI_COPY.hero.pill)}</span>
              </span>
              <Link
                to={localizePath("/aloqa", lang)}
                className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[#C5E0EA] hover:text-brand-teal hover:underline sm:text-sm"
              >
                <MapPinIcon className="h-4 w-4 shrink-0 text-brand-teal" />
                {t({ uz: "Toshkent, Farhod ko'chasi", ru: "Ташкент, ул. Фархадская", en: "Farkhad street, Tashkent" })}
              </Link>
            </div>

            <h1 id="clinic-heading" className="mt-3 font-display font-bold leading-[1.08] tracking-tight text-white">
              {t(UI_COPY.hero.titlePart1)}{" "}
              <span className="font-editorial block text-brand-teal">{t(UI_COPY.hero.titleHighlight)}</span>
              <span className="hero-subtitle mt-2.5 block font-display font-semibold tracking-normal text-[#DCE9F4]">
                {t(UI_COPY.hero.titlePart2)}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-[#CBD9E6] sm:mt-5 sm:text-[1.03rem]">
              {t(UI_COPY.hero.lead)}
            </p>

            <div className="hero-actions mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => openBooking({ source: "hero" })} className="btn-aura-teal min-h-[50px] px-6 text-sm">
                {t(UI_COPY.hero.ctaPrimary)}
                <span aria-hidden="true" className="text-lg">→</span>
              </button>
              <a
                href={DOCTOR.phones[0].href}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-brand-steel bg-brand-navy/75 px-5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-brand-teal hover:bg-brand-navy"
              >
                <PhoneIcon className="h-4 w-4 text-brand-teal" />
                {DOCTOR.phones[0].display}
              </a>
            </div>

            <div className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-5">
              {heroStats.map((st) => (
                <div key={st.label}>
                  <span className={`block font-display text-xl font-extrabold leading-none tabular-nums sm:text-2xl ${st.accent}`}>
                    {st.value}
                  </span>
                  <span className="mt-1.5 block text-xs font-medium leading-tight text-[#C7D7E8]">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <dialog
          ref={dialogRef}
          onClose={() => videoRef.current.pause()}
          aria-label={t(UI_COPY.hero.tour)}
          className="m-auto w-[94vw] max-w-md rounded-2xl border border-brand-steel bg-brand-deep text-white backdrop:bg-black/80"
        >
          <form method="dialog" className="flex items-center justify-between gap-3 px-4 py-2 font-bold">
            <span>{t(UI_COPY.hero.tour)}</span>
            <button type="submit" className="grid h-11 w-11 place-items-center rounded-full hover:bg-brand-navy" aria-label={t(A11Y_LABELS.close)}>
              <CloseIcon />
            </button>
          </form>
          <video
            ref={videoRef}
            controls
            playsInline
            preload="none"
            poster="/dr_abrorbek_video_poster.webp"
            src="/dr_abrorbek_clinical.mp4"
            aria-label={t(UI_COPY.hero.tour)}
            className="aspect-[9/16] max-h-[78dvh] w-full bg-black"
          />
        </dialog>
      </section>

      <nav
        aria-label={t({ uz: "Tezkor havolalar", ru: "Быстрые ссылки", en: "Quick links" })}
        className="border-b border-brand-steel/20 bg-surface-slate"
      >
        <ul className="mx-auto grid max-w-7xl grid-cols-2 px-3 py-2 sm:px-6 md:grid-cols-4 lg:px-8">
          {UI_COPY.hero.links.map(({ path, label }) => (
            <li key={path}>
              <Link
                to={localizePath(path, lang)}
                className="flex h-full min-h-14 items-center justify-between gap-2 rounded-lg px-2 text-[13px] font-bold text-brand-deep transition-colors hover:bg-white sm:px-4 sm:text-[15px]"
              >
                {t(label)}
                <span aria-hidden="true" className="text-lg font-medium text-brand-tealDeep">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <DoctorProfileSpotlight />

      <section aria-labelledby={servicesHeadingId} className="home-services bg-surface-mist py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <span className="section-kicker">{t(UI_COPY.sections.servicesKicker)}</span>
              <h2 id={servicesHeadingId} className="section-title">
                {t(UI_COPY.sections.servicesTitle)}
              </h2>
            </div>
            <Link to={localizePath("/xizmatlar", lang)} className="link-action">
              {t(UI_COPY.sections.allServicesBtn)}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.filter((svc) => !svc.featuredGroup).map((svc) => (
              <ServiceCard key={svc.slug} service={svc} bookingSource="home-card" />
            ))}
          </div>
        </div>
      </section>

      <div className="aura-cv-section">
        <DiagnosticsAndWhiteningSection />
      </div>

      <SymptomIndex className="aura-cv-section bg-surface-mist" />

      <div className="aura-cv-section">
        <CertificatesSection className="bg-white" />
      </div>

      <div className="aura-cv-section">
        <ClinicTourShowcase />
      </div>

      <InlineBookingSection />

      <div className="aura-cv-section">
        <PatientCareGuides />
      </div>

      <div className="aura-cv-section">
        <FaqAccordion items={homeFaqs} />
      </div>
    </>
  );
};
