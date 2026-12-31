import type { ComponentProps } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { getBookingHref } from "@/lib/cta";
import { ButtonLink } from "@/components/ui/button";

type BookStayButtonProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "children">;

/**
 * The primary conversion action, with one wording per language ("Tempah
 * sekarang" / "Book your stay") in the header, hero, close and phone bar. Its
 * destination comes from getBookingHref() (booking system → WhatsApp → visit
 * section), so going live with real bookings only takes the booking link in
 * Site settings.
 */
export async function BookStayButton({ locale, ...props }: BookStayButtonProps) {
  const settings = await getSiteSettings(locale);
  return (
    <ButtonLink href={getBookingHref(settings, locale)} locale={locale} {...props}>
      {getDictionary(locale).book}
    </ButtonLink>
  );
}
