const photo = (name, sizes) => {
  const sorted = [...sizes].sort((a, b) => a.w - b.w);
  const largest = sorted[sorted.length - 1];
  return {
    src: `/photos/${name}-${largest.w}.webp`,
    srcSet: sorted.map((s) => `/photos/${name}-${s.w}.webp ${s.w}w`).join(", "),
    width: largest.w,
    height: largest.h,
  };
};

export const CLINIC_PHOTOS = {
  reception: photo("aura-smile-qabulxona", [
    { w: 640, h: 480 },
    { w: 1280, h: 960 },
  ]),
  chair: photo("aura-smile-stomatologik-kreslo", [
    { w: 640, h: 480 },
    { w: 1280, h: 960 },
  ]),
  suite: photo("aura-smile-davolash-kabineti", [{ w: 680, h: 632 }]),
  cbct: photo("osstem-3d-rentgen", [
    { w: 480, h: 638 },
    { w: 720, h: 957 },
  ]),
  whitening: photo("zoom-4-tish-oqartirish", [
    { w: 480, h: 723 },
    { w: 720, h: 1084 },
  ]),
};

export const CLINIC_PHOTO_URLS = (siteUrl) =>
  Object.values(CLINIC_PHOTOS).map((p) => `${siteUrl}${p.src}`);
