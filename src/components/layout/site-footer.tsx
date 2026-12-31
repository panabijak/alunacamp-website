import Link from "next/link";
import { cacheLife } from "next/cache";
import { getMainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { homePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { getWhatsAppHref } from "@/lib/cta";
import { formatPhone, formatTime } from "@/lib/format";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ContentNeeded } from "@/components/ui/content-needed";
import { Wordmark } from "@/components/ui/wordmark";

/** Cached so the prerendered shell can include the year without request-time IO. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "link-quiet text-butter-100/80 transition-colors hover:text-butter-100";
const headClass = "label text-butter-100/60";

/**
 * Footer on the page ground: the address set large and linked to the map on
 * the left half, the pages and contacts from the split line, then Aluna's logo
 * set large and the legal row.
 */
export async function SiteFooter({
  locale,
  languageHrefs = Object.fromEntries(locales.map((l) => [l, homePath(l)])) as Record<
    Locale,
    string
  >,
}: {
  locale: Locale;
  /** The current page in each language, for the selector in the legal row. */
  languageHrefs?: Record<Locale, string>;
}) {
  const dict = getDictionary(locale);
  const settings = await getSiteSettings(locale);
  const { location, whatsapp, phone, email, social } = settings;
  const whatsappHref = getWhatsAppHref(settings, dict.whatsapp.general);
  const socials = [
    { label: "Instagram", href: social?.instagram },
    { label: "TikTok", href: social?.tiktok },
    { label: "Threads", href: social?.threads },
    { label: "Facebook", href: social?.facebook },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="bg-olive-900 text-butter-100">
      <div className="container-page pt-16 pb-28 sm:pb-10 md:pt-24">
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className={headClass}>{dict.footer.findUs}</h2>
            <a
              href={settings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block link-draw font-serif text-[1.875rem] leading-[1.1] italic md:text-[2.5rem]"
            >
              <address className="inline not-italic">
                {location.streetAddress}, {location.postalCode} {location.locality},{" "}
                {location.region}
              </address>
              <span className="sr-only"> {dict.a11y.openMaps}</span>
            </a>
            <p className="mt-5 max-w-lg text-butter-100/70">
              {dict.footer.travelLine(
                settings.travelTime,
                formatTime(settings.checkInTime, locale),
                formatTime(settings.checkOutTime, locale),
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:col-span-6">
            <nav aria-label={dict.nav.footer}>
              <h2 className={headClass}>{dict.footer.pages}</h2>
              <ul className="mt-4 space-y-2">
                {getMainNav(locale).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={headClass}>{dict.footer.contact}</h2>
              <ul className="mt-4 space-y-2">
                {whatsappHref && (
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      WhatsApp
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a
                      href={`tel:${phone}`}
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      {phone}
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a
                      href={`mailto:${email}`}
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      {email}
                    </a>
                  </li>
                )}
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              {!whatsappHref && !phone && !email && (
                <ContentNeeded tone="dark">WhatsApp, phone, email & social links</ContentNeeded>
              )}
            </div>
          </div>
        </div>

        {/* Decorative: the name is already in the copyright line below. */}
        <div aria-hidden="true" className="mt-14 flex justify-center md:mt-20">
          <Wordmark className="h-auto w-full max-w-[11rem] md:max-w-[15rem]" />
        </div>

        <div className="mt-10 flex flex-col gap-x-6 gap-y-2 border-t border-butter-100/20 pt-4 text-sm text-butter-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}, {location.locality}, {location.region},{" "}
            {siteConfig.country}
          </p>
          <LanguageSwitcher
            locale={locale}
            hrefs={languageHrefs}
            label={dict.language.label}
            className="-ml-2 text-butter-100 sm:ml-0"
          />
          {whatsapp && <p>WhatsApp {formatPhone(whatsapp)}</p>}
        </div>
      </div>
    </footer>
  );
}
