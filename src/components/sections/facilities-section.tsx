import Image from "next/image";
import { getFacilities } from "@/lib/content";
import { localImage } from "@/lib/images";
import { showContentPlaceholders } from "@/lib/placeholders";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContentNeeded } from "@/components/ui/content-needed";
import { facilitiesListComplete } from "@/content/facilities";

const image = localImage(
  "/assets/aluna/gallery/open-garden-lawn.jpg",
  "An open, sunny lawn with young trees and coconut palms at Aluna",
);

export async function FacilitiesSection() {
  const facilities = await getFacilities();
  if (facilities.length === 0 && !showContentPlaceholders) return null;

  return (
    <Section id="facilities" tone="sand" aria-labelledby="facilities-title">
      <div className="container-page grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            id="facilities-title"
            eyebrow="Facilities"
            title={
              <>
                What you&apos;ll find <em className="font-light">on site.</em>
              </>
            }
          />
          <div className="relative mt-10 aspect-4/3 reveal-image overflow-hidden rounded-2xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          {facilities.length > 0 && (
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {facilities.map((facility) => (
                <li key={facility.id} className="reveal border-t border-sand-400/50 py-6">
                  <h3 className="font-serif text-xl">{facility.name}</h3>
                  {facility.description && (
                    <p className="mt-2 text-charcoal-600">{facility.description}</p>
                  )}
                </li>
              ))}
            </ul>
          )}

          {facilities.length > 0 && !facilitiesListComplete && (
            <ContentNeeded className="mt-6">
              Rest of the facilities list (e.g. showers, parking, electricity)
            </ContentNeeded>
          )}

          {facilities.length === 0 && (
            <div className="reveal rounded-2xl border border-dashed border-sand-500/60 p-6 sm:p-8">
              <p className="text-lead text-charcoal-600">
                The full list of on-site facilities will appear here once confirmed.
              </p>
              <ContentNeeded className="mt-5">
                Confirmed facilities list (name + short description for each), added as Facility
                documents in Sanity
              </ContentNeeded>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
