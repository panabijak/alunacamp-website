import { accommodations as localAccommodations } from "@/content/accommodations";
import { activities as localActivities, facilities as localFacilities } from "@/content/facilities";
import { galleryImages as localGallery } from "@/content/gallery";
import { isSanityConfigured } from "@/lib/sanity/env";
import { sanityFetch } from "@/lib/sanity/fetch";
import {
  accommodationsQuery,
  activitiesQuery,
  facilitiesQuery,
  galleryQuery,
} from "@/lib/sanity/queries";
import { byDisplayOrder } from "@/lib/utils";
import type { Accommodation, Activity, Facility, GalleryImage } from "@/types/content";

/**
 * Content access for pages and sections.
 *
 * - Sanity not configured → local fallback content (src/content).
 * - Sanity configured → CMS content. An empty collection stays empty, so
 *   editors stay in control; sections render their empty state.
 * - Sanity request fails → local fallback, so the page never breaks.
 */
async function load<T extends { displayOrder: number }>(
  query: string,
  tag: string,
  fallback: T[],
): Promise<T[]> {
  if (!isSanityConfigured) return [...fallback].sort(byDisplayOrder);
  const data = await sanityFetch<T[]>(query, {}, [tag]);
  return (data ?? fallback).filter(Boolean).sort(byDisplayOrder);
}

export const getAccommodations = () =>
  load<Accommodation>(accommodationsQuery, "accommodation", localAccommodations);

export const getFacilities = () => load<Facility>(facilitiesQuery, "facility", localFacilities);

export const getActivities = () => load<Activity>(activitiesQuery, "activity", localActivities);

export const getGalleryImages = () =>
  load<GalleryImage>(galleryQuery, "galleryImage", localGallery);
