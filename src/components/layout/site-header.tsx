import Link from "next/link";
import { getMainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { homePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { getBookingHref, getWhatsAppHref } from "@/lib/cta";
import { HeaderFrame } from "@/components/navigation/header-frame";
import { MainNav } from "@/components/navigation/main-nav";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { Wordmark } from "@/components/ui/wordmark";

/**
 * Site header. On wide screens the nav words sit either side of the logo,
 * which is centred; the main action closes the right side. On the homepage
 * ("overlay") it sits transparent over the hero photo and turns solid once the
 * page scrolls; elsewhere it is solid. The header itself carries no language
 * selector (it lives in the hero, the footer and the phone menu).
 */
export async function SiteHeader({
  locale,
  variant = "solid",
  languageHrefs = Object.fromEntries(locales.map((l) => [l, homePath(l)])) as Record<
    Locale,
    string
  >,
}: {
  locale: Locale;
  variant?: "overlay" | "solid";
  /** The current page in each language, for the selector in the phone menu. */
  languageHrefs?: Record<Locale, string>;
}) {
  const dict = getDictionary(locale);
  const nav = getMainNav(locale);
  const split = Math.ceil(nav.length / 2);
  const settings = await getSiteSettings(locale);

  return (
    <HeaderFrame variant={variant}>
      <div className="container-page flex h-full items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <MainNav items={nav.slice(0, split)} label={dict.nav.main} className="hidden lg:block" />

        <Link
          href={homePath(locale)}
          className="shrink-0 lg:justify-self-center"
          aria-label={dict.nav.home}
        >
          <Wordmark className="sm:h-11" />
        </Link>

        <div className="flex items-center gap-4 lg:gap-5 lg:justify-self-end xl:gap-8">
          <MainNav items={nav.slice(split)} label={dict.nav.more} className="hidden lg:block" />
          {/* Butter on the photo, olive once the header is solid. On phones
              the booking button lives in the bottom action bar instead. */}
          <BookStayButton
            locale={locale}
            size="sm"
            variant="light"
            className="hidden group-data-[solid=true]/header:bg-olive-800 group-data-[solid=true]/header:text-butter-100 group-data-[solid=true]/header:focus-visible:outline-olive-600 sm:inline-flex group-data-[solid=true]/header:pointer-fine:hover:bg-olive-950"
          />
          <MobileMenu
            locale={locale}
            items={nav}
            homeHref={homePath(locale)}
            bookingHref={getBookingHref(settings, locale)}
            bookLabel={dict.book}
            directionsHref={settings.mapsUrl}
            whatsappHref={getWhatsAppHref(settings, dict.whatsapp.general)}
            locationLabel={`${settings.location.locality}, ${settings.location.region}, ${siteConfig.country}`}
            labels={{
              open: dict.menu.open,
              close: dict.menu.close,
              dialog: dict.menu.dialog,
              nav: dict.nav.main,
              whatsapp: dict.menu.whatsapp,
              directions: dict.menu.directions,
            }}
            languageSwitcher={
              <LanguageSwitcher
                locale={locale}
                hrefs={languageHrefs}
                label={dict.language.label}
                className="-mr-2 text-olive-900"
              />
            }
          />
        </div>
      </div>
    </HeaderFrame>
  );
}
