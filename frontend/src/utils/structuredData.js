import { CLINIC_PHOTO_URLS } from "../constants/clinicPhotos";
import { DOCTOR } from "../constants/doctor";
import { PROBLEMS } from "../constants/problems";
import { SERVICES } from "../constants/services";
import { SITE_LASTMOD } from "../constants/siteConfig";
import { toCanonicalUrl } from "../utils/language";

export const buildDoctorPerson = (lang = "uz") => ({
  "@type": "Person",
  "@id": `${DOCTOR.siteUrl}/#abrorbek-usarov`,
  name: DOCTOR.name,
  alternateName: DOCTOR.fullName,
  jobTitle: DOCTOR.role[lang] || DOCTOR.role.uz,
  description: DOCTOR.bio[lang] || DOCTOR.bio.uz,
  image: `${DOCTOR.siteUrl}${DOCTOR.photo.src}`,
  url: toCanonicalUrl(DOCTOR.siteUrl, "/shifokor", lang),
  telephone: DOCTOR.phones[0].raw,
  alumniOf: DOCTOR.education.map((ed) => ({
    "@type": "CollegeOrUniversity",
    name: ed.institution[lang] || ed.institution.uz,
  })),
  hasCredential: [
    ...DOCTOR.education.map((ed) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: `${ed.institution[lang] || ed.institution.uz} — ${ed.degree[lang] || ed.degree.uz}`,
    })),
    ...DOCTOR.certificates.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certificate",
      name: `${c.title[lang] || c.title.uz} (${c.issuer}, ${c.year})`,
    })),
  ],
  worksFor: { "@id": `${DOCTOR.siteUrl}/#dentist` },
  knowsAbout: [
    ...SERVICES.map((svc) => svc.title[lang] || svc.title.uz),
    ...PROBLEMS.map((p) => p.title[lang] || p.title.uz),
    "Orthodontics",
    "Prosthodontics",
    "Clear Aligners",
    "Ceramic Veneers",
    "Zirconia Crowns",
    "Dental Implants",
    "Composite Tooth Restoration",
    "OSSTEM 3D CBCT & Cephalometric X-Ray",
    "Zoom 4 LED Teeth Whitening",
    "TMJ & Bite Rehabilitation",
  ],
  sameAs: [DOCTOR.social.instagram, DOCTOR.social.telegram],
});

const PAGE_TYPE_BY_ROUTE = {
  "/shifokor": "ProfilePage",
  "/tish-muammolari": "CollectionPage",
  "/xizmatlar": "CollectionPage",
  "/galereya": "CollectionPage",
  "/aloqa": "ContactPage",
};

