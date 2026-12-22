import { ASSETS } from "../assets/assets";
import { CLINIC_PHOTOS } from "./clinicPhotos";

export const CLINIC_ROOMS = [
  {
    id: "reception",
    image: CLINIC_PHOTOS.reception.src,
    srcSet: CLINIC_PHOTOS.reception.srcSet,
    width: CLINIC_PHOTOS.reception.width,
    height: CLINIC_PHOTOS.reception.height,
    title: { uz: "Aura Smile qabulxonasi", ru: "Ресепшен Aura Smile", en: "Aura Smile reception" },
    desc: {
      uz: "Dr. Abrorbek Usarov ishlaydigan Aura Smile klinikasi qabulxonasi va shisha devorli kabinet",
      ru: "Ресепшен клиники Aura Smile и лечебный кабинет за стеклянной перегородкой",
      en: "Aura Smile clinic reception and glass-walled treatment suite",
    },
  },
  {
    id: "waiting-area",
    image: ASSETS.clinic.lobby,
    width: 768,
    height: 1024,
    title: { uz: "Kutish hududi", ru: "Зона ожидания", en: "Patient waiting area" },
    desc: {
      uz: "Bemorlar uchun shinam kutish joyi va kabinetga kirish",
      ru: "Уютная зона ожидания для пациентов перед приёмом",
      en: "Comfortable waiting lounge leading to treatment suites",
    },
  },
  {
    id: "glass-room",
    image: CLINIC_PHOTOS.suite.src,
    srcSet: CLINIC_PHOTOS.suite.srcSet,
    width: CLINIC_PHOTOS.suite.width,
    height: CLINIC_PHOTOS.suite.height,
    title: { uz: "Ortopedik va ortodontik kabinet", ru: "Кабинет ортопедии и ортодонтии", en: "Prosthodontic & orthodontic suite" },
    desc: {
      uz: "Zamonaviy jihozlangan shisha devorli stomatologik kabinet",
      ru: "Современный стоматологический кабинет за стеклянной стеной",
      en: "Modern glass-walled dental treatment room",
    },
  },
  {
    id: "window-room",
    image: CLINIC_PHOTOS.chair.src,
    srcSet: CLINIC_PHOTOS.chair.srcSet,
    width: CLINIC_PHOTOS.chair.width,
    height: CLINIC_PHOTOS.chair.height,
    title: { uz: "Yorug' davolash xonasi", ru: "Светлый лечебный кабинет", en: "Daylit treatment suite" },
    desc: {
      uz: "Tabiiy yorug'lik tushadigan zamonaviy davolash xonasi",
      ru: "Светлый лечебный кабинет с современным оборудованием",
      en: "Bright dental treatment suite with natural daylight",
    },
  },
  {
    id: "chair",
    image: ASSETS.clinic.room2,
    width: 768,
    height: 1024,
    title: { uz: "Stomatologik uskuna", ru: "Стоматологическая установка", en: "Dental unit & chair" },
    desc: {
      uz: "Qulay stomatologik kreslo va zamonaviy uskunalar",
      ru: "Эргономичное стоматологическое кресло и оборудование",
      en: "Ergonomic dental chair and clinical unit",
    },
  },
];
