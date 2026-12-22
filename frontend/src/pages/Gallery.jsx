import { useId, useState } from "react";
import { CertificatesSection } from "../components/CertificatesSection";
import { FilterPills } from "../components/FilterPills";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { PageHeader } from "../components/PageHeader";
import { PosterLightboxModal } from "../components/PosterLightboxModal";
import { Seo } from "../components/Seo";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { CLINIC_ROOMS } from "../constants/clinicRooms";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Gallery = () => {
  const { lang, t } = useLanguage();
  const [tab, setTab] = useState("clinic");
  const [selected, setSelected] = useState(null);
  const gridHeadingId = useId();

  const meta = getSeoMeta("/galereya", lang);
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/galereya")), path: "/galereya" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/galereya",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  const tabs = [
    { id: "clinic", label: t({ uz: "Aura Smile xonalari", ru: "Кабинеты клиники", en: "Treatment suites" }) },
    { id: "video", label: t({ uz: "Ish jarayonidan video", ru: "Видео работы", en: "Clinical video" }) },
  ];

  const items = CLINIC_ROOMS.map((room) => ({
    key: room.id,
    src: room.image,
    srcSet: room.srcSet,
    width: room.width,
    height: room.height,
    title: t(room.title),
    alt: t(room.desc),
  }));

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/galereya"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Galereya va sertifikatlar", ru: "Галерея и сертификаты", en: "Gallery & certificates" })}
        lead={t({
          uz: "Aura Smile klinikasi kabinetlari, ish jarayonidan video hamda Dr. Abrorbek Usarov sertifikatlari.",
          ru: "Кабинеты Aura Smile, видео приёма и официальные сертификаты доктора Аброрбека Усарова.",
          en: "Aura Smile treatment suites, clinical workflow video, and Dr. Abrorbek Usarov's official certificates.",
        })}
      />

      <section aria-labelledby={gridHeadingId} className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id={gridHeadingId} className="sr-only">
            {tabs.find((option) => option.id === tab).label}
          </h2>
          <FilterPills label={t(A11Y_LABELS.galleryViewTabs)} options={tabs} value={tab} onChange={setTab} />

          {tab === "clinic" ? (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {items.map((item, index) => {
                const spanClass =
                  index === 0 ? "col-span-2 lg:row-span-2" : index >= 5 ? "lg:col-span-2" : "";
                const ratioClass = index >= 5 ? "aspect-[4/3] lg:aspect-[16/10] object-[50%_38%]" : "aspect-[4/3]";
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelected(item)}
                    className={`text-left ${spanClass}`}
                  >
                    <img
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes={
                        index === 0
                          ? "(min-width: 1024px) 48vw, 96vw"
                          : index >= 5
                            ? "(min-width: 1024px) 48vw, 46vw"
                            : "(min-width: 1024px) 23vw, 46vw"
                      }
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className={`block h-full w-full rounded-2xl bg-surface-mist object-cover ${ratioClass}`}
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 flex justify-center">
              <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-brand-steel/25 bg-brand-deep shadow-card">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/dr_abrorbek_video_poster.webp"
                  src="/dr_abrorbek_clinical.mp4"
                  aria-label={t({ uz: "Dr. Abrorbek Usarov ish jarayonidan video", ru: "Видео работы доктора Аброрбека Усарова", en: "Dr. Abrorbek Usarov clinical workflow video" })}
                  className="aspect-[9/16] w-full bg-black"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <PosterLightboxModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ""}
        src={selected?.src}
        alt={selected?.alt}
      />

      <CertificatesSection className="border-t border-brand-steel/15 bg-surface-mist" />
      <InlineBookingSection />
    </>
  );
};
