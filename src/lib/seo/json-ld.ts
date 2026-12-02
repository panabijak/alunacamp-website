import { siteConfig } from "@/config/site";

/**
 * schema.org Campground (a LocalBusiness subtype) for local SEO.
 * Only confirmed facts are included — add telephone, priceRange, geo,
 * openingHours and amenityFeature once Aluna confirms them.
 */
export function campgroundJsonLd() {
  const { location, maps, social, contact } = siteConfig;
  const sameAs = [social.instagram, social.tiktok, social.facebook].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Campground",
    "@id": `${siteConfig.url}/#campground`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/assets/aluna/hero/mountain-path-morning.jpg`,
    hasMap: maps.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.streetAddress,
      addressLocality: location.locality,
      postalCode: location.postalCode,
      addressRegion: location.region,
      addressCountry: location.countryCode,
    },
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Serialise JSON-LD safely for a <script> tag (escapes "<" to prevent XSS). */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
