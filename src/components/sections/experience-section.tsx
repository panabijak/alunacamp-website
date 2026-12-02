import Image from "next/image";
import { getActivities, getFacilities } from "@/lib/content";
import { localImage } from "@/lib/images";
import { showContentPlaceholders } from "@/lib/placeholders";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContentNeeded } from "@/components/ui/content-needed";
import { facilitiesListComplete } from "@/content/facilities";

/** Shown here; not in the gallery set, so it never repeats. */
const experienceImage = localImage(
  "/assets/aluna/gallery/friends-taking-in-the-view.jpg",
  "Friends sitting together, looking out over the treetops",
);

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Things to do as a numbered index beside one tall photograph, then what's on
 * site as a ruled sub-block on the same split line.
 */
export async function ExperienceSection() {
  const [activities, facilities] = await Promise.all([getActivities(), getFacilities()]);
  if (activities.length === 0 && facilities.length === 0 && !showContentPlaceholders) return null;

  return (
    <Section id="experience" tone="cream" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          index="03"
          label="Things to do"
          id="experience-title"
          title="Campfires, games and movie nights"
          aside={
            <p>
              Games on the lawn by day, the fire and the projector after dark, with room for the
              whole family.
            </p>
          }
        />

        <div className="mt-14 grid gap-x-6 gap-y-12 md:mt-20 md:grid-cols-12">
          <div className="relative aspect-4/5 overflow-hidden bg-cream-200 md:col-span-6 lg:col-span-5">
            <Image
              src={experienceImage.src}
              alt={experienceImage.alt}
              fill
              placeholder="blur"
              blurDataURL={experienceImage.blurDataURL}
              sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_65%]"
            />
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {activities.length > 0 ? (
              <ol className="border-t border-charcoal-900/15">
                {activities.map((activity, i) => (
                  <li
                    key={activity.id}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-charcoal-900/15 py-4 lg:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.25fr)] lg:items-baseline lg:gap-x-6"
                  >
                    <span
                      aria-hidden="true"
                      className="pt-1.5 label text-charcoal-500 tabular-nums lg:pt-0"
                    >
                      {pad(i + 1)}
                    </span>
                    <h3 className="font-serif text-h4">{activity.name}</h3>
                    {activity.description && (
                      <p className="col-start-2 mt-1 text-charcoal-600 lg:col-start-3 lg:mt-0">
                        {activity.description}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <ContentNeeded>
                Confirmed activities at Aluna, added as Activity documents in Sanity
              </ContentNeeded>
            )}
          </div>
        </div>

        <section
          id="facilities"
          aria-labelledby="facilities-title"
          className="mt-20 grid scroll-mt-(--header-height) gap-x-6 gap-y-6 border-t border-charcoal-900/15 pt-6 md:mt-28 md:grid-cols-12 md:pt-8"
        >
          <div className="md:col-span-6">
            <h3 id="facilities-title" className="text-h3">
              On site
            </h3>
            <p className="mt-3 max-w-sm text-charcoal-600">
              What you&apos;ll find when you arrive.
            </p>
          </div>
          <div className="md:col-span-6">
            {facilities.length > 0 && (
              <ul className="border-t border-charcoal-900/15">
                {facilities.map((facility) => (
                  <li key={facility.id} className="border-b border-charcoal-900/15 py-4">
                    <h4 className="font-serif text-h4">{facility.name}</h4>
                    {facility.description && (
                      <p className="mt-1.5 max-w-lg text-charcoal-600">{facility.description}</p>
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
        </section>
      </div>
    </Section>
  );
}
