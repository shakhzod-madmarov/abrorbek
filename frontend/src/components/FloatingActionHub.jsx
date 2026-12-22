import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { DOCTOR } from "../constants/doctor";
import { UI_COPY } from "../constants/nav";
import { useBooking } from "../context/BookingContext";
import { useLanguage } from "../context/LanguageContext";
import { PhoneIcon } from "./MedicalIcons";

export const FloatingActionHub = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 639px)");
    let formOnScreen = false;
    let observer;
    const update = () => setVisible(mobile.matches && window.scrollY > 320 && !formOnScreen);
    const watch = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      formOnScreen = false;
      if (mobile.matches) {
        window.addEventListener("scroll", update, { passive: true });
        const form = document.getElementById("uchrashuv-vaqti");
        if (form && window.IntersectionObserver) {
          observer = new IntersectionObserver(([entry]) => {
            formOnScreen = entry.isIntersecting;
            update();
          });
          observer.observe(form);
        }
      }
      update();
    };
    watch();
    mobile.addEventListener("change", watch);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      mobile.removeEventListener("change", watch);
    };
  }, [pathname]);

  return (
    <div
      role="region"
      aria-label={t({ uz: "Tezkor aloqa", ru: "Быстрая связь", en: "Quick contact" })}
      className={`quick-contact fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1.16fr] gap-2 border-t border-brand-steel/30 bg-brand-deep px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-transform sm:hidden ${
        visible ? "" : "invisible translate-y-full"
      }`}
    >
      <a
        href={DOCTOR.phones[0].href}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-brand-steel bg-brand-navy px-2 text-sm font-semibold text-white transition-colors hover:border-brand-teal"
      >
        <PhoneIcon className="h-4 w-4 text-brand-teal" />
        <span>{t({ uz: "Qo'ng'iroq", ru: "Позвонить", en: "Call" })}</span>
      </a>
      <button type="button" onClick={() => openBooking({ source: "floating" })} className="btn-aura-teal !px-2">
        {t(UI_COPY.nav.bookBtn)}
      </button>
    </div>
  );
};
