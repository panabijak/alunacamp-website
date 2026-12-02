import Image from "next/image";
import { getActivities } from "@/lib/content";
import { localImage } from "@/lib/images";
import { showContentPlaceholders } from "@/lib/placeholders";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContentNeeded } from "@/components/ui/content-needed";

/** Moments captured at Aluna — visual storytelling alongside the activity list. */
const moments = [
  {
    image: localImage(
      "/assets/aluna/gallery/friends-taking-in-the-view.jpg",
      "Friends sitting together, looking out over the treetops",
    ),
    caption: "Slow afternoons",
  },
  {
    image: localImage(
      "/assets/aluna/hero/sunset-over-the-hills.jpg",
      "Golden sunset over the hills and valley around Aluna",
    ),
    caption: "Golden hour",
  },
  {
    image: localImage(
      "/assets/aluna/gallery/night-grounds.jpg",
      "The campsite lawn and paths softly lit at dusk, with hills behind",
    ),
    caption: "Quiet evenings",
  },
];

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
          intro="Campfires and movie nights, games on the lawn, and plenty of time to do nothing at all."
        />

        {/* Horizontal photo strip — swipeable on mobile, a three-up row on desktop. */}
        <ul
          tabIndex={0}
          aria-label="Moments at Aluna"
          className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:scroll-px-0 md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
        >
          {moments.map(({ image, caption }, i) => (
            <li key={image.src} className="w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto">
              <figure className="reveal">
                <div
                  className={`relative aspect-3/4 overflow-hidden rounded-xl ${i === 1 ? "md:mt-12" : ""}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={image.blurDataURL}
                    sizes="(min-width: 768px) 33vw, 78vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-serif text-lg italic">{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {activities.length > 0 ? (
          <div className="mt-14 md:mt-20">
            <h3 className="reveal eyebrow font-sans text-ember-700">Things to do at Aluna</h3>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity, i) => (
                <li key={activity.id} className="flex reveal gap-4 border-t border-(--border) py-5">
                  <span
                    aria-hidden="true"
                    className="w-7 shrink-0 pt-0.5 font-serif text-lg font-light text-ember-700 italic"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-serif text-xl">{activity.name}</h4>
                    {activity.description && (
                      <p className="mt-1 text-charcoal-600">{activity.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ContentNeeded className="mt-8">
            Confirmed activities at Aluna, added as Activity documents in Sanity
          </ContentNeeded>
        )}
      </div>
    </Section>
  );
}
