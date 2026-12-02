import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getAccommodations } from "@/lib/content";
import { formatRM } from "@/lib/format";
import { localImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/layout/section-heading";

/** Photographs used here; the gallery grid skips them so none shows twice. */
export const introImages = {
  tall: localImage(
    "/assets/aluna/gallery/palm-fronds-and-hills.jpg",
    "Coconut palm fronds framing a view over the campsite towards green hills",
  ),
  small: localImage(
    "/assets/aluna/gallery/lizard-on-coconut-palm.jpg",
    "A small lizard resting on a coconut palm beneath a cluster of green coconuts",
  ),
};

/**
 * A statement made only of confirmed facts. It inks in word by word as it
 * crosses the screen (pure CSS, scrubbed to the scrollbar, see
 * `statement-word` in globals.css) and reads in full at rest, without support
 * and under reduced motion. The words in `highlight` get the lime marker.
 */
const statement =
  "Coconut palms, open lawns and forested hills on the horizon. Campfires and movie nights after dark, games on the grass by day. Bring your people. The tent, air mattress and air pillow are included.";
const highlight = "Bring your people.";

/**
 * Screen two: what Aluna is in one centred statement, then a symmetrical row:
 * a photograph either side of a framed card holding three figures (travel
 * time, the lowest camp price, check-in), read from confirmed details.
 */
export async function IntroSection() {
  const accommodations = await getAccommodations();
  const words = statement.split(" ");
  const start = statement.slice(0, statement.indexOf(highlight)).split(" ").length - 1;
  const end = start + highlight.split(" ").length;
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

  const figures = [
    {
      label: "From Kuala Lumpur",
      value: travelTime,
      note: "By car, give or take traffic",
    },
    lowest && {
      label: "Camp packages from",
      value: <data value={lowest.option.price}>{formatRM(lowest.option.price)}</data>,
      note: `${lowest.name}${lowest.unit ? `, ${lowest.unit}` : ""}${
        lowest.option.originalPrice !== undefined
          ? ` (promo, usually ${formatRM(lowest.option.originalPrice)})`
          : ""
      }`,
    },
    {
      label: "Check-in",
      value: <time dateTime={stay.checkInTime}>{stay.checkIn}</time>,
      note: `Check-out by ${stay.checkOut}`,
    },
  ].filter(Boolean) as { label: string; value: React.ReactNode; note: string }[];

  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream-50 section-y">
      <div className="container-page">
        <SectionLabel as="h2" id="about-title">
          About Aluna
        </SectionLabel>

        <p
          className="mx-auto mt-10 max-w-[22em] text-center font-serif text-statement text-charcoal-900 [view-timeline-name:--statement] md:mt-14"
          style={{ "--step": step } as React.CSSProperties}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className={cn("statement-word", i >= start && i < end && "mark-lime italic")}
              style={{ "--i": i } as React.CSSProperties}
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        <div className="mt-16 grid items-center gap-x-6 gap-y-6 md:mt-24 md:grid-cols-12 lg:mt-28">
          <div className="relative aspect-4/5 overflow-hidden rounded-photo bg-cream-200 md:col-span-4">
            <Image
              src={introImages.tall.src}
              alt={introImages.tall.alt}
              fill
              placeholder="blur"
              blurDataURL={introImages.tall.blurDataURL}
              sizes="(min-width: 1440px) 430px, (min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="card-outer bg-butter-100 text-olive-900 md:col-span-4">
            <div className="card-inner">
              <span
                aria-hidden="true"
                className="absolute top-5 right-5 size-2 rounded-full bg-olive-900 md:top-6 md:right-6"
              />
              <dl className="divide-y divide-olive-900/20">
                {figures.map((f) => (
                  <div key={f.label} className="py-5 first:pt-0 last:pb-0">
                    <dt className="label text-olive-800/80">{f.label}</dt>
                    <dd className="mt-1">
                      <span className="block font-serif text-figure">{f.value}</span>
                      <span className="mt-1.5 block text-sm text-olive-800/80">{f.note}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="relative hidden aspect-4/5 overflow-hidden rounded-photo bg-cream-200 md:col-span-4 md:block">
            <Image
              src={introImages.small.src}
              alt={introImages.small.alt}
              fill
              placeholder="blur"
              blurDataURL={introImages.small.blurDataURL}
              sizes="(min-width: 1440px) 430px, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
