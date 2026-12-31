import { accommodation } from "./accommodation";
import { activity } from "./activity";
import { addOn } from "./addOn";
import { clubhousePhoto } from "./clubhousePhoto";
import { facility } from "./facility";
import { galleryImage } from "./galleryImage";
import { siteSettings } from "./siteSettings";
import { tentRental } from "./tentRental";

/**
 * Everything listed here is shown on the website. FAQs (./faq) and
 * announcements (./announcement) are written but have no section yet; add them
 * here and to the sidebar in sanity.config.ts when they do.
 */
export const schemaTypes = [
  siteSettings,
  accommodation,
  tentRental,
  addOn,
  clubhousePhoto,
  facility,
  activity,
  galleryImage,
];

export const singletonTypes = new Set(["siteSettings"]);
