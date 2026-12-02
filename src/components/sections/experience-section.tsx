import Image from "next/image";
import { getActivities, getFacilities } from "@/lib/content";
import { localImage } from "@/lib/images";
import { showContentPlaceholders } from "@/lib/placeholders";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContentNeeded } from "@/components/ui/content-needed";
import { facilitiesListComplete } from "@/content/facilities";

/**
 * The detail strip: four square photographs of time spent at Aluna. The
 * gallery wall skips any of these, so no photograph shows twice.
 */
export const experienceStrip = [
  localImage(
    "/assets/aluna/gallery/friends-taking-in-the-view.jpg",
    "Friends sitting together, looking out over the treetops",
  ),
  localImage(
    "/assets/aluna/gallery/open-garden-lawn.jpg",
    "An open, sunny lawn with young trees and coconut palms at Aluna",
  ),
  localImage(
    "/assets/aluna/gallery/evening-grill-overlook.jpg",
    "Two people by a charcoal grill on a terrace overlooking the hills at dusk",
  ),
  localImage(
    "/assets/aluna/gallery/night-grounds.jpg",
    "The campsite lawn and paths softly lit at dusk, with hills behind",
  ),
];

export async function ExperienceSection() {
  const [activities, facilities] = await Promise.all([getActivities(), getFacilities()]);
  if (activities.length === 0 && facilities.length === 0 && !showContentPlaceholders) return null;

  return (
    <Section id="experience" tone="cream" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          title="Things to do"
          aside={
            <p className="text-lead">
              Campfires, movie nights and games on the lawn, with room for the whole family.
            </p>
          }
        />

        {activities.length > 0 ? (
          <ul className="mt-10 grid gap-x-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 sm:[&>li:nth-child(-n+2)]:border-t lg:[&>li:nth-child(-n+3)]:border-t">
            {activities.map((activity) => (
              <li key={activity.id} className="border-b border-(--border) py-4 first:border-t">
                <h3 className="font-sans font-medium">{activity.name}</h3>
                {activity.description && (
                  <p className="mt-1 text-charcoal-600">{activity.description}</p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <ContentNeeded className="mt-8">
            Confirmed activities at Aluna, added as Activity documents in Sanity
          </ContentNeeded>
        )}

        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-6">
          {experienceStrip.map((image) => (
            <li key={image.src} className="relative aspect-square overflow-hidden bg-cream-200">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder="blur"
                blurDataURL={image.blurDataURL}
                sizes="(min-width: 1280px) 290px, (min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>

        <div
          id="facilities"
          className="mt-16 grid scroll-mt-(--header-height) gap-x-6 gap-y-6 md:mt-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <h3 className="text-h3">On site</h3>
            <p className="mt-2 max-w-sm text-charcoal-600">
              What you&apos;ll find when you arrive.
            </p>
          </div>
          <div className="lg:col-span-8">
            {facilities.length > 0 && (
              <ul className="grid gap-x-6 sm:grid-cols-2 sm:[&>li:nth-child(-n+2)]:border-t">
                {facilities.map((facility) => (
                  <li key={facility.id} className="border-b border-(--border) py-4 first:border-t">
                    <h4 className="font-sans font-medium">{facility.name}</h4>
                    {facility.description && (
                      <p className="mt-1 text-charcoal-600">{facility.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {!facilitiesListComplete && (
              <ContentNeeded className="mt-5">
                {facilities.length > 0
                  ? "Rest of the facilities list (e.g. showers, parking, electricity)"
                  : "Confirmed facilities list (name + short description for each), added as Facility documents in Sanity"}
              </ContentNeeded>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
