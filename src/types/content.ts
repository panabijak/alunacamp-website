import type { Localized } from "@/i18n/config";

/**
 * Content types shared by the local fallback content (src/content) and the
 * Sanity data layer (src/lib/sanity). They mirror the Sanity schemas in
 * studio/schemaTypes — keep them in sync when a schema changes.
 */

/** A render-ready image, whatever its source (local file or Sanity CDN). */
export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
};

export type AccommodationStatus = "open" | "coming-soon" | "unavailable";

/** One price line, e.g. "4 pax — RM159 (usual RM199)". Amounts in Malaysian ringgit. */
export type PriceOption = {
  /** e.g. "2 pax", "End room". Omit when there is only one option. */
  label?: string;
  price: number;
  /** Usual price, shown crossed out while a promo price applies. */
  originalPrice?: number;
};

export type Accommodation = {
  id: string;
  name: string;
  slug: string;
  /** One or two sentences shown on cards. */
  summary: string;
  status: AccommodationStatus;
  coverImage?: ImageAsset;
  gallery?: ImageAsset[];
  features?: string[];
  pricing?: PriceOption[];
  /** What a price covers, e.g. "per night" or "per room, per night". */
  priceUnit?: string;
  /** Extra pricing info shown under the prices, e.g. "Breakfast RM10 per person". */
  priceNote?: string;
  bookingCta?: { label: string; href?: string };
  displayOrder: number;
};

/** Optional extra that can be added to a stay (BBQ pit, mattress…). */
export type AddOn = {
  id: string;
  name: string;
  price: number;
  /** e.g. "per kg", "per 5 pcs" */
  unit?: string;
  note?: string;
  displayOrder: number;
};

export type Facility = {
  id: string;
  name: string;
  description?: string;
  /** Key of an icon in components/ui/icons.tsx */
  icon?: string;
  image?: ImageAsset;
  displayOrder: number;
};

export type Activity = {
  id: string;
  name: string;
  description?: string;
  image?: ImageAsset;
  displayOrder: number;
};

export type GalleryCategory = "campsite" | "nature" | "moments" | "facilities" | "activities";

export type GalleryImage = ImageAsset & {
  id: string;
  caption?: string;
  category: GalleryCategory;
  displayOrder: number;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category?: string;
  displayOrder: number;
};

export type Announcement = {
  id: string;
  title: string;
  content?: string;
  image?: ImageAsset;
  publishDate?: string;
  active: boolean;
};

/* ---------------------------------------------------------------------------
 * Local content is written in both languages (src/content). These "source"
 * types hold each text as { ms, en }; src/lib/localize.ts turns them into the
 * plain types above for one language, so components never handle both.
 * ------------------------------------------------------------------------- */

type Text = Localized;

export type LocalizedImage = Omit<ImageAsset, "alt"> & { alt: Text };

export type PriceOptionSource = Omit<PriceOption, "label"> & { label?: Text };

export type AccommodationSource = Omit<
  Accommodation,
  | "name"
  | "summary"
  | "coverImage"
  | "gallery"
  | "features"
  | "pricing"
  | "priceUnit"
  | "priceNote"
  | "bookingCta"
> & {
  name: Text;
  summary: Text;
  coverImage?: LocalizedImage;
  gallery?: LocalizedImage[];
  features?: Localized<string[]>;
  pricing?: PriceOptionSource[];
  priceUnit?: Text;
  priceNote?: Text;
  bookingCta?: { label: Text; href?: string };
};

export type AddOnSource = Omit<AddOn, "name" | "unit" | "note"> & {
  name: Text;
  unit?: Text;
  note?: Text;
};

export type FacilitySource = Omit<Facility, "name" | "description" | "image"> & {
  name: Text;
  description?: Text;
  image?: LocalizedImage;
};

export type ActivitySource = Omit<Activity, "name" | "description" | "image"> & {
  name: Text;
  description?: Text;
  image?: LocalizedImage;
};

export type GalleryImageSource = Omit<GalleryImage, "alt" | "caption"> & {
  alt: Text;
  caption?: Text;
};
