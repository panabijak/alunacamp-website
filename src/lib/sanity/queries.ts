/**
 * GROQ queries. Each projection returns the exact shape of the matching type
 * in src/types/content.ts, so Sanity and local content are interchangeable.
 */

/** Image projection → ImageAsset (served from cdn.sanity.io via next/image). */
const image = `{
  "src": asset->url,
  "alt": coalesce(alt, ""),
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "blurDataURL": asset->metadata.lqip
}`;

export const accommodationsQuery = `*[_type == "accommodation" && defined(slug.current)] | order(displayOrder asc) {
  "id": _id,
  name,
  "slug": slug.current,
  summary,
  status,
  "coverImage": coverImage${image},
  "gallery": gallery[]${image},
  features,
  pricing[]{ label, price, originalPrice },
  priceUnit,
  priceNote,
  bookingCta,
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const addOnsQuery = `*[_type == "addOn"] | order(displayOrder asc) {
  "id": _id,
  name,
  price,
  unit,
  note,
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const facilitiesQuery = `*[_type == "facility"] | order(displayOrder asc) {
  "id": _id,
  name,
  description,
  icon,
  "image": image${image},
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const activitiesQuery = `*[_type == "activity"] | order(displayOrder asc) {
  "id": _id,
  name,
  description,
  "image": image${image},
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const galleryQuery = `*[_type == "galleryImage" && defined(image.asset)] | order(displayOrder asc) {
  "id": _id,
  ...image${image},
  caption,
  category,
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const faqsQuery = `*[_type == "faq"] | order(displayOrder asc) {
  "id": _id,
  question,
  answer,
  category,
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const activeAnnouncementQuery = `*[_type == "announcement" && active == true] | order(publishDate desc)[0] {
  "id": _id,
  title,
  content,
  "image": image${image},
  publishDate,
  active
}`;
