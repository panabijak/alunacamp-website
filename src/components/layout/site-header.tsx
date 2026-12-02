import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getBookingHref, getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { Wordmark } from "@/components/ui/wordmark";

/**
 * Solid header on the page ground with a hairline: the same at every scroll
 * position, never see-through over a photograph.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-(--header-height) border-b border-(--border) bg-cream-50 text-charcoal-900">
      <div className="container-page flex h-full items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${siteConfig.name}, home`}>
          <Wordmark />
        </Link>

        <MainNav items={mainNav} />

        <div className="flex items-center gap-2">
          {/* On phones the booking button lives in the bottom action bar instead. */}
          <BookStayButton size="sm" className="hidden sm:inline-flex" />
          <MobileMenu
            items={mainNav}
            bookingHref={getBookingHref()}
            directionsHref={getDirectionsHref()}
            whatsappHref={getWhatsAppHref()}
            locationLabel={`${siteConfig.location.locality}, ${siteConfig.location.region}, ${siteConfig.location.country}`}
          />
        </div>
      </div>
    </header>
  );
}
