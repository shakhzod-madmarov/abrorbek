import { Link, useLocation } from "react-router-dom";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { DOCTOR } from "../constants/doctor";
import { UI_COPY } from "../constants/nav";
import { SERVICES } from "../constants/services";
import { useLanguage } from "../context/LanguageContext";
import { localizePath, stripLangPrefix } from "../utils/language";
import { LazyYandexMap } from "./LazyYandexMap";
import { Logo } from "./Logo";
import { ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "./MedicalIcons";

export const Footer = () => {
  const { lang, t } = useLanguage();
  const { pathname } = useLocation();
  const cleanRoute = stripLangPrefix(pathname);
  const isContactPage = cleanRoute === "/aloqa" || cleanRoute === "/contact";

  return (
    <footer id="footer-manzil" className="bg-brand-deep pb-16 text-[#DCE8F2] sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="sr-only">{t(UI_COPY.footer.navHeading)}</h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 space-y-4 lg:col-span-3">
            <Logo variant="dark" />
            <p className="text-sm leading-relaxed text-[#B9CCE0]">{t(UI_COPY.footer.aboutText)}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={DOCTOR.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-steel bg-brand-navy px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-brand-teal hover:text-brand-teal"
              >
                <TelegramIcon className="h-3.5 w-3.5 text-brand-teal" />
                <span>{DOCTOR.social.telegramHandle}</span>
              </a>
              <a
                href={DOCTOR.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-brand-steel bg-brand-navy px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-brand-teal hover:text-brand-teal"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-brand-teal" />
                <span>{DOCTOR.social.instagramHandle}</span>
              </a>
            </div>
          </div>

          <nav aria-label={t(A11Y_LABELS.footerQuickNav)} className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              {t(UI_COPY.footer.quickLinks)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {UI_COPY.nav.links.map((item) => (
                <li key={item.path}>
                  <Link
                    to={localizePath(item.path, lang)}
                    className="text-[#C7D7E8] transition-colors hover:text-brand-teal"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={localizePath("/tish-muammolari", lang)}
                  className="text-[#C7D7E8] transition-colors hover:text-brand-teal"
                >
                  {t({ uz: "Tish muammolari", ru: "Проблемы с зубами", en: "Dental concerns" })}
                </Link>
              </li>
              <li>
                <Link
                  to={localizePath("/qabul", lang)}
                  className="text-[#C7D7E8] transition-colors hover:text-brand-teal"
                >
                  {t(UI_COPY.nav.bookBtn)}
                </Link>
              </li>
              <li>
                <Link
                  to={localizePath("/baho", lang)}
                  className="text-[#C7D7E8] transition-colors hover:text-brand-teal"
                >
                  {t(UI_COPY.footer.leaveReview)}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={t(A11Y_LABELS.footerServicesNav)} className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">
              {t(UI_COPY.footer.coreServices)}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={localizePath(`/xizmatlar/${svc.slug}`, lang)}
                    className="text-[#C7D7E8] transition-colors hover:text-brand-teal"
                  >
                    {t(svc.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-4 lg:col-span-4">
            <h3 className="font-display text-base font-bold text-white">
              {t(UI_COPY.footer.contactTitle)}
            </h3>

            <address className="not-italic space-y-2.5 text-sm">
              <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                {DOCTOR.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={phone.href}
                    className="inline-flex items-center gap-2 font-bold text-white transition-colors hover:text-brand-teal"
                  >
                    <PhoneIcon className="h-4 w-4 shrink-0 text-brand-teal" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>

              <div className="flex items-start gap-2 text-sm text-[#C7D7E8]">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span>{t(DOCTOR.hours.schedule)}</span>
              </div>

              <a
                href={DOCTOR.maps.yandexCityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-sm text-[#C7D7E8] transition-colors hover:text-white"
              >
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span>{t(DOCTOR.address)}</span>
              </a>
            </address>

            <div className="overflow-hidden rounded-2xl border border-brand-steel bg-brand-navy">
              <div className="h-52 w-full">
                <LazyYandexMap compact />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-deep/80 px-4 py-3 text-sm">
                <a
                  href={DOCTOR.maps.yandexCityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-teal hover:underline"
                >
                  {t(UI_COPY.footer.yandexDirections)}
                </a>
                {isContactPage ? null : (
                  <Link
                    to={localizePath("/aloqa", lang)}
                    className="font-semibold text-white hover:text-brand-teal hover:underline"
                  >
                    {t(UI_COPY.footer.fullMapBtn)}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-steel/40 pt-6 text-sm text-[#A9BED3] sm:flex-row">
          <p>© {t(UI_COPY.footer.copyrightPrefix)}</p>
          <p>{DOCTOR.fullName}</p>
        </div>
      </div>
    </footer>
  );
};
