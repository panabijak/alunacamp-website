import Link from "next/link";
import { cacheLife } from "next/cache";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { ContentNeeded } from "@/components/ui/content-needed";
import { Wordmark } from "@/components/ui/wordmark";

/** Cached so the prerendered shell can include the year without request-time IO. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "link-quiet text-charcoal-700 transition-colors hover:text-charcoal-900";
const headClass = "label text-charcoal-500";

/**
 * Footer on the page ground: the address set large and linked to the map on
 * the left half, the pages and contacts from the split line, then Aluna's logo
 * set large and the legal row.
 */
export function SiteFooter() {
  const { location, contact, social, travel } = siteConfig;
  const whatsappHref = getWhatsAppHref();
  const socials = [
    { label: "Instagram", href: social.instagram },
    { label: "TikTok", href: social.tiktok },
    { label: "Threads", href: social.threads },
    { label: "Facebook", href: social.facebook },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="bg-cream-50 text-charcoal-900">
      <div className="container-page pb-28 sm:pb-10">
        <div className="grid gap-x-6 gap-y-12 border-t border-charcoal-900/15 pt-10 md:grid-cols-12 md:pt-14">
          <div className="md:col-span-6">
            <h2 className={headClass}>Find us</h2>
            <a
              href={getDirectionsHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block link-draw font-serif text-[1.875rem] leading-[1.1] md:text-[2.5rem]"
            >
              <address className="inline not-italic">
                {location.streetAddress}, {location.postalCode} {location.locality},{" "}
                {location.region}
              </address>
              <span className="sr-only"> (open in Google Maps, new tab)</span>
            </a>
            <p className="mt-5 max-w-lg text-charcoal-600">
              {travel.fromKualaLumpur.replace(/^a/, "A")} by car from Kuala Lumpur. Check-in from{" "}
              {siteConfig.stay.checkIn}, check-out by {siteConfig.stay.checkOut}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:col-span-6">
            <nav aria-label="Footer">
              <h2 className={headClass}>Pages</h2>
              <ul className="mt-4 space-y-1">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={`${linkClass} inline-block py-1.5`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={headClass}>Contact</h2>
              <ul className="mt-4 space-y-1">
                {whatsappHref && (
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} inline-block py-1.5`}
                    >
                      WhatsApp
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone}`} className={`${linkClass} inline-block py-1.5`}>
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className={`${linkClass} inline-block py-1.5`}
                    >
                      {contact.email}
                    </a>
                  </li>
                )}
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkClass} inline-block py-1.5`}
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              {!whatsappHref && !contact.phone && !contact.email && (
                <ContentNeeded>WhatsApp, phone, email & social links</ContentNeeded>
              )}
            </div>
          </div>
        </div>

        {/* Decorative: the name is already in the copyright line below. */}
        <div aria-hidden="true" className="mt-20 md:mt-32">
          <Wordmark className="h-auto w-full max-w-[42rem]" />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-charcoal-900/15 pt-6 text-sm text-charcoal-600 sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}, {location.short}, {location.country}
          </p>
          {whatsappHref && <p>WhatsApp {contact.whatsappDisplay}</p>}
        </div>
      </div>
    </footer>
  );
}
