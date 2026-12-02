import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const image = localImage(
  "/assets/aluna/campsite/path-to-the-bell-tent.jpg",
  "A paved path through shady trees leading to a white bell tent on the lawn",
);

/** One ruled fact row: the label on the left, the value on the right (stacked on phones). */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-1 py-4 first:pt-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <dt className="pt-1 label text-olive-800/80">{label}</dt>
      <dd className="text-lead leading-snug">{children}</dd>
    </div>
  );
}

/**
 * Where Aluna is and how to get there: the centred title, the village and
 * town set large as the page's one type moment (linked to the map), then the
 * path photograph beside a framed card of practical details.
 */
export function LocationSection() {
  const { location, contact, stay, travel } = siteConfig;
  const whatsappHref = getWhatsAppHref();
  const directionsHref = getDirectionsHref();
  const village = location.streetAddress.split(",").at(-1)?.trim();

  return (
    <Section id="visit" tone="cream" aria-labelledby="visit-title">
      <div className="container-page">
        <SectionHeading
          id="visit-title"
          title={
            <>
              <span className="script">Getting</span> here
            </>
          }
        />
        <p className="mt-4 text-center font-serif text-display text-charcoal-900 md:mt-6">
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet [--line:2px]"
          >
            {village ? `${village}, ` : ""}
            {location.locality}
            <span className="sr-only"> (open in Google Maps, new tab)</span>
          </a>
        </p>

        <div className="mt-14 grid gap-x-6 gap-y-4 md:mt-20 lg:grid-cols-12 lg:gap-y-6">
          <div className="relative aspect-4/3 overflow-hidden rounded-photo bg-cream-200 md:aspect-16/9 lg:col-span-6 lg:aspect-auto">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 1440px) 664px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[40%_60%]"
            />
          </div>

          <div className="card-outer bg-butter-100 text-olive-900 lg:col-span-6">
            <div className="card-inner">
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 size-2 rounded-full bg-olive-900 md:top-6 md:right-6"
              />
              <dl className="divide-y divide-olive-900/20 pr-6">
                <Row label="Address">
                  <address className="not-italic">
                    {location.streetAddress}, {location.postalCode} {location.locality},{" "}
                    {location.region}
                  </address>
                </Row>
                <Row label="From Kuala Lumpur">
                  {travel.fromKualaLumpur.replace(/^a/, "A")} by car, depending on traffic
                </Row>
                <Row label="Check-in and check-out">
                  In from <time dateTime={stay.checkInTime}>{stay.checkIn}</time>, out by{" "}
                  <time dateTime={stay.checkOutTime}>{stay.checkOut}</time>
                </Row>
                <Row label="Questions">
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative link-draw after:absolute after:inset-x-0 after:-inset-y-2.5"
                    >
                      WhatsApp {contact.whatsappDisplay}
                    </a>
                  ) : contact.phone ? (
                    <span>{contact.phone}</span>
                  ) : (
                    <ContentNeeded>WhatsApp number</ContentNeeded>
                  )}
                </Row>
              </dl>

              <ButtonLink href={directionsHref} variant="link" className="mt-8">
                Get directions <ArrowUpRightIcon />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
