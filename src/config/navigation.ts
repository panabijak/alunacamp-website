import { sectionHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Primary navigation, per language. Links point to sections of the homepage
 * ("/#stay" in BM, "/en#stay" in English). When secondary pages are built,
 * point each item at its route with localePath() and add "FAQ" once real
 * questions and answers exist in Sanity.
 */
export type NavItem = { label: string; href: string };

export function getMainNav(locale: Locale): NavItem[] {
  const { nav } = getDictionary(locale);
  return [
    { label: nav.stay, href: sectionHref(locale, "stay") },
    { label: nav.experience, href: sectionHref(locale, "experience") },
    { label: nav.facilities, href: sectionHref(locale, "facilities") },
    { label: nav.gallery, href: sectionHref(locale, "gallery") },
    { label: nav.firstTime, href: sectionHref(locale, "first-time") },
    { label: nav.visit, href: sectionHref(locale, "visit") },
  ];
}
