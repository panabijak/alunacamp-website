import { siteConfig } from "@/config/site";
import { sectionHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * CTA destinations, resolved from site config so no component hardcodes a URL.
 * WhatsApp messages are pre-filled in the visitor's language.
 */

export function getWhatsAppHref(message: string) {
  const number = siteConfig.contact.whatsappNumber;
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getDirectionsHref() {
  return siteConfig.maps.url;
}

/**
 * "Book your stay": external booking system → WhatsApp (with a pre-filled
 * booking message) → the visit section of the page. Swap the order here when
 * booking goes live. Pass a package name to pre-fill it in the message.
 */
export function getBookingHref(locale: Locale, packageName?: string) {
  return (
    siteConfig.booking.url ??
    getWhatsAppHref(getDictionary(locale).whatsapp.booking(packageName)) ??
    sectionHref(locale, "visit")
  );
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}
