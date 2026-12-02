import { accommodation } from "./accommodation";
import { activity } from "./activity";
import { announcement } from "./announcement";
import { facility } from "./facility";
import { faq } from "./faq";
import { galleryImage } from "./galleryImage";
import { siteSettings } from "./siteSettings";

export const schemaTypes = [
  siteSettings,
  accommodation,
  facility,
  activity,
  galleryImage,
  faq,
  announcement,
];

export const singletonTypes = new Set(["siteSettings"]);
