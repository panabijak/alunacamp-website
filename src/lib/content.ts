import { accommodations as localAccommodations } from "@/content/accommodations";
import { activities as localActivities } from "@/content/activities";
import { addOns as localAddOns } from "@/content/add-ons";
import { clubhousePhotos as localClubhousePhotos } from "@/content/clubhouse";
import { facilities as localFacilities } from "@/content/facilities";
import { galleryImages as localGallery } from "@/content/gallery";
import { siteSettings as localSiteSettings } from "@/content/site-settings";
import { tentRentals as localTentRentals } from "@/content/tent-rentals";
import type { Locale } from "@/i18n/config";
import {
  localizeAccommodation,
  localizeActivity,
  localizeAddOn,
  localizeClubhousePhoto,
  localizeFacility,
  localizeGalleryImage,
  localizeSiteSettings,
  localizeTentRental,
} from "@/lib/localize";
import { isSanityConfigured } from "@/lib/sanity/env";
import { sanityFetch } from "@/lib/sanity/fetch";
import { toImageAsset, type SanityImage } from "@/lib/sanity/image";
import {
  accommodationsQuery,
  activitiesQuery,
  addOnsQuery,
  clubhousePhotosQuery,
  facilitiesQuery,
  galleryQuery,
  siteSettingsQuery,
  tentRentalsQuery,
} from "@/lib/sanity/queries";
import { byDisplayOrder } from "@/lib/utils";
import type {
  Accommodation,
  Activity,
  AddOn,
  ClubhousePhoto,
  Facility,
  GalleryImage,
  ImageAsset,
  SiteSettings,
  TentRental,
} from "@/types/content";

/**
 * Content access for pages and sections, in one language.
 *
 * - Sanity not configured → local fallback content (src/content), localised.
 * - Sanity configured → CMS content. Queries pick the Bahasa Melayu field when
 *   it is filled in and fall back to the English one. An empty collection
 *   stays empty, so editors stay in control; sections render their empty state.
 * - Sanity request fails → the error is thrown, so Next.js keeps serving the
 *   last good page (see sanityFetch).
 */
async function load<T extends { displayOrder: number }, Raw = T>(
  query: string,
  locale: Locale,
  local: () => T[],
  /** Turns a query result into T, for the types that hold photos. */
  parse: (raw: Raw) => T = (raw) => raw as unknown as T,
): Promise<T[]> {
  const items = isSanityConfigured
    ? ((await sanityFetch<Raw[]>(query, { lang: locale })) ?? []).map(parse)
    : local();
  return items.sort(byDisplayOrder);
}

type RawAccommodation = Omit<Accommodation, "coverImage" | "gallery"> & {
  coverImage?: SanityImage;
  gallery?: SanityImage[];
};

export const getAccommodations = (locale: Locale) =>
  load<Accommodation, RawAccommodation>(
    accommodationsQuery,
    locale,
    () => localAccommodations.map((item) => localizeAccommodation(item, locale)),
    (raw) => ({
      ...raw,
      coverImage: toImageAsset(raw.coverImage),
      gallery: raw.gallery?.map(toImageAsset).filter((image) => image !== undefined),
    }),
  );

export const getTentRentals = (locale: Locale) =>
  load<TentRental>(tentRentalsQuery, locale, () =>
    localTentRentals.map((item) => localizeTentRental(item, locale)),
  );

export const getAddOns = (locale: Locale) =>
  load<AddOn>(addOnsQuery, locale, () => localAddOns.map((item) => localizeAddOn(item, locale)));

export const getFacilities = (locale: Locale) =>
  load<Facility>(facilitiesQuery, locale, () =>
    localFacilities.map((item) => localizeFacility(item, locale)),
  );

export const getActivities = (locale: Locale) =>
  load<Activity>(activitiesQuery, locale, () =>
    localActivities.map((item) => localizeActivity(item, locale)),
  );

/** A photo document (gallery or clubhouse): the image's own fields move up beside the caption. */
type RawPhoto<T extends ImageAsset> = Omit<T, keyof ImageAsset> & { image: SanityImage };

/** The queries only return documents with an uploaded photo. */
const parsePhoto = <T extends ImageAsset>({ image, ...rest }: RawPhoto<T>) =>
  ({ ...rest, ...toImageAsset(image) }) as unknown as T;

export const getGalleryImages = (locale: Locale) =>
  load<GalleryImage, RawPhoto<GalleryImage>>(
    galleryQuery,
    locale,
    () => localGallery.map((item) => localizeGalleryImage(item, locale)),
    parsePhoto,
  );

export const getClubhousePhotos = (locale: Locale) =>
  load<ClubhousePhoto, RawPhoto<ClubhousePhoto>>(
    clubhousePhotosQuery,
    locale,
    () => localClubhousePhotos.map((item) => localizeClubhousePhoto(item, locale)),
    parsePhoto,
  );

/**
 * Aluna's business details. The page can't do without an address, map link and
 * times, so those fall back to the local ones if they are missing in Sanity;
 * everything else (WhatsApp, phone, social links…) is shown only when filled in.
 */
export async function getSiteSettings(locale: Locale): Promise<SiteSettings> {
  const local = localizeSiteSettings(localSiteSettings, locale);
  if (!isSanityConfigured) return local;

  const cms = await sanityFetch<Partial<SiteSettings>>(siteSettingsQuery, { lang: locale });
  if (!cms) return local;
  const { mapsUrl, travelTime, checkInTime, checkOutTime } = local;
  return {
    mapsUrl,
    travelTime,
    checkInTime,
    checkOutTime,
    ...cms,
    location: { ...local.location, ...cms.location },
  };
}
