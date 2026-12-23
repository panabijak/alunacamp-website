/**
 * GROQ queries. Each projection returns the exact shape of the matching type
 * in src/types/content.ts, so Sanity and local content are interchangeable.
 *
 * Every query takes $lang ("ms" or "en"). Bahasa Melayu text lives in the
 * optional "...Ms" fields next to the English ones; when a BM field is empty
 * the English text is shown, so nothing renders blank.
 */

/** BM field when $lang is "ms" and it is filled in, otherwise the English one. */
const t = (field: string) => `select($lang == "ms" => coalesce(${field}Ms, ${field}), ${field})`;

/** Image projection → ImageAsset (served from cdn.sanity.io via next/image). */
const image = `{
  "src": asset->url,
  "alt": coalesce(${t("alt")}, ""),
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "blurDataURL": asset->metadata.lqip
}`;

export const accommodationsQuery = `*[_type == "accommodation" && defined(slug.current)] | order(displayOrder asc) {
  "id": _id,
  "name": ${t("name")},
  "slug": slug.current,
  "summary": ${t("summary")},
  status,
  "coverImage": coverImage${image},
  "gallery": gallery[]${image},
  "features": select($lang == "ms" && count(featuresMs) > 0 => featuresMs, features),
  pricing[]{ "label": ${t("label")}, price, originalPrice },
  "priceUnit": ${t("priceUnit")},
  "priceNote": ${t("priceNote")},
  "bookingCta": bookingCta{ "label": ${t("label")}, href },
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const addOnsQuery = `*[_type == "addOn"] | order(displayOrder asc) {
  "id": _id,
  "name": ${t("name")},
  price,
  "unit": ${t("unit")},
  "note": ${t("note")},
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const facilitiesQuery = `*[_type == "facility"] | order(displayOrder asc) {
  "id": _id,
  "name": ${t("name")},
  "description": ${t("description")},
  icon,
  "image": image${image},
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const activitiesQuery = `*[_type == "activity"] | order(displayOrder asc) {
  "id": _id,
  "name": ${t("name")},
  "description": ${t("description")},
  "image": image${image},
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const galleryQuery = `*[_type == "galleryImage" && defined(image.asset)] | order(displayOrder asc) {
  "id": _id,
  ...image${image},
  "caption": ${t("caption")},
  category,
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const faqsQuery = `*[_type == "faq"] | order(displayOrder asc) {
  "id": _id,
  "question": ${t("question")},
  "answer": ${t("answer")},
  category,
  "displayOrder": coalesce(displayOrder, 0)
}`;

export const activeAnnouncementQuery = `*[_type == "announcement" && active == true] | order(publishDate desc)[0] {
  "id": _id,
  "title": ${t("title")},
  "content": ${t("content")},
  "image": image${image},
  publishDate,
  active
}`;
