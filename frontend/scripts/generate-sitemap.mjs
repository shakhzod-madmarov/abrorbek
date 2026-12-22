import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { BASE_ROUTES, LANGS, SITE_LASTMOD, SITE_URL, toCanonicalHref } from "./site-config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const LASTMOD = (() => {
  try {
    const date = execSync("git log -1 --format=%cs", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : SITE_LASTMOD;
  } catch {
    return SITE_LASTMOD;
  }
})();

const DIST_DIR = path.resolve(__dirname, "../dist");
const MANIFEST_PATH = path.join(DIST_DIR, ".vite", "manifest.json");

const escapeXml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const loadManifestAssets = () => {
  if (!fs.existsSync(MANIFEST_PATH)) return {};
  try {
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  } catch {
    return {};
  }
};

const manifest = loadManifestAssets();
const findManifestAsset = (partialName) => {
  const entry = Object.entries(manifest).find(([k]) => k.includes(partialName));
  return entry?.[1]?.file ? `${SITE_URL}/${entry[1].file}` : null;
};

const SERVICE_IMAGE_MAP = {
  "/xizmatlar/breketlar": { key: "treatment_braces", title: "Toshkentda breket qo'yish — Dr. Abrorbek Usarov" },
  "/xizmatlar/elaynerlar": { key: "treatment_aligners", title: "Toshkentda shaffof elaynerlar — Dr. Abrorbek Usarov" },
  "/xizmatlar/vinirlar": { key: "treatment_veneers", title: "Toshkentda estetik vinirlar — Dr. Abrorbek Usarov" },
  "/xizmatlar/metalkeramika-sirkon": { key: "treatment_crowns", title: "Toshkentda metallokeramika va sirkon tojlar — Dr. Abrorbek Usarov" },
  "/xizmatlar/implantatsiya": { key: "treatment_implant", title: "Toshkentda tish implanti va protezlash — Dr. Abrorbek Usarov" },
  "/xizmatlar/restavratsiya": { key: "treatment_restoration", title: "Toshkentda badiiy tish restavratsiyasi — Dr. Abrorbek Usarov" },
  "/xizmatlar/osstem-3d-rentgen": { key: "treatment_cbct", title: "Toshkentda OSSTEM 3D Rentgen (KT, OPG, TRG) — Dr. Abrorbek Usarov" },
  "/xizmatlar/zoom-4-oqartirish": { key: "treatment_whitening", title: "Toshkentda Zoom 4 LED tish oqartirish — Dr. Abrorbek Usarov" },
};

const CLINIC_IMAGES = [
  { key: "clinic_room_2", title: "Stomatologik kabinet va kreslo — Toshkent" },
  { key: "clinic_lobby", title: "Bemorlar kutish hududi — Toshkent" },
];

const PUBLIC_PHOTOS = [
  { path: "/photos/shifokorlar/abrorbek-usarov-800.webp", title: "Dr. Abrorbek Usarov — Toshkentda ortoped va ortodont stomatolog" },
  { path: "/photos/aura-smile-qabulxona-1280.webp", title: "Aura Smile klinikasi qabulxonasi — Toshkent" },
  { path: "/photos/aura-smile-stomatologik-kreslo-1280.webp", title: "Aura Smile davolash xonasi — Toshkent" },
  { path: "/photos/aura-smile-davolash-kabineti-680.webp", title: "Aura Smile shisha devorli kabinet — Toshkent" },
  { path: "/photos/osstem-3d-rentgen-720.webp", title: "OSSTEM 3D CBCT kompyuter tomografiyasi va TRG rentgeni — Toshkent" },
  { path: "/photos/zoom-4-tish-oqartirish-720.webp", title: "Zoom 4 LED sovuq tish oqartirish tizimi — Toshkent" },
];

const getPriority = (basePath) => {
  if (basePath === "/") return "1.0";
  if (basePath === "/xizmatlar" || basePath === "/qabul" || basePath === "/shifokor") return "0.9";
  if (basePath.startsWith("/xizmatlar/")) return "0.85";
  if (basePath === "/tish-muammolari") return "0.85";
  if (basePath.startsWith("/tish-muammolari/")) return "0.8";
  return "0.75";
};

const getImagesForRoute = (basePath) => {
  const images = [];
  if (basePath === "/" || basePath === "/galereya" || basePath === "/shifokor") {
    CLINIC_IMAGES.forEach((img) => {
      const url = findManifestAsset(img.key);
      if (url) images.push({ url, title: img.title });
    });
    PUBLIC_PHOTOS.forEach((img) => images.push({ url: `${SITE_URL}${img.path}`, title: img.title }));
  }
  if (SERVICE_IMAGE_MAP[basePath]) {
    const svcImg = SERVICE_IMAGE_MAP[basePath];
    const url = findManifestAsset(svcImg.key);
    if (url) images.push({ url, title: svcImg.title });
  }
  if (basePath === "/") {
    images.push({
      url: `${SITE_URL}/dr_abrorbek_og.jpg`,
      title: "Dr. Abrorbek Usarov — Toshkentda Ortoped va Ortodont Stomatolog",
    });
  }
  return images;
};

const urls = BASE_ROUTES.flatMap((basePath) => {
  const alternates = LANGS.map(
    (code) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${toCanonicalHref(basePath, code)}" />`,
  );
  alternates.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${toCanonicalHref(basePath, "uz")}" />`,
  );

  const routeImages = getImagesForRoute(basePath).map(
    (img) =>
      `    <image:image>\n      <image:loc>${escapeXml(img.url)}</image:loc>\n      <image:title>${escapeXml(
        img.title,
      )}</image:title>\n    </image:image>`,
  );

  const videoBlock =
    basePath === "/"
      ? [
          "    <video:video>",
          `      <video:thumbnail_loc>${SITE_URL}/dr_abrorbek_video_poster.webp</video:thumbnail_loc>`,
          "      <video:title>Dr. Abrorbek Usarov — Toshkentda stomatologik davolash jarayoni</video:title>",
          "      <video:description>Precision orthodontic and prosthodontic dentistry by Dr. Abrorbek Usarov in Tashkent City using magnifying loupes and rubber dam isolation.</video:description>",
          `      <video:content_loc>${SITE_URL}/dr_abrorbek_clinical.mp4</video:content_loc>`,
          "      <video:duration>23</video:duration>",
          "    </video:video>",
        ]
      : [];

  return LANGS.map((lang) => {
    const loc = toCanonicalHref(basePath, lang);
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${LASTMOD}</lastmod>`,
      `    <changefreq>weekly</changefreq>`,
      `    <priority>${getPriority(basePath)}</priority>`,
      ...alternates,
      ...routeImages,
      ...videoBlock,
      "  </url>",
    ].join("\n");
  });
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
  ...urls,
  "</urlset>",
  "",
].join("\n");

fs.mkdirSync(DIST_DIR, { recursive: true });
fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), xml, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} localized URLs, image & video metadata.`);
