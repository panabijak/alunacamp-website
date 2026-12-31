import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getAccommodations, getSiteSettings } from "@/lib/content";
import { formatRM, formatTime } from "@/lib/format";
import { localImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { SectionLabel } from "@/components/layout/section-heading";

/** Photographs used here; the gallery grid skips them so none shows twice. */
export const introImageSrc = {
  tall: "/assets/aluna/gallery/palm-fronds-and-hills.jpg",
  small: "/assets/aluna/gallery/lizard-on-coconut-palm.jpg",
};

/**
 * A statement made only of confirmed facts. It inks in word by word as it
 * crosses the screen (pure CSS, scrubbed to the scrollbar, see
 * `statement-word` in globals.css) and reads in full at rest, without support
 * and under reduced motion. The words of the dictionary's `highlight` get the
 * lime marker. (The statement itself lives in the dictionaries.)
 */

/**
 * Screen two: what Aluna is in one centred statement, then a symmetrical row:
 * a photograph either side of a framed card holding three figures (travel
 * time, the lowest camp price, check-in), read from confirmed details.
 */
export async function IntroSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { statement, highlight } = dict.about;
  const tall = localImage(introImageSrc.tall, dict.images.introTall);
  const small = localImage(introImageSrc.small, dict.images.introSmall);
  const [accommodations, { travelTime, checkInTime, checkOutTime }] = await Promise.all([
    getAccommodations(locale),
    getSiteSettings(locale),
  ]);
  const words = statement.split(" ");
  const start = statement.slice(0, statement.indexOf(highlight)).split(" ").length - 1;
  const end = start + highlight.split(" ").length;
  // Spread the words across 36% of the statement's pass through the screen.
  const step = `${(36 / words.length).toFixed(3)}%`;

  const prices = accommodations
    .filter((a) => a.status === "open")
    .flatMap((a) =>
      (a.pricing ?? []).map((option) => ({ option, name: a.name, unit: a.priceUnit })),
    )
    .sort((a, b) => a.option.price - b.option.price);
  const lowest = prices[0];
  /** Every stay at that price, e.g. "Saujana, Bayu". */
  const lowestNames = prices
    .filter((p) => p.option.price === lowest?.option.price)
    .map((p) => p.name)
    .join(", ");

  const figures = [
    {
      label: dict.about.fromKL,
      value: travelTime,
      note: dict.about.byCar,
    },
    lowest && {
      label: dict.about.campingFrom,
      value: <data value={lowest.option.price}>{formatRM(lowest.option.price)}</data>,
      note: `${lowestNames}${lowest.unit ? `, ${lowest.unit}` : ""}${
        lowest.option.originalPrice !== undefined
          ? ` (${dict.about.promoUsually(formatRM(lowest.option.originalPrice))})`
          : ""
      }`,
    },
    {
      label: dict.about.checkIn,
      value: <time dateTime={checkInTime}>{formatTime(checkInTime, locale)}</time>,
      note: dict.about.checkOutBy(formatTime(checkOutTime, locale)),
    },
  ].filter(Boolean) as { label: string; value: React.ReactNode; note: string }[];

  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream-50 section-y">
      <div className="container-page">
        <SectionLabel as="h2" id="about-title">
          {dict.about.label}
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
              src={tall.src}
              alt={tall.alt}
              fill
              placeholder="blur"
              blurDataURL={tall.blurDataURL}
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
              src={small.src}
              alt={small.alt}
              fill
              placeholder="blur"
              blurDataURL={small.blurDataURL}
              sizes="(min-width: 1440px) 430px, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
