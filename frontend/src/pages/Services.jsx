import { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { DiagnosticsAndWhiteningSection } from "../components/DiagnosticsAndWhiteningSection";
import { FilterPills } from "../components/FilterPills";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { ServiceCard } from "../components/ServiceCard";
import { SymptomIndex } from "../components/SymptomIndex";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { DOCTOR } from "../constants/doctor";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { SERVICE_CATEGORIES, SERVICES } from "../constants/services";
import { useLanguage } from "../context/LanguageContext";
import { localizePath, toCanonicalUrl } from "../utils/language";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Services = () => {
  const { lang, t } = useLanguage();
  const [category, setCategory] = useState("all");
  const gridHeadingId = useId();

  const meta = getSeoMeta("/xizmatlar", lang);
  const filtered = useMemo(
    () =>
      category === "all"
        ? SERVICES.filter((s) => !s.featuredGroup)
        : SERVICES.filter((s) => s.category === category),
    [category],
  );

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/xizmatlar")), path: "/xizmatlar" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/xizmatlar",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
    includeCatalog: true,
    itemList: SERVICES.map((service) => ({
      name: t(service.title),
      url: toCanonicalUrl(DOCTOR.siteUrl, `/xizmatlar/${service.slug}`, lang),
    })),
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/xizmatlar"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Toshkentda funksional va estetik stomatologiya xizmatlari", ru: "Стоматологические услуги в Ташкенте", en: "Dental treatments in Tashkent" })}
        lead={t(UI_COPY.sections.servicesSubtitle)}
      >
        <Link to={localizePath("/xizmatlar#narxlar", lang)} className="link-action mt-2">
          {t({ uz: "Davolash narxi va rejasi qanday belgilanadi?", ru: "Как формируется план и стоимость лечения?", en: "How treatment plans & costs are set" })}
        </Link>
      </PageHeader>

      <section aria-labelledby={gridHeadingId} className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={gridHeadingId} className="sr-only">
            {t(UI_COPY.sections.allServicesBtn)}
          </h2>
          <FilterPills
            label={t(A11Y_LABELS.serviceCategories)}
            options={SERVICE_CATEGORIES.map((cat) => ({ id: cat.id, label: t(cat.label) }))}
            value={category}
            onChange={setCategory}
          />
          <div className={`mt-8 grid gap-5 sm:grid-cols-2 ${filtered.length <= 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            {filtered.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} bookingSource="services-grid" />
            ))}
          </div>
        </div>
      </section>

      {category === "all" ? <DiagnosticsAndWhiteningSection /> : null}

      <section id="narxlar" aria-labelledby="pricing-heading" className="scroll-mt-20 bg-surface-mist py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="pricing-heading" className="section-title">
            {t({ uz: "Davolash rejasi va narx shaffofligi", ru: "Прозрачный план и стоимость лечения", en: "Transparent planning & pricing" })}
          </h2>
          <p className="section-lead">
            {t({
              uz: "Toshkentdagi qabullarda narx tishlar holati, rentgen tahlili hamda tanlangan Yevropa yoki Yaponiya material tizimiga bog'liq. Ko'rikdan so'ng sizga mos bir nechta qulay yechim va aniq narx oldindan tushuntiriladi.",
              ru: "На приёме в Ташкенте стоимость зависит от клинической ситуации, снимков и выбранной европейской или японской системы. После осмотра вы заранее получаете план и точную сумму.",
              en: "In Tashkent, pricing depends on exam findings, X-rays, and your chosen European or Japanese system. Upfront options and costs are provided after assessment.",
            })}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <Link className="link-action" to={localizePath("/qabul", lang)}>{t(UI_COPY.nav.bookBtn)}</Link>
            <Link className="link-action" to={localizePath("/aloqa", lang)}>{t(navLabel("/aloqa"))}</Link>
            <a className="link-action" href={DOCTOR.phones[0].href}>{DOCTOR.phones[0].display}</a>
          </div>
        </div>
      </section>

      <SymptomIndex className="border-t border-brand-steel/15 bg-white" />
      <InlineBookingSection />
    </>
  );
};
