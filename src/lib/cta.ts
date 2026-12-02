import { siteConfig } from "@/config/site";

/**
 * CTA destinations, resolved from site config so no component hardcodes a URL.
 */

export function getWhatsAppHref(message: string = siteConfig.contact.whatsappMessage) {
  const number = siteConfig.contact.whatsappNumber;
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getDirectionsHref() {
  return siteConfig.maps.url;
}

/**
 * "Book Your Stay": external booking system → WhatsApp → the visit/contact
 * section on the homepage. Swap the order here when booking goes live.
 */
export function getBookingHref() {
  return (
    siteConfig.booking.url ??
    getWhatsAppHref("Hi Aluna! I'd like to book a camping stay.") ??
    "/#visit"
  );
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}
