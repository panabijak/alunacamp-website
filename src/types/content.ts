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
  /** Free text so pricing can be expressed however the business needs ("From RM…/night"). */
  price?: string;
  bookingCta?: { label: string; href?: string };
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
