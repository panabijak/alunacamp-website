import type { Locale } from "@/i18n/config";
import type {
  Accommodation,
  AccommodationSource,
  Activity,
  ActivitySource,
  AddOn,
  AddOnSource,
  ClubhousePhoto,
  ClubhousePhotoSource,
  Facility,
  FacilitySource,
  GalleryImage,
  GalleryImageSource,
  ImageAsset,
  LocalizedImage,
  PriceOption,
  PriceOptionSource,
  SiteSettings,
  SiteSettingsSource,
  TentRental,
  TentRentalSource,
} from "@/types/content";

/** Turn local, bilingual content into the plain types for one language. */

export const localizeImage = (image: LocalizedImage, locale: Locale): ImageAsset => ({
  ...image,
  alt: image.alt[locale],
});

export const localizePrice = (option: PriceOptionSource, locale: Locale): PriceOption => ({
  ...option,
  label: option.label?.[locale],
});

export const localizeAccommodation = (
  item: AccommodationSource,
  locale: Locale,
): Accommodation => ({
  ...item,
  name: item.name[locale],
  summary: item.summary[locale],
  coverImage: item.coverImage && localizeImage(item.coverImage, locale),
  gallery: item.gallery?.map((image) => localizeImage(image, locale)),
  features: item.features?.[locale],
  pricing: item.pricing?.map((option) => localizePrice(option, locale)),
  priceUnit: item.priceUnit?.[locale],
  priceNote: item.priceNote?.[locale],
  bookingCta: item.bookingCta && { ...item.bookingCta, label: item.bookingCta.label[locale] },
});

export const localizeAddOn = (item: AddOnSource, locale: Locale): AddOn => ({
  ...item,
  name: item.name[locale],
  unit: item.unit?.[locale],
  note: item.note?.[locale],
});

export const localizeFacility = (item: FacilitySource, locale: Locale): Facility => ({
  ...item,
  name: item.name[locale],
  description: item.description?.[locale],
});

export const localizeActivity = (item: ActivitySource, locale: Locale): Activity => ({
  ...item,
  name: item.name[locale],
  description: item.description?.[locale],
});

export const localizeGalleryImage = (item: GalleryImageSource, locale: Locale): GalleryImage => ({
  ...item,
  alt: item.alt[locale],
  caption: item.caption?.[locale],
});

export const localizeTentRental = (item: TentRentalSource, locale: Locale): TentRental => ({
  ...item,
  label: item.label[locale],
});

export const localizeClubhousePhoto = (
  item: ClubhousePhotoSource,
  locale: Locale,
): ClubhousePhoto => ({
  ...item,
  alt: item.alt[locale],
  caption: item.caption?.[locale],
});

export const localizeSiteSettings = (item: SiteSettingsSource, locale: Locale): SiteSettings => ({
  ...item,
  travelTime: item.travelTime[locale],
});
