import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getActivities, getFacilities } from "@/lib/content";
import { localImage } from "@/lib/images";
import { showContentPlaceholders } from "@/lib/placeholders";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContentNeeded } from "@/components/ui/content-needed";
import { facilitiesListComplete } from "@/content/facilities";

/** Shown here; not in the gallery set, so it never repeats. */
const EXPERIENCE_SRC = "/assets/aluna/gallery/friends-taking-in-the-view.jpg";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Things to do: the centred title, then two framed cards in different tints,
 * as a stack: the photograph beside a numbered index of activities, and what's
 * on site.
 */
export async function ExperienceSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const experienceImage = localImage(EXPERIENCE_SRC, dict.images.experience);
  const [activities, facilities] = await Promise.all([
    getActivities(locale),
    getFacilities(locale),
  ]);
  if (activities.length === 0 && facilities.length === 0 && !showContentPlaceholders) return null;

  return (
    <Section id="experience" tone="cream" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          title={
            <>
              <span className="script">{dict.experience.titleScript}</span>{" "}
              {dict.experience.titleRest}
            </>
          }
          aside={<p>{dict.experience.intro}</p>}
        />

        <div className="mt-14 space-y-4 md:mt-20 md:space-y-6">
          <div className="card-outer bg-sage-200 text-olive-900">
            <div className="card-inner grid gap-x-6 gap-y-8 p-3! md:grid-cols-12 md:p-4!">
              <div className="relative aspect-4/5 overflow-hidden rounded-photo bg-cream-200 md:col-span-5">
                <Image
                  src={experienceImage.src}
                  alt={experienceImage.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={experienceImage.blurDataURL}
                  sizes="(min-width: 1440px) 530px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover object-[50%_65%]"
                />
              </div>

              <div className="px-2 pb-2 md:col-span-7 md:self-center md:px-4 lg:pr-10">
                {activities.length > 0 ? (
                  <ol className="divide-y divide-olive-900/20">
                    {activities.map((activity, i) => (
                      <li
                        key={activity.id}
                        className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 py-3.5 lg:grid-cols-[2.25rem_minmax(0,1fr)_minmax(0,1.3fr)] lg:items-baseline lg:gap-x-6"
                      >
                        <span
                          aria-hidden="true"
                          className="pt-1 font-serif text-lg text-olive-800/70 italic tabular-nums lg:pt-0"
                        >
                          {pad(i + 1)}
                        </span>
                        <h3 className="font-serif text-h4">{activity.name}</h3>
                        {activity.description && (
                          <p className="col-start-2 mt-1 text-olive-800 lg:col-start-3 lg:mt-0">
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
          </div>

          <section
            id="facilities"
            aria-labelledby="facilities-title"
            className="scroll-mt-(--header-height) card-outer bg-butter-100 text-olive-900"
          >
            <div className="card-inner grid gap-x-6 gap-y-6 lg:grid-cols-12">
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 size-2 rounded-full bg-olive-900 md:top-6 md:right-6"
              />
              <div className="lg:col-span-5">
                <h3 id="facilities-title" className="text-h3 italic">
                  {dict.experience.onSite}
                </h3>
                <p className="mt-3 max-w-sm text-olive-800">{dict.experience.onSiteNote}</p>
              </div>
              <div className="lg:col-span-7">
                {facilities.length > 0 && (
                  <ul className="divide-y divide-olive-900/20">
                    {facilities.map((facility) => (
                      <li
                        key={facility.id}
                        className="py-3.5 first:pt-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-baseline lg:gap-x-6"
                      >
                        <h4 className="font-serif text-h4">{facility.name}</h4>
                        {facility.description && (
                          <p className="mt-1 text-olive-800 lg:mt-0">{facility.description}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {!facilitiesListComplete && (
                  <ContentNeeded className="mt-5">
                    {facilities.length > 0
                      ? "Rest of the facilities list (e.g. showers, parking, prayer space, Wi-Fi)"
                      : "Confirmed facilities list (name + short description for each), added as Facility documents in Sanity"}
                  </ContentNeeded>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </Section>
  );
}
