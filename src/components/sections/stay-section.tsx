import { siteConfig } from "@/config/site";
import { tentRentals } from "@/content/tent-rentals";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getAccommodations, getAddOns } from "@/lib/content";
import { localizePrice } from "@/lib/localize";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import {
  AccommodationCard,
  Price,
  UpcomingAccommodationRow,
} from "@/components/cards/accommodation-card";
import { AddOnsList } from "@/components/cards/add-ons-panel";

/** Pitch photo shown for an open package that has no cover photo of its own yet. */
const PITCH_SRC = "/assets/aluna/campsite/tent-pitches-under-palms.jpg";

/** A ruled sub-block on the olive ground: its name on the left half, its rows on the right. */
function SubBlock({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-6 gap-y-6 border-t border-butter-100/20 pt-6 md:pt-8 lg:grid-cols-12"
    >
      <div className="lg:col-span-6">
        <h3 id={id} className="text-h3 italic">
          {title}
        </h3>
        <div className="mt-3 max-w-sm text-butter-100/75">{note}</div>
      </div>
      <div className="lg:col-span-6">{children}</div>
    </section>
  );
}

/**
 * Stays and prices on the olive ground: the large butter title, the open
 * campsites and clubhouse rooms as framed cards, then tent rental, add-ons, what's coming and the small
 * print as ruled sub-blocks.
 */
export async function StaySection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { stay } = dict;
  const pitchImage = localImage(PITCH_SRC, dict.images.pitch);
  const [accommodations, addOns] = await Promise.all([
    getAccommodations(locale),
    getAddOns(locale),
  ]);
  if (accommodations.length === 0) return null;

  const open = accommodations.filter((a) => a.status === "open");
  const upcoming = accommodations.filter((a) => a.status !== "open");
  return (
    <Section id="stay" tone="olive" aria-labelledby="stay-title">
      <div className="container-page">
        <SectionHeading
          id="stay-title"
          tone="dark"
          title={
            <>
              <span className="script">{stay.titleScript}</span> {stay.titleRest}
            </>
          }
          aside={<p>{stay.intro}</p>}
        />

        <div className="mt-14 grid gap-x-6 gap-y-6 md:mt-20 md:grid-cols-2 xl:grid-cols-3">
          {open.map((item, i) => (
            <AccommodationCard
              key={item.id}
              item={item}
              locale={locale}
              fallbackImage={pitchImage}
              tint={i % 2 === 0 ? "butter" : "sage"}
            />
          ))}
        </div>

        <div className="mt-20 space-y-14 md:mt-28 md:space-y-20">
          <SubBlock id="tent-rental-title" title={stay.tentRental} note={stay.tentRentalNote}>
            <ul className="border-t border-butter-100/20">
              {tentRentals
                .map((source) => localizePrice(source, locale))
                .map((option) => (
                  <li
                    key={option.label}
                    className="flex items-baseline justify-between gap-4 border-b border-butter-100/20 py-4"
                  >
                    <span className="font-serif text-h4">{option.label}</span>
                    <span className="whitespace-nowrap">
                      <Price option={option} locale={locale} />
                      <span className="text-butter-100/70"> {stay.tentRentalUnit}</span>
                    </span>
                  </li>
                ))}
            </ul>
          </SubBlock>

          {addOns.length > 0 && (
            <SubBlock id="add-ons-title" title={stay.addOns} note={stay.addOnsNote}>
              <AddOnsList addOns={addOns} />
            </SubBlock>
          )}

          {upcoming.length > 0 && (
            <SubBlock id="upcoming-title" title={stay.comingSoon} note={stay.comingSoonNote}>
              <ul className="border-t border-butter-100/20">
                {upcoming.map((item) => (
                  <UpcomingAccommodationRow key={item.id} item={item} locale={locale} />
                ))}
              </ul>
            </SubBlock>
          )}

          <SubBlock id="good-to-know-title" title={stay.goodToKnow} note={stay.goodToKnowNote}>
            <div className="max-w-xl space-y-4 text-lead text-butter-100/90">
              <p>
                {stay.goodToKnowBody(
                  siteConfig.stay.checkIn[locale],
                  siteConfig.stay.checkOut[locale],
                )}
              </p>
            </div>
          </SubBlock>
        </div>
      </div>
    </Section>
  );
}
