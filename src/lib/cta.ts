import { sectionHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { SiteSettings } from "@/types/content";

/**
 * CTA destinations, resolved from Site settings so no component hardcodes a
 * URL. WhatsApp messages are pre-filled in the visitor's language.
 */

export function getWhatsAppHref(settings: SiteSettings, message: string) {
  if (!settings.whatsapp) return null;
  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * "Book your stay": external booking system → WhatsApp (with a pre-filled
 * booking message) → the visit section of the page. Pass a package name to
 * pre-fill it in the message.
 */
export function getBookingHref(settings: SiteSettings, locale: Locale, packageName?: string) {
  return (
    settings.bookingUrl ??
    getWhatsAppHref(settings, getDictionary(locale).whatsapp.booking(packageName)) ??
    sectionHref(locale, "visit")
  );
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}
