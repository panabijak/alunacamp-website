/**
 * Single source of truth for Aluna's business details and CTA destinations.
 *
 * Everything that would otherwise be repeated across components lives here.
 * When Sanity is connected, the SiteSettings document can override these
 * values (see src/lib/content.ts → getSiteSettings).
 *
 * `null` means "not confirmed yet" — the UI shows a [CONTENT NEEDED] marker
 * (or hides the element when placeholders are switched off).
 */

/**
 * Public site URL for canonical links, sitemap, Open Graph and structured data.
 * 1. NEXT_PUBLIC_SITE_URL — set this once Aluna has its own domain.
 * 2. On Vercel, the project's production domain (set automatically by Vercel).
 * 3. Local development.
 */
function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit || (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

export const siteConfig = {
  name: "Aluna Campsite",
  shortName: "Aluna",
  tagline: "Your little escape into nature.",
  description:
    "Aluna Campsite is a nature campsite in Lenggeng, Negeri Sembilan, about 1 hr 10 min from Kuala Lumpur. Camp beneath coconut palms with your tent provided, plus campfires, movie nights and room for the whole family.",
  url: siteUrl(),
  locale: "en_MY",

  /**
   * Address as listed on Aluna's official Google Maps place (resolved from the
   * official share link). Ask the owner to confirm before launch.
   */
  location: {
    streetAddress: "Lot 1100A, Kg Ulu Jelatok",
    locality: "Lenggeng",
    postalCode: "71750",
    region: "Negeri Sembilan",
    country: "Malaysia",
    countryCode: "MY",
    /** Short form for hero / headers. */
    short: "Lenggeng, Negeri Sembilan",
  },

  maps: {
    /** Official Google Maps location supplied by Aluna (tracking params removed). */
    url: "https://maps.app.goo.gl/65fop6kV58h9Usgt5",
    /** Keyless embed of the same place, used in the location section. */
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent(
        "Aluna Campsite, Lot 1100A, Kg Ulu Jelatok, 71750 Lenggeng, Negeri Sembilan",
      ) +
      "&output=embed",
  },

  contact: {
    /** International format without "+" or spaces. */
    whatsappNumber: "601133458593" as string | null,
    /** How the number is shown on the page. */
    whatsappDisplay: "+60 11-3345 8593",
    whatsappMessage: "Hi Aluna! I'd like to ask about Aluna Campsite.",
    phone: null as string | null,
    email: null as string | null,
  },

  /** Confirmed by Aluna. */
  stay: {
    checkIn: "3:00 pm",
    checkOut: "12:00 pm",
    /** schema.org format */
    checkInTime: "15:00",
    checkOutTime: "12:00",
  },

  /** Measured by Aluna (Google Maps, midday, KL → Aluna). Traffic varies. */
  travel: {
    fromKualaLumpur: "about 1 hr 10 min",
  },

  booking: {
    /** External booking system URL, once Aluna has one. Falls back to WhatsApp, then #visit. */
    url: null as string | null,
  },

  social: {
    instagram: "https://www.instagram.com/alunacampsite/" as string | null,
    tiktok: "https://www.tiktok.com/@aluna.campsite" as string | null,
    threads: "https://www.threads.com/@alunacampsite" as string | null,
    facebook: null as string | null,
    /** Aluna's "First-Time Camping Checklist" post (resolved from the Threads share link). */
    firstTimeChecklistPost: "https://www.threads.com/@alunacampsite/post/DgHIWuiEyqs" as
      string | null,
  },
} as const;

export type SiteConfig = typeof siteConfig;
