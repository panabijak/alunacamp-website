import type { ComponentProps } from "react";
import { getBookingHref } from "@/lib/cta";
import { ButtonLink } from "@/components/ui/button";

type BookStayButtonProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "children"> & {
  label?: string;
};

/** The main action's one wording, used in the header, hero, close and phone bar. */
export const BOOK_LABEL = "Book your stay";

/**
 * The primary conversion action. Its destination comes from getBookingHref()
 * (booking system → WhatsApp → visit section), so going live with real
 * bookings is a one-line change in src/config/site.ts.
 */
export function BookStayButton({ label = BOOK_LABEL, ...props }: BookStayButtonProps) {
  return (
    <ButtonLink href={getBookingHref()} {...props}>
      {label}
    </ButtonLink>
  );
}
