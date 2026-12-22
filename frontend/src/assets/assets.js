import clinicLobby from "./clinic_lobby.webp";
import clinicRoom2 from "./clinic_room_2.webp";

import treatmentBraces from "./treatment_braces.webp";
import treatmentAligners from "./treatment_aligners.webp";
import treatmentVeneers from "./treatment_veneers.webp";
import treatmentCrowns from "./treatment_crowns.webp";
import treatmentImplant from "./treatment_implant.webp";
import treatmentRestoration from "./treatment_restoration.webp";
import treatmentCbct from "./treatment_cbct.webp";
import treatmentWhitening from "./treatment_whitening.webp";

const thumbnails = import.meta.glob("./thumbnails/*.webp", { eager: true, import: "default" });

export const treatmentSrcSet = (key) => [
  `${thumbnails[`./thumbnails/${key}-480.webp`]} 480w`,
  `${thumbnails[`./thumbnails/${key}-768.webp`]} 768w`,
  `${ASSETS.treatments[key]} 1200w`,
].join(", ");

export const ASSETS = {
  clinic: {
    lobby: clinicLobby,
    room2: clinicRoom2,
  },
  treatments: {
    braces: treatmentBraces,
    aligners: treatmentAligners,
    veneers: treatmentVeneers,
    crowns: treatmentCrowns,
    implant: treatmentImplant,
    restoration: treatmentRestoration,
    cbct: treatmentCbct,
    whitening: treatmentWhitening,
  },
};
