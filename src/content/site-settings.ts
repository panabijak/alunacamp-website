import type { SiteSettingsSource } from "@/types/content";

/**
 * Aluna's business details, confirmed by Aluna. Fallback until Sanity is
 * connected; after that, edit them in the Studio under Site settings.
 *
 * Leave out what is not confirmed yet: the page hides it, or shows a
 * [CONTENT NEEDED] marker.
 */
export const siteSettings: SiteSettingsSource = {
  /** As listed on Aluna's official Google Maps place. */
  location: {
    streetAddress: "Lot 1100A, Kg Ulu Jelatok",
    locality: "Lenggeng",
    postalCode: "71750",
    region: "Negeri Sembilan",
  },
  /** Official Google Maps location supplied by Aluna (tracking params removed). */
  mapsUrl: "https://maps.app.goo.gl/65fop6kV58h9Usgt5",
  /** Measured by Aluna (Google Maps, midday). The page adds "about" / "kira-kira". */
  travelTime: { en: "1 hr 10 min", ms: "1 jam 10 minit" },
  checkInTime: "15:00",
  checkOutTime: "12:00",
  whatsapp: "601133458593",
  social: {
    instagram: "https://www.instagram.com/alunacampsite/",
    tiktok: "https://www.tiktok.com/@aluna.campsite",
    threads: "https://www.threads.com/@alunacampsite",
    /** Aluna's "First-Time Camping Checklist" post (resolved from the Threads share link). */
    firstTimeChecklistPost: "https://www.threads.com/@alunacampsite/post/DgHIWuiEyqs",
  },
};
