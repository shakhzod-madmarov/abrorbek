import {
  DEFAULT_LANG,
  LANGS,
  localizeRoutePath,
  stripLangPrefix,
  toCanonicalHref,
} from "../constants/siteConfig";

export { DEFAULT_LANG, LANGS, localizeRoutePath, stripLangPrefix };

export const langFromPath = (pathname = "/") => {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const first = clean.split("/").filter(Boolean)[0];
  if (first === "ru" || first === "en") return first;
  return DEFAULT_LANG;
};

export const localizePath = (path = "/", lang = DEFAULT_LANG) => {
  const localized = localizeRoutePath(path, lang);
  if (!localized || !localized.startsWith("/")) return localized;
  const [rest, hash] = localized.split("#");
  const [pathname, query] = rest.split("?");
  const lastSegment = pathname.split("/").pop();
  const needsSlash = !pathname.endsWith("/") && !lastSegment.includes(".");
  const fixed = needsSlash ? `${pathname}/` : pathname;
  return `${fixed}${query !== undefined ? `?${query}` : ""}${hash !== undefined ? `#${hash}` : ""}`;
};

export const toCanonicalUrl = (siteUrl, path = "/", lang = DEFAULT_LANG) =>
  toCanonicalHref(path, lang, siteUrl);
