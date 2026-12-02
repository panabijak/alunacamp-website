import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getBookingHref, getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { HeaderFrame } from "@/components/navigation/header-frame";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { Wordmark } from "@/components/ui/wordmark";

/**
 * Site header. On the homepage ("overlay") it sits transparent over the hero
 * photo and turns solid cream once the page scrolls; elsewhere it is solid.
 */
export function SiteHeader({ variant = "solid" }: { variant?: "overlay" | "solid" }) {
  return (
    <HeaderFrame variant={variant}>
      <div className="container-page flex h-full items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${siteConfig.name}, home`}>
          <Wordmark className="sm:h-11" />
        </Link>

        <MainNav items={mainNav} />

        <div className="flex items-center gap-2">
          {/* Cream on the photo, forest green once the header is solid. On phones
              the booking button lives in the bottom action bar instead. */}
          <BookStayButton
            size="sm"
            variant="light"
            className="hidden group-data-[solid=true]/header:bg-forest-800 group-data-[solid=true]/header:text-cream-50 group-data-[solid=true]/header:focus-visible:outline-forest-600 sm:inline-flex group-data-[solid=true]/header:pointer-fine:hover:bg-forest-900"
          />
          <MobileMenu
            items={mainNav}
            bookingHref={getBookingHref()}
            directionsHref={getDirectionsHref()}
            whatsappHref={getWhatsAppHref()}
            locationLabel={`${siteConfig.location.locality}, ${siteConfig.location.region}, ${siteConfig.location.country}`}
          />
        </div>
      </div>
    </HeaderFrame>
  );
}
