import Image from "next/image";
import { getActivities } from "@/lib/content";
import { localImage } from "@/lib/images";
import { showContentPlaceholders } from "@/lib/placeholders";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContentNeeded } from "@/components/ui/content-needed";

/** Moments captured at Aluna — visual storytelling only, not a list of activities. */
const moments = [
  localImage(
    "/assets/aluna/gallery/friends-taking-in-the-view.jpg",
    "Friends sitting together, looking out over the treetops",
  ),
  localImage(
    "/assets/aluna/hero/sunset-over-the-hills.jpg",
    "Golden sunset over the hills and valley around Aluna",
  ),
  localImage(
    "/assets/aluna/gallery/night-grounds.jpg",
    "The campsite lawn and paths softly lit at dusk, with hills behind",
  ),
];
const captions = ["Slow afternoons", "Golden hour", "Quiet evenings"];

export async function ExperienceSection() {
  const activities = await getActivities();
  if (activities.length === 0 && !showContentPlaceholders) return null;

  return (
    // Follows "Why Aluna" on the same cream background, so it only needs bottom spacing.
    <Section
      id="experience"
      tone="cream"
      spaced={false}
      aria-labelledby="experience-title"
      className="pb-20 md:pb-28 xl:pb-34"
    >
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title={
            <>
              Days that move at <em className="font-light">nature&apos;s pace.</em>
            </>
          }
          intro="Mornings under the palms, wide skies in the afternoon and calm evenings outdoors."
        />

        {activities.length > 0 ? (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
              <li key={activity.id} className="reveal">
                {activity.image && (
                  <div className="relative aspect-4/3 overflow-hidden rounded-xl">
                    <Image
                      src={activity.image.src}
                      alt={activity.image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <h3 className="mt-5 text-h3">{activity.name}</h3>
                {activity.description && (
                  <p className="mt-2 text-charcoal-600">{activity.description}</p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <>
            {/* Horizontal photo strip — swipeable on mobile, a three-up row on desktop. */}
            <ul
              tabIndex={0}
              aria-label="Moments at Aluna"
              className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:scroll-px-0 md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
            >
              {moments.map((img, i) => (
                <li key={img.src} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                  <figure className="reveal">
                    <div
                      className={`relative overflow-hidden rounded-xl ${i === 1 ? "aspect-3/4 md:mt-12" : "aspect-3/4"}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        placeholder="blur"
                        blurDataURL={img.blurDataURL}
                        sizes="(min-width: 768px) 33vw, 78vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 font-serif text-lg italic">
                      {captions[i]}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <ContentNeeded className="mt-8">
              Confirmed activities at Aluna, added as Activity documents in Sanity
            </ContentNeeded>
          </>
        )}
      </div>
    </Section>
  );
}
