import { accommodation } from "./accommodation";
import { activity } from "./activity";
import { addOn } from "./addOn";
import { announcement } from "./announcement";
import { facility } from "./facility";
import { faq } from "./faq";
import { galleryImage } from "./galleryImage";
import { siteSettings } from "./siteSettings";

export const schemaTypes = [
  siteSettings,
  accommodation,
  addOn,
  facility,
  activity,
  galleryImage,
  faq,
  announcement,
];

export const singletonTypes = new Set(["siteSettings"]);
