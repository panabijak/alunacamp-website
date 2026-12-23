import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { localeMeta, localePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type PageMetadataInput = {
  locale: Locale;
  title?: string;
  description?: string;
  /** Route path without the language prefix, e.g. "/stay". */
  path?: string;
};

/**
 * Per-page metadata for a page that exists in both languages: the canonical
 * URL of this language and hreflang links to the other. Open Graph / Twitter
 * defaults (including the share image) are inherited from the root layout.
 */
export function createMetadata({
  locale,
  title,
  description,
  path = "/",
}: PageMetadataInput): Metadata {
  const fallback = getDictionary(locale).meta.description;
  return {
    title,
    description: description ?? fallback,
    alternates: {
      canonical: localePath(locale, path),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, localePath(l, path)])),
        "x-default": localePath("ms", path),
      },
    },
    openGraph: {
      title: title ? `${title} · ${siteConfig.name}` : siteConfig.name,
      description: description ?? fallback,
      url: localePath(locale, path),
    },
  };
}
