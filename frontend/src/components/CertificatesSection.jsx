import { useId, useState } from "react";
import { DOCTOR } from "../constants/doctor";
import { useLanguage } from "../context/LanguageContext";
import { PosterLightboxModal } from "./PosterLightboxModal";

export const CertificatesSection = ({ className = "bg-surface-mist" }) => {
  const { t } = useLanguage();
  const headingId = useId();
  const [open, setOpen] = useState(null);

  if (DOCTOR.certificates.length === 0) return null;

  return (
    <section id="sertifikatlar" aria-labelledby={headingId} className={`scroll-mt-24 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="section-kicker">
          {t({ uz: "Malaka va litsenziyalar", ru: "Квалификация", en: "Credentials" })}
        </span>
        <h2 id={headingId} className="section-title">
          {t({ uz: "Sertifikatlar va malaka oshirish", ru: "Сертификаты и повышение квалификации", en: "Certificates & continuing education" })}
        </h2>
        <p className="section-lead">
          {t({
            uz: "Ortodontiya, vinirlar, toj preparatsiyasi va restavratsiya bo'yicha rasmiy kurslar.",
            ru: "Официальные курсы по ортодонтии, винирам, препарированию и реставрации.",
            en: "Verified clinical courses in orthodontics, veneers, crown preparation, and restoration.",
          })}
        </p>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOCTOR.certificates.map((c) => (
            <li key={c.slug}>
              <figure className="aura-card group flex h-full flex-col overflow-hidden hover:border-brand-tealDeep/45 hover:-translate-y-0.5 hover:shadow-md">
                <button
                  type="button"
                  onClick={() => setOpen(c)}
                  className="block overflow-hidden bg-surface-mist"
                  aria-label={`${t(c.title)} — ${t({ uz: "kattalashtirish", ru: "увеличить", en: "enlarge" })}`}
                >
                  <img
                    src={c.thumb}
                    width={640}
                    height={480}
                    alt={`${DOCTOR.name}: ${t(c.title)}, ${c.issuer}, ${c.year}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-tealDeep">
                    {c.issuer} • {c.year}
                  </span>
                  <p className="mt-1.5 text-base font-semibold leading-snug text-brand-deep">{t(c.title)}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <PosterLightboxModal
        isOpen={Boolean(open)}
        onClose={() => setOpen(null)}
        title={open ? `${DOCTOR.name} — ${t(open.title)}` : ""}
        src={open?.src}
        alt={open ? `${DOCTOR.name}: ${t(open.title)}, ${open.issuer}, ${open.year}` : ""}
      />
    </section>
  );
};
