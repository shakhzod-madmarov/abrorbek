import { useState } from "react";
import { DOCTOR } from "../constants/doctor";
import { UI_COPY } from "../constants/nav";
import { useLanguage } from "../context/LanguageContext";
import { MapPinIcon } from "./MedicalIcons";

export const LazyYandexMap = ({ heightClass = "h-full w-full", compact = false }) => {
  const { t } = useLanguage();
  const [shouldMount, setShouldMount] = useState(false);

  return (
    <div className={`relative isolate overflow-hidden ${heightClass}`}>
      {shouldMount ? (
        <iframe
          src={DOCTOR.maps.yandexWidgetSrc}
          title={t(UI_COPY.footer.mapFrameTitle)}
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen={!compact}
          loading="lazy"
          className="h-full w-full"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2.5 text-center ${
            compact ? "bg-brand-navy px-4 text-[#D0E2EC]" : "bg-surface-mist px-6 text-brand-deep"
          }`}
        >
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
              compact ? "bg-brand-deep text-brand-teal" : "bg-white text-brand-tealDeep shadow-card"
            }`}
          >
            <MapPinIcon className="h-5 w-5" />
          </span>
          <p className="font-display text-sm font-bold sm:text-base">{t(DOCTOR.addressParts.streetAddress)}</p>
          <p className={`max-w-xs text-xs leading-relaxed ${compact ? "text-[#A9BED3]" : "text-brand-steel"}`}>
            {t({
              uz: "Aniq klinika manzili tez orada qo'shiladi; yozilganda operator yuboradi.",
              ru: "Точный адрес клиники скоро появится на карте и отправляется при записи.",
              en: "Exact street pin will be updated soon and is shared directly when booking.",
            })}
          </p>
          <button
            type="button"
            onClick={() => setShouldMount(true)}
            className={`mt-1 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              compact
                ? "border-brand-teal/50 bg-brand-deep text-white hover:bg-brand-teal hover:text-brand-deep"
                : "border-brand-steel/30 bg-white text-brand-deep hover:bg-brand-navy hover:text-white"
            }`}
          >
            {t({ uz: "Toshkent xaritasini ochish", ru: "Открыть карту Ташкента", en: "Load Tashkent Map" })}
          </button>
        </div>
      )}
    </div>
  );
};
