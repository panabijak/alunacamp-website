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
 * Site header. On wide screens the nav words sit either side of the logo,
 * which is centred; the main action closes the right side. On the homepage
 * ("overlay") it sits transparent over the hero photo and turns solid once the
 * page scrolls; elsewhere it is solid.
 */
export function SiteHeader({ variant = "solid" }: { variant?: "overlay" | "solid" }) {
  const split = Math.ceil(mainNav.length / 2);

  return (
    <HeaderFrame variant={variant}>
      <div className="container-page flex h-full items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <MainNav items={mainNav.slice(0, split)} className="hidden lg:block" />

        <Link
          href="/"
          className="shrink-0 lg:justify-self-center"
          aria-label={`${siteConfig.name}, home`}
        >
          <Wordmark className="sm:h-11" />
        </Link>

        <div className="flex items-center gap-4 lg:gap-8 lg:justify-self-end">
          <MainNav items={mainNav.slice(split)} label="More" className="hidden lg:block" />
          {/* Butter on the photo, olive once the header is solid. On phones
              the booking button lives in the bottom action bar instead. */}
          <BookStayButton
            size="sm"
            variant="light"
            className="hidden group-data-[solid=true]/header:bg-olive-800 group-data-[solid=true]/header:text-butter-100 group-data-[solid=true]/header:focus-visible:outline-olive-600 sm:inline-flex group-data-[solid=true]/header:pointer-fine:hover:bg-olive-950"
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
