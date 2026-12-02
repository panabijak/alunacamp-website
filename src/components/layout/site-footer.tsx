import Link from "next/link";
import { cacheLife } from "next/cache";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";

/** Cached so the prerendered shell can include the year without request-time IO. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass =
  "inline-flex items-center gap-1.5 text-cream-50/80 transition-colors hover:text-cream-50";

export function SiteFooter() {
  const { location, contact, social } = siteConfig;
  const whatsappHref = getWhatsAppHref();
  const socials = [
    { label: "Instagram", href: social.instagram },
    { label: "TikTok", href: social.tiktok },
    { label: "Threads", href: social.threads },
    { label: "Facebook", href: social.facebook },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="grain bg-forest-950 text-cream-50">
      <div className="container-page pt-16 pb-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark className="h-18 md:h-20" />
            <p className="mt-6 max-w-xs font-serif text-2xl leading-snug text-cream-50/90 italic">
              A little closer to nature.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="mb-4 eyebrow font-sans text-cream-50/55">Explore</h2>
            <ul className="space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="mb-4 eyebrow font-sans text-cream-50/55">Visit</h2>
            <address className="leading-relaxed text-cream-50/80 not-italic">
              {siteConfig.name}
              <br />
              {location.streetAddress}
              <br />
              {location.postalCode} {location.locality}
              <br />
              {location.region}, {location.country}
            </address>
            <a
              href={getDirectionsHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} mt-4 font-medium text-cream-50`}
            >
              Get Directions <ArrowUpRightIcon className="size-4" />
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>

          <div className="md:col-span-3">
            <h2 className="mb-4 eyebrow font-sans text-cream-50/55">Contact</h2>
            <ul className="space-y-2.5">
              {whatsappHref && (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    WhatsApp {contact.whatsappDisplay}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone}`} className={linkClass}>
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className={linkClass}>
                    {contact.email}
                  </a>
                </li>
              )}
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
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

        <div className="mt-16 flex flex-col gap-3 border-t border-cream-50/10 pt-8 text-sm text-cream-50/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. {location.short}, {location.country}.
          </p>
          <p>Camping in Lenggeng, Negeri Sembilan</p>
        </div>
      </div>
    </footer>
  );
}
