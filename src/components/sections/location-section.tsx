import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/layout/section-heading";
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
    <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 border-b border-charcoal-900/15 py-5 sm:grid-cols-2">
      <dt className="pt-1 label text-charcoal-600">{label}</dt>
      <dd className="text-lead leading-snug">{children}</dd>
    </div>
  );
}

/**
 * Where Aluna is and how to get there. The village and town are set large as
 * the page's one type moment, linked to the map; then the path photograph and
 * the practical details as ruled rows on the split line.
 */
export function LocationSection() {
  const { location, contact, stay, travel } = siteConfig;
  const whatsappHref = getWhatsAppHref();
  const directionsHref = getDirectionsHref();
  const village = location.streetAddress.split(",").at(-1)?.trim();

  return (
    <Section id="visit" tone="cream" aria-labelledby="visit-title">
      <div className="container-page">
        <SectionLabel index="06">Visit</SectionLabel>

        <h2 id="visit-title" className="mt-12 text-h2 md:mt-20 lg:mt-24">
          Getting here
        </h2>
        <p className="mt-4 font-serif text-display md:mt-6">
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

        <div className="mt-14 grid gap-x-6 gap-y-10 md:mt-20 lg:grid-cols-12">
          <div className="relative aspect-4/3 overflow-hidden bg-cream-200 md:aspect-16/9 lg:col-span-6 lg:aspect-4/3">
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

          <div className="lg:col-span-6">
            <dl className="border-t border-charcoal-900/15">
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
                    className="link-draw"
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

            <ButtonLink href={directionsHref} variant="link" className="mt-9">
              Get directions <ArrowUpRightIcon />
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
