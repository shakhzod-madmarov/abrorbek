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
  {
    id: "osstem-cbct",
    image: CLINIC_PHOTOS.cbct.src,
    srcSet: CLINIC_PHOTOS.cbct.srcSet,
    width: CLINIC_PHOTOS.cbct.width,
    height: CLINIC_PHOTOS.cbct.height,
    title: {
      uz: "OSSTEM 3D Rentgen (CBCT / OPG / TRG)",
      ru: "3D-томограф OSSTEM (КТ / ОПТГ / ТРГ)",
      en: "OSSTEM 3D CBCT & Cephalometric X-Ray",
    },
    desc: {
      uz: "Toshkentda OSSTEM 3D kompyuter tomografiyasi, panoramik OPG va ortodontik TRG rentgen apparati",
      ru: "Цифровой 3D-томограф OSSTEM в Ташкенте для 3D КТ, панорамных снимков (ОПТГ) и ортодонтической ТРГ",
      en: "OSSTEM 3-in-1 3D CBCT, panoramic OPG, and cephalometric imaging unit in Tashkent",
    },
  },
  {
    id: "zoom-4-whitening",
    image: CLINIC_PHOTOS.whitening.src,
    srcSet: CLINIC_PHOTOS.whitening.srcSet,
    width: CLINIC_PHOTOS.whitening.width,
    height: CLINIC_PHOTOS.whitening.height,
    title: {
      uz: "Zoom 4 LED tish oqartirish tizimi",
      ru: "Система холодного LED-отбеливания Zoom 4",
      en: "Zoom 4 Cold-LED Whitening System",
    },
    desc: {
      uz: "Emalni qizdirmaydigan sovuq LED chiroq yordamida xavfsiz tish oqartirish apparati",
      ru: "Профессиональная лампа холодного LED-отбеливания Zoom 4 в клинике",
      en: "In-office Zoom 4 cold-LED teeth whitening accelerator",
    },
  },
];
