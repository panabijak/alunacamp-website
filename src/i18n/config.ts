/**
 * Languages of the site. Bahasa Melayu is the default and lives at the root
 * ("/"); English lives under "/en". A visitor's choice is kept in a cookie
 * (see src/proxy.ts and the language switcher).
 */
export const locales = ["ms", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ms";

/** Cookie that remembers the language a visitor picked in the switcher. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** BCP 47 tag (html lang, hreflang), Open Graph locale and the switcher's labels. */
export const localeMeta = {
  ms: { htmlLang: "ms-MY", ogLocale: "ms_MY", short: "BM", name: "Bahasa Melayu" },
  en: { htmlLang: "en-MY", ogLocale: "en_MY", short: "EN", name: "English" },
} as const satisfies Record<
  Locale,
  { htmlLang: string; ogLocale: string; short: string; name: string }
>;

/** The home page of a language: "/" for BM, "/en" for English. */
export function homePath(locale: Locale) {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

/** A path in a language, e.g. localePath("en", "/stay") → "/en/stay". */
export function localePath(locale: Locale, path = "/") {
  const clean = path === "/" ? "" : path;
  return locale === defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

/** An in-page link, e.g. sectionHref("en", "stay") → "/en#stay". */
export function sectionHref(locale: Locale, id: string) {
  return `${homePath(locale)}#${id}`;
}

/** A value written in both languages. */
export type Localized<T = string> = Record<Locale, T>;
