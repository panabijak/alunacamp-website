import Link from "next/link";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getBookingHref, getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { HeaderFrame } from "@/components/navigation/header-frame";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { Wordmark } from "@/components/ui/wordmark";
import { cn } from "@/lib/utils";

export function SiteHeader({ variant = "solid" }: { variant?: "overlay" | "solid" }) {
  const bookingHref = getBookingHref();

  return (
    <HeaderFrame variant={variant}>
      <div className="container-page flex h-full items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <Wordmark className="sm:h-11" />
        </Link>

        <MainNav items={mainNav} />

        <div className="flex items-center gap-2">
          <Link
            href={bookingHref}
            className={cn(
              buttonVariants({ size: "sm" }),
              "px-4 sm:px-5",
              // Cream on the photo, forest green once the header is solid.
              "bg-cream-50 text-charcoal-900 group-data-[solid=true]/header:bg-forest-800 group-data-[solid=true]/header:text-cream-50 hover:bg-white group-data-[solid=true]/header:hover:bg-forest-700",
            )}
            {...(/^https?:/.test(bookingHref)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Your Stay</span>
          </Link>
          <MobileMenu
            items={mainNav}
            bookingHref={bookingHref}
            directionsHref={getDirectionsHref()}
            whatsappHref={getWhatsAppHref()}
            locationLabel={`${siteConfig.location.locality}, ${siteConfig.location.region}, ${siteConfig.location.country}`}
          />
        </div>
      </div>
    </HeaderFrame>
  );
}
