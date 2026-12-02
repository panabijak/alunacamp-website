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

/** Pre-filled WhatsApp booking message, so guests send everything Aluna needs in one go. */
function bookingMessage(packageName?: string) {
  return [
    `Hi Aluna! I'd like to book ${packageName ? `${packageName} at ` : "a stay at "}Aluna Campsite.`,
    "",
    "Date:",
    "Number of guests:",
  ].join("\n");
}

/**
 * "Book Your Stay": external booking system → WhatsApp → the visit/contact
 * section on the homepage. Swap the order here when booking goes live.
 * Pass a package name to pre-fill it in the WhatsApp message.
 */
export function getBookingHref(packageName?: string) {
  return siteConfig.booking.url ?? getWhatsAppHref(bookingMessage(packageName)) ?? "/#visit";
}

export function isExternalHref(href: string) {
  return /^https?:\/\//.test(href);
}
