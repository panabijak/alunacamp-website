import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getAccommodations } from "@/lib/content";
import { formatRM } from "@/lib/format";
import { localImage } from "@/lib/images";
import { SectionLabel } from "@/components/layout/section-heading";

/** Photographs used here; the gallery wall skips them so none shows twice. */
export const introImages = {
  tall: localImage(
    "/assets/aluna/gallery/palm-fronds-and-hills.jpg",
    "Coconut palm fronds framing a view over the campsite towards green hills",
  ),
  small: localImage(
    "/assets/aluna/gallery/coconuts.jpg",
    "Looking up at a cluster of coconuts on a palm",
  ),
};

/**
 * A statement made only of confirmed facts. It inks in word by word as it
 * crosses the screen (pure CSS, scrubbed to the scrollbar, see
 * `statement-word` in globals.css) and reads in full at rest, without support
 * and under reduced motion.
 */
const statement =
  "Coconut palms, open lawns and forested hills on the horizon. Campfires and movie nights after dark, games on the grass by day. Bring your people. The tent, air mattress and air pillow are included.";

/**
 * Screen two: what Aluna is, in one statement, then a tall and a small
 * photograph with three figures between them (travel time, the lowest camp
 * price, check-in), each read from the site's confirmed details.
 */
export async function IntroSection() {
  const accommodations = await getAccommodations();
  const words = statement.split(" ");
  // Spread the words across 36% of the statement's pass through the screen.
  const step = `${(36 / words.length).toFixed(3)}%`;

  const lowest = accommodations
    .filter((a) => a.status === "open")
    .flatMap((a) =>
      (a.pricing ?? []).map((option) => ({ option, name: a.name, unit: a.priceUnit })),
    )
    .sort((a, b) => a.option.price - b.option.price)[0];

  const { travel, stay } = siteConfig;
  const travelTime = travel.fromKualaLumpur.replace(/^about /, "");

  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream-50 section-y">
      <div className="container-page">
        <SectionLabel index="01" as="h2" id="about-title">
          About Aluna
        </SectionLabel>

        <p
          className="mt-12 max-w-[25em] font-serif text-statement text-charcoal-900 [view-timeline-name:--statement] md:mt-20 lg:mt-24"
          style={{ "--step": step } as React.CSSProperties}
        >
          {words.map((word, i) => (
            <span key={i} className="statement-word" style={{ "--i": i } as React.CSSProperties}>
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="mt-16 grid gap-x-6 gap-y-12 md:mt-24 md:grid-cols-12 lg:mt-32">
          <div className="relative aspect-4/5 overflow-hidden bg-cream-200 md:col-span-6 lg:col-span-5">
            <Image
              src={introImages.tall.src}
              alt={introImages.tall.alt}
              fill
              placeholder="blur"
              blurDataURL={introImages.tall.blurDataURL}
              sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-12 md:col-span-6 md:col-start-7">
            <dl className="border-t border-charcoal-900/15">
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-charcoal-900/15 py-6 md:grid-cols-1 md:py-7 lg:grid-cols-2">
                <dt className="pt-2 label text-charcoal-600">From Kuala Lumpur</dt>
                <dd>
                  <span className="block font-serif text-figure">{travelTime}</span>
                  <span className="mt-2 block text-charcoal-600">By car, give or take traffic</span>
                </dd>
              </div>
              {lowest && (
                <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-charcoal-900/15 py-6 md:grid-cols-1 md:py-7 lg:grid-cols-2">
                  <dt className="pt-2 label text-charcoal-600">Camp packages from</dt>
                  <dd>
                    <data value={lowest.option.price} className="block font-serif text-figure">
                      {formatRM(lowest.option.price)}
                    </data>
                    <span className="mt-2 block text-charcoal-600">
                      {lowest.name}
                      {lowest.unit ? `, ${lowest.unit}` : ""}
                      {lowest.option.originalPrice !== undefined &&
                        ` (promo, usually ${formatRM(lowest.option.originalPrice)})`}
                    </span>
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-charcoal-900/15 py-6 md:grid-cols-1 md:py-7 lg:grid-cols-2">
                <dt className="pt-2 label text-charcoal-600">Check-in</dt>
                <dd>
                  <time dateTime={stay.checkInTime} className="block font-serif text-figure">
                    {stay.checkIn}
                  </time>
                  <span className="mt-2 block text-charcoal-600">
                    Check-out by <time dateTime={stay.checkOutTime}>{stay.checkOut}</time>
                  </span>
                </dd>
              </div>
            </dl>

            <div className="relative aspect-square w-[calc(50%-0.75rem)] self-end overflow-hidden bg-cream-200">
              <Image
                src={introImages.small.src}
                alt={introImages.small.alt}
                fill
                placeholder="blur"
                blurDataURL={introImages.small.blurDataURL}
                sizes="(min-width: 1440px) 320px, (min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
