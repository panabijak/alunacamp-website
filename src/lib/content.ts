import { accommodations as localAccommodations } from "@/content/accommodations";
import { activities as localActivities } from "@/content/activities";
import { addOns as localAddOns } from "@/content/add-ons";
import { clubhousePhotos } from "@/content/clubhouse";
import { facilities as localFacilities } from "@/content/facilities";
import { galleryImages as localGallery } from "@/content/gallery";
import type { Locale } from "@/i18n/config";
import {
  localizeAccommodation,
  localizeActivity,
  localizeAddOn,
  localizeFacility,
  localizeGalleryImage,
} from "@/lib/localize";
import { isSanityConfigured } from "@/lib/sanity/env";
import { sanityFetch } from "@/lib/sanity/fetch";
import {
  accommodationsQuery,
  activitiesQuery,
  addOnsQuery,
  facilitiesQuery,
  galleryQuery,
} from "@/lib/sanity/queries";
import { byDisplayOrder } from "@/lib/utils";
import type { Accommodation, Activity, AddOn, Facility, GalleryImage } from "@/types/content";

/**
 * Content access for pages and sections, in one language.
 *
 * - Sanity not configured → local fallback content (src/content), localised.
 * - Sanity configured → CMS content. Queries pick the Bahasa Melayu field when
 *   it is filled in and fall back to the English one. An empty collection
 *   stays empty, so editors stay in control; sections render their empty state.
 * - Sanity request fails → local fallback, so the page never breaks.
 */
async function load<T extends { displayOrder: number }>(
  query: string,
  tag: string,
  locale: Locale,
  fallback: () => T[],
): Promise<T[]> {
  if (!isSanityConfigured) return fallback().sort(byDisplayOrder);
  const data = await sanityFetch<T[]>(query, { lang: locale }, [tag]);
  return (data ?? fallback()).filter(Boolean).sort(byDisplayOrder);
}

export const getAccommodations = (locale: Locale) =>
  load<Accommodation>(accommodationsQuery, "accommodation", locale, () =>
    localAccommodations.map((item) => localizeAccommodation(item, locale)),
  );

export const getFacilities = (locale: Locale) =>
  load<Facility>(facilitiesQuery, "facility", locale, () =>
    localFacilities.map((item) => localizeFacility(item, locale)),
  );

export const getActivities = (locale: Locale) =>
  load<Activity>(activitiesQuery, "activity", locale, () =>
    localActivities.map((item) => localizeActivity(item, locale)),
  );

export const getGalleryImages = (locale: Locale) =>
  load<GalleryImage>(galleryQuery, "galleryImage", locale, () =>
    localGallery.map((item) => localizeGalleryImage(item, locale)),
  );

/** Local only for now: Sanity has no clubhouse collection yet. */
export const getClubhousePhotos = async (locale: Locale): Promise<GalleryImage[]> =>
  clubhousePhotos.map((item) => localizeGalleryImage(item, locale)).sort(byDisplayOrder);

export const getAddOns = (locale: Locale) =>
  load<AddOn>(addOnsQuery, "addOn", locale, () =>
    localAddOns.map((item) => localizeAddOn(item, locale)),
  );
