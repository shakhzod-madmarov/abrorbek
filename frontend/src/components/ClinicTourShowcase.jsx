import { useId } from "react";
import { Link } from "react-router-dom";
import { CLINIC_ROOMS } from "../constants/clinicRooms";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

const RoomPhoto = ({ room, sizes, className, imageClassName }) => {
  const { t } = useLanguage();
  return (
    <figure className={`m-0 ${className}`}>
      <img
        src={room.image}
        srcSet={room.srcSet}
        sizes={sizes}
        width={room.width}
        height={room.height}
        alt={t(room.desc)}
        loading="lazy"
        decoding="async"
        className={`w-full rounded-2xl object-cover ${imageClassName}`}
      />
    </figure>
  );
};

export const ClinicTourShowcase = () => {
  const { lang, t } = useLanguage();
  const headingId = useId();
  const [reception, ...rooms] = CLINIC_ROOMS;

  return (
    <section aria-labelledby={headingId} className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <span className="section-kicker">
              {t({ uz: "Klinik muhit", ru: "Клиника", en: "Clinic spaces" })}
            </span>
            <h2 id={headingId} className="section-title">
              {t({ uz: "Aura Smile klinikasi muhiti", ru: "Кабинеты клиники Aura Smile", en: "Aura Smile treatment suites" })}
            </h2>
          </div>
          <Link to={localizePath("/galereya", lang)} className="link-action">
            {t({ uz: "Galereyani ochish", ru: "Открыть галерею", en: "Open gallery" })}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <RoomPhoto
            room={reception}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="flex flex-col"
            imageClassName="aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1"
          />
          <div className="grid grid-cols-2 gap-5">
            {rooms.slice(0, 4).map((room) => (
              <RoomPhoto
                key={room.id}
                room={room}
                sizes="(min-width: 1024px) 290px, 50vw"
                className=""
                imageClassName="aspect-[4/3]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