export const buildDentistSchemaGraph = ({
  lang = "uz",
  pathname = "/",
  pageTitle,
  pageDescription,
  service = null,
  faqs = [],
  breadcrumbs = [],
  includeHeroVideo = false,
  includeCatalog = false,
  condition = null,
  itemList = null,
}) => {
  const canonicalUrl = toCanonicalUrl(DOCTOR.siteUrl, pathname, lang);
  const dentistId = `${DOCTOR.siteUrl}/#dentist`;
  const websiteId = `${DOCTOR.siteUrl}/#website`;
  const personEntity = buildDoctorPerson(lang);
  const cleanRoute = pathname.replace(/\/+$/, "") || "/";
  const addrParts = DOCTOR.addressParts;

  const pageType = service || condition ? "MedicalWebPage" : PAGE_TYPE_BY_ROUTE[cleanRoute] || "WebPage";

  const websiteEntity = {
    "@type": "WebSite",
    "@id": websiteId,
    name: DOCTOR.brandName,
    alternateName: DOCTOR.alternateNames,
    url: `${DOCTOR.siteUrl}/`,
    inLanguage: ["uz", "ru", "en"],
    publisher: { "@id": dentistId },
  };

  const openingHours = {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "20:00",
  };

  const areaCityName = { uz: "Toshkent shahri", ru: "Ташкент", en: "Tashkent City" }[lang] || "Tashkent";
  const areaRegionName = { uz: "Toshkent viloyati va shahri", ru: "Ташкент и Ташкентская область", en: "Tashkent Region" }[lang] || "Tashkent Region";
  const localizedDistricts = DOCTOR.tashkentDistrictsLocalized[lang] || DOCTOR.tashkentDistricts;
  const areaServed = [
    { "@type": "City", name: areaCityName },
    { "@type": "AdministrativeArea", name: areaRegionName },
    { "@type": "Place", name: addrParts.streetAddress[lang] || addrParts.streetAddress.uz },
    ...localizedDistricts.map((d) => ({ "@type": "Place", name: `${d}, ${areaCityName}` })),
  ];

  const dentistEntity = {
    "@type": ["Dentist", "MedicalBusiness"],
    "@id": dentistId,
    name: DOCTOR.brandName,
    alternateName: DOCTOR.alternateNames,
    description: DOCTOR.subTagline[lang] || DOCTOR.subTagline.uz,
    slogan: DOCTOR.tagline[lang] || DOCTOR.tagline.uz,
    url: `${DOCTOR.siteUrl}/`,
    image: [`${DOCTOR.siteUrl}/dr_abrorbek_og.jpg`, `${DOCTOR.siteUrl}${DOCTOR.photo.src}`, ...CLINIC_PHOTO_URLS(DOCTOR.siteUrl)],
    photo: CLINIC_PHOTO_URLS(DOCTOR.siteUrl).map((url) => ({ "@type": "ImageObject", url })),
    logo: {
      "@type": "ImageObject",
      url: `${DOCTOR.siteUrl}/logo.png`,
      width: 512,
      height: 512,
    },
    telephone: DOCTOR.phones[0].raw,
    priceRange: "$$",
    currenciesAccepted: "UZS",
    paymentAccepted: "Cash, Uzcard, Humo, Visa, Mastercard",
    isAcceptingNewPatients: true,
    openingHours: "Mo-Sa 09:00-20:00",
    openingHoursSpecification: [openingHours],
    founder: { "@id": personEntity["@id"] },
    employee: { "@id": personEntity["@id"] },
    address: {
      "@type": "PostalAddress",
      streetAddress: addrParts.streetAddress[lang] || addrParts.streetAddress.uz,
      addressLocality: addrParts.locality[lang] || addrParts.locality.uz,
      addressRegion: addrParts.region[lang] || addrParts.region.uz,
      postalCode: addrParts.postalCode,
      addressCountry: addrParts.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: DOCTOR.geo.lat,
      longitude: DOCTOR.geo.lng,
    },
    areaServed,
    medicalSpecialty: [
      "https://schema.org/Dentistry",
      "Orthodontics",
      "Prosthodontics",
      "Cosmetic Dentistry",
      "Restorative Dentistry",
      "Dental Implantology",
      "Dental Radiology",
    ],
    knowsAbout: [
      ...SERVICES.map((svc) => svc.title[lang] || svc.title.uz),
      ...PROBLEMS.map((p) => ({
        "@type": "MedicalCondition",
        name: p.title[lang] || p.title.uz,
        url: toCanonicalUrl(DOCTOR.siteUrl, `/tish-muammolari/${p.slug}`, lang),
      })),
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: toCanonicalUrl(DOCTOR.siteUrl, "/qabul", lang),
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: {
          uz: "Toshkentda stomatolog qabuliga yozilish",
          ru: "Запись к стоматологу в Ташкенте",
          en: "Book a Dental Consultation in Tashkent",
        }[lang],
      },
    },
    contactPoint: DOCTOR.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.raw,
      name: phone.label[lang],
      contactType: "customer service",
      hoursAvailable: openingHours,
      availableLanguage: ["Uzbek", "Russian", "English"],
      url: toCanonicalUrl(DOCTOR.siteUrl, "/aloqa", lang),
    })),
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "OSSTEM 3D CBCT, Panoramic OPG & Cephalometric TRG X-Ray", value: true },
      { "@type": "LocationFeatureSpecification", name: "Zoom 4 Cold-LED Teeth Whitening with ACP Gel", value: true },
      { "@type": "LocationFeatureSpecification", name: "European & Japanese dental materials", value: true },
      { "@type": "LocationFeatureSpecification", name: "Dental magnifying loupes", value: true },
      { "@type": "LocationFeatureSpecification", name: "Rubber dam isolation", value: true },
    ],
    hasMap: DOCTOR.maps.yandexCityUrl,
    sameAs: [DOCTOR.social.telegram, DOCTOR.social.instagram],
  };

  if (includeCatalog) {
    dentistEntity.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: {
        uz: "Dr. Abrorbek Usarov stomatologiya xizmatlari (Toshkent)",
        ru: "Стоматологические услуги доктора Аброрбека Усарова в Ташкенте",
        en: "Dr. Abrorbek Usarov Dental Services in Tashkent",
      }[lang],
      itemListElement: SERVICES.map((svc) => {
        const url = toCanonicalUrl(DOCTOR.siteUrl, `/xizmatlar/${svc.slug}`, lang);
        return {
          "@type": "Offer",
          url,
          itemOffered: {
            "@type": "Service",
            "@id": `${url}#service`,
            name: svc.title[lang],
            serviceType: svc.category,
            description: svc.shortDesc[lang],
            provider: { "@id": dentistId },
            areaServed: { "@type": "City", name: areaCityName },
            url,
          },
        };
      }),
    };
  }

  const webPageEntity = {
    "@type": pageType,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageTitle,
    description: pageDescription,
    inLanguage: lang,
    dateModified: SITE_LASTMOD,
    ...(cleanRoute === "/" || cleanRoute === "/aloqa" ? { mainEntity: { "@id": dentistId } } : {}),
    ...(cleanRoute === "/shifokor" ? { mainEntity: { "@id": personEntity["@id"] } } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".section-lead"],
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${DOCTOR.siteUrl}/dr_abrorbek_og.jpg`,
    },
    isPartOf: { "@id": websiteId },
    about: { "@id": dentistId },
  };

  const hasMultiBreadcrumb = Array.isArray(breadcrumbs) && breadcrumbs.length > 1;
  if (hasMultiBreadcrumb) {
    webPageEntity.breadcrumb = { "@id": `${canonicalUrl}#breadcrumb` };
  }

  const graph = [websiteEntity, dentistEntity, personEntity, webPageEntity];

  if (hasMultiBreadcrumb) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: toCanonicalUrl(DOCTOR.siteUrl, crumb.path, lang),
      })),
    });
  }

  if (includeHeroVideo) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${canonicalUrl}#clinical-workflow-video`,
      name: {
        uz: "Dr. Abrorbek Usarov — Toshkentda stomatologik davolash jarayoni videosi",
        ru: "Доктор Аброрбек Усаров — видео рабочего процесса в Ташкенте",
        en: "Dr. Abrorbek Usarov — Clinical Workflow Video in Tashkent",
      }[lang],
      description: DOCTOR.subTagline[lang] || DOCTOR.subTagline.uz,
      thumbnailUrl: `${DOCTOR.siteUrl}/dr_abrorbek_video_poster.webp`,
      contentUrl: `${DOCTOR.siteUrl}/dr_abrorbek_clinical.mp4`,
      encodingFormat: "video/mp4",
      duration: "PT23S",
      uploadDate: "2026-12-21T00:00:00+05:00",
      inLanguage: lang,
      publisher: { "@id": dentistId },
    });
  }

  if (condition) {
    webPageEntity.about = { "@id": `${canonicalUrl}#condition` };
    webPageEntity.mainEntity = { "@id": `${canonicalUrl}#condition` };
    webPageEntity.audience = { "@type": "MedicalAudience", audienceType: "Patients" };
    graph.push({
      "@type": "MedicalCondition",
      "@id": `${canonicalUrl}#condition`,
      name: condition.title[lang] || condition.title.uz,
      description: condition.description[lang] || condition.description.uz,
      signOrSymptom: condition.signs.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s[lang] || s.uz })),
      possibleTreatment: {
        "@type": "MedicalTherapy",
        name: condition.serviceTitle,
        url: toCanonicalUrl(DOCTOR.siteUrl, `/xizmatlar/${condition.serviceSlug}`, lang),
      },
      relevantSpecialty: "https://schema.org/Dentistry",
    });
  }

  if (itemList?.length) {
    webPageEntity.mainEntity = {
      "@type": "ItemList",
      itemListElement: itemList.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...(item.id ? { item: { "@id": item.id } } : { name: item.name, url: item.url }),
      })),
    };
  }

  if (service) {
    const serviceId = `${canonicalUrl}#service`;
    webPageEntity.mainEntity = { "@id": serviceId };
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      name: service.title[lang],
      description: service.shortDesc[lang],
      url: canonicalUrl,
      provider: { "@id": dentistId },
      areaServed: dentistEntity.areaServed,
    });
  }

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question[lang] || item.question.uz,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer[lang] || item.answer.uz,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};
