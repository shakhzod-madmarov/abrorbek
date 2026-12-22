import { ClinicLocationMap } from "../components/ClinicLocationMap";
import { InlineBookingSection } from "../components/InlineBookingSection";
import { ClockIcon, InstagramIcon, MapPinIcon, PhoneIcon, TelegramIcon } from "../components/MedicalIcons";
import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { DOCTOR } from "../constants/doctor";
import { navLabel } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const Contact = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/aloqa", lang);

  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(navLabel("/aloqa")), path: "/aloqa" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/aloqa",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  const { telegram, telegramHandle, instagram, instagramHandle } = DOCTOR.social;
  const channels = [
    ...DOCTOR.phones.map((phone) => ({
      label: t(phone.label),
      value: phone.display,
      href: phone.href,
      Icon: PhoneIcon,
    })),
    { label: "Telegram", value: telegramHandle, href: telegram, Icon: TelegramIcon, external: true },
    { label: "Instagram", value: instagramHandle, href: instagram, Icon: InstagramIcon, external: true },
    {
      label: t({ uz: "Manzil", ru: "Адрес", en: "Location" }),
      value: t(DOCTOR.addressParts.streetAddress),
      href: "#manzil",
      Icon: MapPinIcon,
    },
    {
      label: t({ uz: "Ish vaqti", ru: "График", en: "Hours" }),
      value: t({ uz: "Du–Sha • 09:00–20:00", ru: "Пн–Сб • 09:00–20:00", en: "Mon–Sat • 09:00–20:00" }),
      href: "#manzil",
      Icon: ClockIcon,
    },
  ];

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/aloqa"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Aloqa va qabul manzillari", ru: "Контакты и адреса приёма", en: "Contact & practice locations" })}
        lead={t({
          uz: "Toshkent shahri, Farhod ko'chasida qabulga yozilish uchun qo'ng'iroq qiling yoki Telegramga yozing.",
          ru: "Позвоните или напишите в Telegram для записи на приём на ул. Фархадской в Ташкенте.",
          en: "Call or message via Telegram to schedule your visit on Farkhad street in Tashkent.",
        })}
      >
        <ul className="mt-8 grid gap-4 min-[560px]:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="aura-card flex h-full items-center gap-3 p-3 transition-colors hover:border-brand-navy sm:p-5"
              >
                <Icon className="h-6 w-6 shrink-0 text-brand-tealDeep" />
                <span className="min-w-0">
                  <span className="block text-sm text-brand-steel">{label}</span>
                  <span className="block truncate font-display text-base font-bold text-brand-deep sm:text-lg">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <ClinicLocationMap />
      <InlineBookingSection />
    </>
  );
};
