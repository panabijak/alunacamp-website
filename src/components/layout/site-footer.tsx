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

const linkClass = "link-quiet text-butter-100/80 transition-colors hover:text-butter-100";
const headClass = "label text-butter-100/60";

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
    <footer className="bg-olive-900 text-butter-100">
      <div className="container-page pt-16 pb-28 sm:pb-10 md:pt-24">
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className={headClass}>Find us</h2>
            <a
              href={getDirectionsHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block link-draw font-serif text-[1.875rem] leading-[1.1] italic md:text-[2.5rem]"
            >
              <address className="inline not-italic">
                {location.streetAddress}, {location.postalCode} {location.locality},{" "}
                {location.region}
              </address>
              <span className="sr-only"> (open in Google Maps, new tab)</span>
            </a>
            <p className="mt-5 max-w-lg text-butter-100/70">
              {travel.fromKualaLumpur.replace(/^a/, "A")} by car from Kuala Lumpur. Check-in from{" "}
              {siteConfig.stay.checkIn}, check-out by {siteConfig.stay.checkOut}.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:col-span-6">
            <nav aria-label="Footer">
              <h2 className={headClass}>Pages</h2>
              <ul className="mt-4 space-y-2">
                {mainNav.map((item) => (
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
              <h2 className={headClass}>Contact</h2>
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
                {contact.phone && (
                  <li>
                    <a
                      href={`tel:${contact.phone}`}
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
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
                      className={`${linkClass} relative inline-block py-1.5 after:absolute after:inset-x-0 after:-inset-y-1`}
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              {!whatsappHref && !contact.phone && !contact.email && (
                <ContentNeeded tone="dark">WhatsApp, phone, email & social links</ContentNeeded>
              )}
            </div>
          </div>
        </div>

        {/* Decorative: the name is already in the copyright line below. */}
        <div aria-hidden="true" className="mt-14 flex justify-center md:mt-20">
          <Wordmark className="h-auto w-full max-w-[11rem] md:max-w-[15rem]" />
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-butter-100/20 pt-6 text-sm text-butter-100/60 sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}, {location.short}, {location.country}
          </p>
          {whatsappHref && <p>WhatsApp {contact.whatsappDisplay}</p>}
        </div>
      </div>
    </footer>
  );
}
