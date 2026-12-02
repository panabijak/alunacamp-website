import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getAccommodations, getAddOns } from "@/lib/content";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import {
  AccommodationCard,
  UpcomingAccommodationCard,
} from "@/components/cards/accommodation-card";
import { AddOnsPanel } from "@/components/cards/add-ons-panel";

const image = localImage(
  "/assets/aluna/campsite/tent-pitches-under-palms.jpg",
  "Raised tent pitches edged in stone beneath a grove of coconut palms",
);

/**
 * Accommodation types come from the CMS (or local fallback). Open types get a
 * priced card with a booking button; the rest are listed as "coming soon".
 */
export async function StaySection() {
  const [accommodations, addOns] = await Promise.all([getAccommodations(), getAddOns()]);
  if (accommodations.length === 0) return null;

  // Full cards for anything open or already priced; compact cards for the rest.
  const priced = accommodations.filter((a) => a.status === "open" || (a.pricing?.length ?? 0) > 0);
  const upcoming = accommodations.filter((a) => !priced.includes(a));

  return (
    <Section id="stay" tone="sand" aria-labelledby="stay-title">
      <div className="container-page">
        <SectionHeading
          id="stay-title"
          eyebrow="Stay at Aluna"
          title={
            <>
              Sleep beneath <em className="font-light">the palms.</em>
            </>
          }
          intro="Camp the simple way or go Luxe. Your tent is provided either way. The clubhouse, cabins and caravans are on the way."
        />

        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <div className="relative aspect-3/2 reveal-image overflow-hidden rounded-2xl shadow-lift lg:aspect-4/5">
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
              <dl className="mt-4 grid reveal grid-cols-2 divide-x divide-(--border) rounded-xl bg-cream-50/80 py-4 ring-1 ring-(--border)">
                <div className="px-5">
                  <dt className="text-sm text-charcoal-500">Check-in</dt>
                  <dd className="mt-0.5 font-serif text-xl">{siteConfig.stay.checkIn}</dd>
                </div>
                <div className="px-5">
                  <dt className="text-sm text-charcoal-500">Check-out</dt>
                  <dd className="mt-0.5 font-serif text-xl">{siteConfig.stay.checkOut}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {priced.map((item) => (
              <AccommodationCard key={item.id} item={item} />
            ))}
            <p className="reveal px-1 text-sm text-charcoal-600">
              Prices in RM. Camp packages include a tent provided by Aluna. Bringing your own tent?
              Rates for that haven&apos;t been set yet, so just ask us. Promo prices are shown with
              the usual price crossed out; please confirm rates and availability when you book.
            </p>
          </div>
        </div>

        <div className="mt-10 md:mt-14">
          <AddOnsPanel addOns={addOns} />
        </div>

        {upcoming.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {upcoming.map((item) => (
              <UpcomingAccommodationCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
