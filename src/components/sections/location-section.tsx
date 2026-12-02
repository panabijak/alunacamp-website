import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const image = localImage(
  "/assets/aluna/campsite/path-to-the-bell-tent.jpg",
  "A paved path through shady trees leading to a white bell tent on the lawn",
);

/**
 * Screen two: where Aluna is and how to get there. The village and town are
 * set large as the page's one type moment, linked to the map.
 */
export function LocationSection() {
  const { location, contact, stay, travel } = siteConfig;
  const whatsappHref = getWhatsAppHref();
  const directionsHref = getDirectionsHref();
  const village = location.streetAddress.split(",").at(-1)?.trim();

  return (
    <Section id="visit" tone="cream" aria-labelledby="visit-title">
      <div className="container-page">
        <h2 id="visit-title" className="text-h2">
          Getting here
        </h2>
        <p className="mt-3 font-serif text-display md:mt-4">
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

        <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-12">
          <div className="bg-cream-100 p-6 sm:p-10 lg:col-span-6 lg:p-12">
            <dl className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
              <div>
                <dt className="label text-charcoal-600">Address</dt>
                <dd className="mt-2 text-lg leading-snug">
                  <address className="not-italic">
                    {location.streetAddress}, {location.postalCode} {location.locality},{" "}
                    {location.region}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="label text-charcoal-600">From Kuala Lumpur</dt>
                <dd className="mt-2 text-lg leading-snug">
                  {travel.fromKualaLumpur.replace(/^a/, "A")} by car, depending on traffic
                </dd>
              </div>
              <div>
                <dt className="label text-charcoal-600">Check-in and check-out</dt>
                <dd className="mt-2 text-lg leading-snug">
                  In from <time dateTime={stay.checkInTime}>{stay.checkIn}</time>, out by{" "}
                  <time dateTime={stay.checkOutTime}>{stay.checkOut}</time>
                </dd>
              </div>
              <div>
                <dt className="label text-charcoal-600">Questions</dt>
                <dd className="mt-2 text-lg leading-snug">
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
                </dd>
              </div>
            </dl>

            <ButtonLink href={directionsHref} variant="link" className="mt-9">
              Get directions <ArrowUpRightIcon />
            </ButtonLink>
          </div>

          <div className="relative aspect-4/3 overflow-hidden bg-cream-200 lg:col-span-6">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover object-[40%_60%]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
