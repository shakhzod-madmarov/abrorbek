import { Link } from "react-router-dom";
import { AURA_SMILE_CREST_PATH, BRAND_TEAL, BRAND_TILE_BG } from "../constants/brandMark";
import { useLanguage } from "../context/LanguageContext";
import { localizePath } from "../utils/language";

/** Clinic emblem and practitioner wordmark matching Aura Smile geometry in navy/teal palette. */
export const Logo = ({ variant = "light" }) => {
  const { lang } = useLanguage();
  const isDark = variant === "dark";

  const subLabel = {
    uz: "Ortoped • Ortodont • Toshkent",
    ru: "Ортопед • Ортодонт • Ташкент",
    en: "Prosthodontist • Orthodontist",
  }[lang];

  return (
    <Link
      to={localizePath("/", lang)}
      className="clinic-logo group inline-flex min-h-11 min-w-0 shrink-0 items-center gap-2 min-[380px]:gap-2.5 xl:gap-3"
      aria-label="Dr. Abrorbek Usarov"
    >
      <svg
        viewBox="6 6 88 88"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 transition-transform group-hover:scale-105 min-[380px]:h-9 min-[380px]:w-9 sm:h-10 sm:w-10 xl:h-11 xl:w-11"
      >
        <path
          fillRule="evenodd"
          d={AURA_SMILE_CREST_PATH}
          fill={isDark ? "#FFFFFF" : BRAND_TILE_BG}
        />
      </svg>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-sm font-bold tracking-[0.045em] min-[380px]:text-base sm:text-[1.18rem] xl:text-[1.3rem] ${
            isDark ? "text-white" : "text-brand-deep"
          }`}
        >
          DR. ABRORBEK
        </span>
        <span
          className={`mt-1 hidden whitespace-nowrap text-[11px] font-medium tracking-[0.015em] min-[420px]:block ${
            isDark ? "text-[#9CD9D7]" : "text-brand-steel"
          }`}
        >
          {subLabel}
        </span>
      </span>
    </Link>
  );
};
