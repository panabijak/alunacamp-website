import { siteConfig } from "@/config/site";
import { getDirectionsHref, getWhatsAppHref } from "@/lib/cta";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon, ChatIcon, MapPinIcon } from "@/components/ui/icons";

export function LocationSection() {
  const { location, contact, maps } = siteConfig;
  const whatsappHref = getWhatsAppHref();

  const details: { term: string; value: React.ReactNode }[] = [
    {
      term: "Address",
      value: (
        <address className="not-italic">
          {location.streetAddress}, {location.postalCode} {location.locality}, {location.region},{" "}
          {location.country}
        </address>
      ),
    },
    {
      term: "Getting here",
      value: (
        <span>
          {siteConfig.travel.fromKualaLumpur.replace(/^a/, "A")} by car from Kuala Lumpur, depending
          on traffic.
        </span>
      ),
    },
    {
      term: "Check-in & check-out",
      value: (
        <span>
          <span className="whitespace-nowrap">Check-in {siteConfig.stay.checkIn}</span> ·{" "}
          <span className="whitespace-nowrap">Check-out {siteConfig.stay.checkOut}</span>
        </span>
      ),
    },
    {
      term: "Contact",
      value: whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-charcoal-900/25 underline-offset-4 hover:decoration-charcoal-900"
        >
          WhatsApp {contact.whatsappDisplay}
        </a>
      ) : contact.phone ? (
        <span>{contact.phone}</span>
      ) : (
        <ContentNeeded>WhatsApp number</ContentNeeded>
      ),
    },
  ];

  return (
    <Section id="visit" tone="cream" aria-labelledby="visit-title">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="visit-title"
            eyebrow="Visit"
            title={
              <>
                Find your way <em className="font-light">to Aluna.</em>
              </>
            }
            intro={
              <p className="flex items-start gap-2">
                <MapPinIcon className="mt-1 size-5 shrink-0 text-ember-600" />
                {siteConfig.name}, {location.locality}, {location.region}, {location.country}
              </p>
            }
          />

          <dl className="mt-10 reveal divide-y divide-(--border) border-y border-(--border)">
            {details.map((d) => (
              <div
                key={d.term}
                className="grid gap-1 py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="text-sm font-medium text-charcoal-500">{d.term}</dt>
                <dd className="text-charcoal-800">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex reveal flex-wrap gap-3">
            <ButtonLink href={getDirectionsHref()} size="lg">
              Get Directions <ArrowUpRightIcon />
            </ButtonLink>
            {whatsappHref && (
              <ButtonLink href={whatsappHref} variant="outline" size="lg">
                <ChatIcon /> WhatsApp Aluna
              </ButtonLink>
            )}
          </div>
        </div>

        <div className="reveal lg:col-span-7">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-cream-200 shadow-soft ring-1 ring-(--border) lg:aspect-auto lg:h-full lg:min-h-[32rem]">
            {/* Shown if the embedded map can't load (offline, blocked, or before it arrives). */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <MapPinIcon className="size-8 text-ember-600" />
              <p className="font-serif text-xl">{siteConfig.name}</p>
              <a
                href={getDirectionsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-forest-700 underline underline-offset-4"
              >
                Open in Google Maps
              </a>
            </div>
            <iframe
              title={`Map showing the location of ${siteConfig.name}`}
              src={maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[15%]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
