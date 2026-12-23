import type { ComponentProps } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { getBookingHref } from "@/lib/cta";
import { ButtonLink } from "@/components/ui/button";

type BookStayButtonProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "children">;

/**
 * The primary conversion action, with one wording per language ("Tempah
 * sekarang" / "Book your stay") in the header, hero, close and phone bar. Its
 * destination comes from getBookingHref() (booking system → WhatsApp → visit
 * section), so going live with real bookings is a one-line change in
 * src/config/site.ts.
 */
export function BookStayButton({ locale, ...props }: BookStayButtonProps) {
  return (
    <ButtonLink href={getBookingHref(locale)} locale={locale} {...props}>
      {getDictionary(locale).book}
    </ButtonLink>
  );
}
