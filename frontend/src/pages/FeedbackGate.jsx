import { PageHeader } from "../components/PageHeader";
import { Seo } from "../components/Seo";
import { DOCTOR } from "../constants/doctor";
import { navLabel, UI_COPY } from "../constants/nav";
import { getSeoMeta } from "../constants/seo";
import { useLanguage } from "../context/LanguageContext";
import { buildDentistSchemaGraph } from "../utils/structuredData";

export const FeedbackGate = () => {
  const { lang, t } = useLanguage();
  const meta = getSeoMeta("/baho", lang);
  const breadcrumbs = [
    { name: t(navLabel("/")), path: "/" },
    { name: t(UI_COPY.footer.leaveReview), path: "/baho" },
  ];

  const jsonLd = buildDentistSchemaGraph({
    lang,
    pathname: "/baho",
    pageTitle: meta.title,
    pageDescription: meta.description,
    breadcrumbs,
  });

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        keywords={meta.keywords}
        pathname="/baho"
        lang={lang}
        jsonLd={jsonLd}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        title={t({ uz: "Qabul qanday o'tdi?", ru: "Как прошёл приём?", en: "How was your visit?" })}
        lead={t({
          uz: "Har bir bemor go'zal tabassumga va mamnun bo'lishga loyiq. Fikringizni Telegram yoki Instagram orqali qoldiring.",
          ru: "Каждый пациент достоин красивой улыбки и заботы. Оставьте отзыв в Telegram или Instagram.",
          en: "Every patient deserves a beautiful smile and attentive care. Share your feedback via Telegram or Instagram.",
        })}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={DOCTOR.social.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-aura-primary text-base"
          >
            Telegram ({DOCTOR.social.telegramHandle})
          </a>
          <a
            href={DOCTOR.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-aura-secondary text-base"
          >
            Instagram ({DOCTOR.social.instagramHandle})
          </a>
        </div>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-brand-steel">
          {t({
            uz: "Taklif yoki savolingiz bo'lsa, to'g'ridan-to'g'ri bog'laning:",
            ru: "По любым вопросам и пожеланиям свяжитесь напрямую:",
            en: "For questions or direct feedback, reach out anytime:",
          })}{" "}
          <a href={DOCTOR.phones[0].href} className="whitespace-nowrap font-bold text-brand-tealDeep hover:underline">
            {DOCTOR.phones[0].display}
          </a>
        </p>
      </PageHeader>
    </>
  );
};
