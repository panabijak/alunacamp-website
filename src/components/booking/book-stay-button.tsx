import type { ComponentProps } from "react";
import { getBookingHref } from "@/lib/cta";
import { ButtonLink } from "@/components/ui/button";

type BookStayButtonProps = Omit<ComponentProps<typeof ButtonLink>, "href" | "children"> & {
  label?: string;
};

/**
 * The primary conversion action. Its destination comes from getBookingHref()
 * (booking system → WhatsApp → visit section), so going live with real
 * bookings is a one-line change in src/config/site.ts.
 */
export function BookStayButton({ label = "Book Your Stay", ...props }: BookStayButtonProps) {
  return (
    <ButtonLink href={getBookingHref()} {...props}>
      {label}
    </ButtonLink>
  );
}
