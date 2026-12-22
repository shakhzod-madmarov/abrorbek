import { useId } from "react";
import { DOCTOR } from "../constants/doctor";
import { useLanguage } from "../context/LanguageContext";
import { LazyYandexMap } from "./LazyYandexMap";

const LABELS = {
  title: { uz: "Qabul manzili — Toshkent, Farhod ko'chasi", ru: "Адрес приёма — Ташкент, ул. Фархадская", en: "Practice location — Farkhad street, Tashkent" },
  tashkent: { uz: "Manzil va hudud", ru: "Адрес и ориентир", en: "Street & area" },
  districts: { uz: "Qulay qatnov hududlari", ru: "Удобный приём из районов", en: "Serving all Tashkent districts" },
  hours: { uz: "Ish tartibi", ru: "График приёма", en: "Hours" },
  yandexMap: { uz: "Farhod ko'chasi (Yandex Xarita)", ru: "Ул. Фархадская на Яндекс Картах", en: "Farkhad St on Yandex Maps" },
  googleMap: { uz: "Google Maps", ru: "Google Maps", en: "Google Maps" },
};

const Row = ({ label, children }) => (
  <div>
    <dt className="text-sm text-brand-steel">{label}</dt>
    <dd className="mt-0.5 text-base font-semibold text-brand-deep [text-wrap:balance]">{children}</dd>
  </div>
);

export const ClinicLocationMap = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const districts = DOCTOR.tashkentDistrictsLocalized[lang] || DOCTOR.tashkentDistricts;

  return (
    <section id="manzil" aria-labelledby={headingId} className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id={headingId} className="section-title">
          {t(LABELS.title)}
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          <div>
            <address className="not-italic">
              <dl className="space-y-5">
                <Row label={t(LABELS.tashkent)}>{t(DOCTOR.cities[0].detail)}</Row>
                <Row label={t(LABELS.districts)}>
                  <span className="text-sm font-medium leading-relaxed text-brand-steel">
                    {districts.join(", ")}
                  </span>
                </Row>
                <Row label={t(LABELS.hours)}>
                  <time dateTime="Mo-Sa 09:00-20:00">{t(DOCTOR.hours.schedule)}</time>
                </Row>
              </dl>
            </address>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={DOCTOR.maps.yandexCityUrl} target="_blank" rel="noopener noreferrer" className="btn-aura-primary">
                {t(LABELS.yandexMap)}
              </a>
              <a href={DOCTOR.maps.googleMapsCityUrl} target="_blank" rel="noopener noreferrer" className="link-action">
                {t(LABELS.googleMap)}
              </a>
            </div>
          </div>

          <div className="h-[320px] overflow-hidden rounded-2xl border border-brand-steel/25 sm:h-[420px] lg:col-span-2">
            <LazyYandexMap />
          </div>
        </div>
      </div>
    </section>
  );
};
