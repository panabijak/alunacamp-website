import { siteConfig } from "@/config/site";
import { homePath, localeMeta, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";

/**
 * schema.org Campground (a LocalBusiness subtype) for local SEO.
 * Only confirmed facts are included — add telephone, geo and
 * amenityFeature once Aluna confirms them.
 */
export async function campgroundJsonLd(locale: Locale) {
  const settings = await getSiteSettings(locale);
  const { location, social, phone, email } = settings;
  const sameAs = [social?.instagram, social?.tiktok, social?.threads, social?.facebook].filter(
    Boolean,
  );

  return {
    "@context": "https://schema.org",
    "@type": "Campground",
    "@id": `${siteConfig.url}/#campground`,
    name: siteConfig.name,
    description: settings.seo?.description ?? getDictionary(locale).meta.description,
    url: `${siteConfig.url}${homePath(locale) === "/" ? "" : homePath(locale)}`,
    availableLanguage: Object.values(localeMeta).map((meta) => meta.htmlLang),
    image: `${siteConfig.url}/assets/aluna/hero/mountain-path-morning.jpg`,
    hasMap: settings.mapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.streetAddress,
      addressLocality: location.locality,
      postalCode: location.postalCode,
      addressRegion: location.region,
      addressCountry: siteConfig.countryCode,
    },
    checkinTime: settings.checkInTime,
    checkoutTime: settings.checkOutTime,
    currenciesAccepted: "MYR",
    ...(phone ? { telephone: phone } : {}),
    ...(email ? { email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Serialise JSON-LD safely for a <script> tag (escapes "<" to prevent XSS). */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
