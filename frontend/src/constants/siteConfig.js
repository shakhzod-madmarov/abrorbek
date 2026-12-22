export const SITE_URL = "https://dr-abrorbek.uz";
export const LANGS = ["uz", "ru", "en"];
export const DEFAULT_LANG = "uz";
export const SITE_LASTMOD = "2026-12-22";

export const SEARCH_ENGINES = {
  googleVerification: "uTfH2_Is3IjhBgOw0MRQqdasGgRrvpGDbBRS45nFFww",
  yandexVerification: "",
  bingVerification: "",
  yandexMetrikaId: "",
  googleAnalyticsId: "",
};

export const INDEXNOW_KEY = "7e4c9a12b5d04f8193a6c2e80d14f75b";

export const SERVICE_SLUGS = [
  "breketlar",
  "elaynerlar",
  "vinirlar",
  "metalkeramika-sirkon",
  "implantatsiya",
  "restavratsiya",
  "osstem-3d-rentgen",
  "zoom-4-oqartirish",
];

export const PROBLEM_SLUGS = [
  "qiyshiq-tishlar",
  "notogri-prikus",
  "tishlar-orasida-boshliq",
  "tish-sindi",
  "yoqolgan-tish",
  "eski-toj-qoraygan",
  "tish-yeyilishi-va-jag-ogrigi",
  "tish-sezuvchanligi-va-ogrigi",
];

export const STATIC_ROUTES = [
  "/",
  "/xizmatlar",
  "/tish-muammolari",
  "/shifokor",
  "/galereya",
  "/aloqa",
  "/qabul",
  "/baho",
];

export const BASE_ROUTES = [
  ...STATIC_ROUTES,
  ...SERVICE_SLUGS.map((slug) => `/xizmatlar/${slug}`),
  ...PROBLEM_SLUGS.map((slug) => `/tish-muammolari/${slug}`),
];

export const stripLangPrefix = (pathname = "/") => {
  let clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean.length > 1) clean = clean.replace(/\/+$/, "") || "/";
  for (const code of ["ru", "en"]) {
    if (clean === `/${code}`) return "/";
    if (clean.startsWith(`/${code}/`)) return clean.slice(code.length + 1) || "/";
  }
  return clean || "/";
};

export const localizeRoutePath = (path = "/", lang = DEFAULT_LANG) => {
  if (!path || path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) {
    return path;
  }
  const [rawPath, hashPart] = path.split("#");
  const basePath = stripLangPrefix(rawPath || "/");
  const normalized = basePath === "/" ? "/" : basePath.startsWith("/") ? basePath : `/${basePath}`;

  let localized;
  if (lang === DEFAULT_LANG || !LANGS.includes(lang)) {
    localized = normalized;
  } else {
    localized = normalized === "/" ? `/${lang}` : `/${lang}${normalized}`;
  }

  return hashPart ? `${localized}#${hashPart}` : localized;
};

export const toCanonicalHref = (path = "/", lang = DEFAULT_LANG, siteUrl = SITE_URL) => {
  const loc = localizeRoutePath(path, lang).split("#")[0];
  if (loc === "/") return `${siteUrl}/`;
  return loc.endsWith("/") ? `${siteUrl}${loc}` : `${siteUrl}${loc}/`;
};

export const ALL_LOCALIZED_ROUTES = BASE_ROUTES.flatMap((basePath) =>
  LANGS.map((lang) => ({
    basePath,
    lang,
    urlPath: localizeRoutePath(basePath, lang),
    canonicalUrl: toCanonicalHref(basePath, lang, SITE_URL),
  })),
);
