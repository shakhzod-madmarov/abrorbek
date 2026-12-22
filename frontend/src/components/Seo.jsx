import { useContext, useEffect } from "react";
import { DOCTOR } from "../constants/doctor";
import { SEARCH_ENGINES } from "../constants/siteConfig";
import { PrerenderContext, SEO_MARKER_TYPE } from "../context/SeoCollector";
import { LANGS, toCanonicalUrl } from "../utils/language";

const LOCALE_BY_LANG = {
  uz: "uz_UZ",
  ru: "ru_RU",
  en: "en_US",
};

const RICH_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

let isInitialClientMount = true;

const upsertMeta = (attrName, attrValue, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertLink = (rel, href, extraAttrs = {}) => {
  const selector = Object.entries(extraAttrs)
    .map(([k, v]) => `[${k}="${v}"]`)
    .join("");
  let el = document.head.querySelector(`link[rel="${rel}"]${selector}`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    Object.entries(extraAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

export const Seo = ({
  title,
  description,
  keywords,
  pathname = "/",
  lang = "uz",
  noindex = false,
  jsonLd = null,
}) => {
  const isPrerendering = useContext(PrerenderContext);
  const canonicalUrl = toCanonicalUrl(DOCTOR.siteUrl, pathname, lang);
  const ogLocale = LOCALE_BY_LANG[lang] || "uz_UZ";
  const alternateLocales = Object.entries(LOCALE_BY_LANG)
    .filter(([code]) => code !== lang)
    .map(([, loc]) => loc);

  const alternates = noindex
    ? []
    : [
        ...LANGS.map((code) => ({
          hreflang: code,
          href: toCanonicalUrl(DOCTOR.siteUrl, pathname, code),
        })),
        {
          hreflang: "x-default",
          href: toCanonicalUrl(DOCTOR.siteUrl, pathname, "uz"),
        },
      ];

  const alternatesJson = JSON.stringify(alternates);
  const schemaJson = jsonLd ? JSON.stringify(jsonLd) : "";
  const robotsContent = noindex ? "noindex, nofollow" : RICH_ROBOTS;
  const geoPlacename =
    lang === "ru" ? "Ташкент, Узбекистан" : lang === "en" ? "Tashkent, Uzbekistan" : "Toshkent, Uzbekistan";

  useEffect(() => {
    if (isPrerendering || typeof document === "undefined") return;

    if (isInitialClientMount) {
      isInitialClientMount = false;
      const canonicalHref = document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");
      const hasSchema = Boolean(document.getElementById("seo-schema-json"));
      if (!noindex && canonicalHref === canonicalUrl && document.documentElement.lang === lang && (!schemaJson || hasSchema)) {
        return;
      }
    }

    document.documentElement.lang = lang;
    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords);
    upsertMeta("name", "robots", robotsContent);
    upsertMeta("name", "googlebot", robotsContent);
    upsertMeta("name", "yandex", robotsContent);
    upsertMeta("name", "geo.region", "UZ-TK");
    upsertMeta("name", "geo.placename", geoPlacename);
    upsertMeta("name", "geo.position", `${DOCTOR.geo.lat};${DOCTOR.geo.lng}`);
    upsertMeta("name", "ICBM", `${DOCTOR.geo.lat}, ${DOCTOR.geo.lng}`);
    if (SEARCH_ENGINES.googleVerification) upsertMeta("name", "google-site-verification", SEARCH_ENGINES.googleVerification);
    if (SEARCH_ENGINES.yandexVerification) upsertMeta("name", "yandex-verification", SEARCH_ENGINES.yandexVerification);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", `${DOCTOR.siteUrl}/dr_abrorbek_og.jpg`);
    upsertMeta("property", "og:image:alt", title);
    upsertMeta("property", "og:locale", ogLocale);

    document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove());
    alternateLocales.forEach((loc) => {
      const altMeta = document.createElement("meta");
      altMeta.setAttribute("property", "og:locale:alternate");
      altMeta.setAttribute("content", loc);
      document.head.appendChild(altMeta);
    });

    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    if (noindex) {
      document.head.querySelectorAll('link[rel="canonical"]').forEach((n) => n.remove());
      document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());
    } else {
      upsertLink("canonical", canonicalUrl);
      const parsedAlts = JSON.parse(alternatesJson);
      parsedAlts.forEach((alt) => upsertLink("alternate", alt.href, { hreflang: alt.hreflang }));
    }

    document.head.querySelectorAll('script[type="application/ld+json"]:not(#seo-schema-json)').forEach((n) => n.remove());

    let scriptEl = document.getElementById("seo-schema-json");
    if (schemaJson) {
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.id = "seo-schema-json";
        scriptEl.type = "application/ld+json";
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = schemaJson;
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [
    alternateLocales,
    alternatesJson,
    canonicalUrl,
    description,
    geoPlacename,
    isPrerendering,
    keywords,
    lang,
    noindex,
    ogLocale,
    robotsContent,
    schemaJson,
    title,
  ]);

  if (!isPrerendering) return null;

  return (
    <script
      type={SEO_MARKER_TYPE}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          lang,
          title,
          description,
          keywords,
          canonicalUrl,
          noindex,
          robotsContent,
          ogLocale,
          alternateLocales,
          geoPlacename,
          alternates,
          jsonLd,
        }),
      }}
    />
  );
};
