import { siteConfig } from "@/config/site";
import { tentRentals } from "@/content/tent-rentals";
import { getAccommodations, getAddOns } from "@/lib/content";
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
const pitchImage = localImage(
  "/assets/aluna/campsite/tent-pitches-under-palms.jpg",
  "Raised tent pitches edged in stone beneath a grove of coconut palms",
);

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
 * camps and rooms as framed cards, then tent rental, add-ons, what's coming and the small
 * print as ruled sub-blocks.
 */
export async function StaySection() {
  const [accommodations, addOns] = await Promise.all([getAccommodations(), getAddOns()]);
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
              <span className="script">Stays</span> and prices
            </>
          }
          aside={
            <p>
              Camp prices are for the pitch only: bring your own tent or rent one from us. Or stay
              in an air-conditioned clubhouse room. All prices in RM.
            </p>
          }
        />

        <div className="mt-14 grid gap-x-6 gap-y-6 md:mt-20 md:grid-cols-2">
          {open.map((item, i) => (
            <AccommodationCard
              key={item.id}
              item={item}
              fallbackImage={pitchImage}
              tint={i % 2 === 0 ? "butter" : "sage"}
            />
          ))}
        </div>

        <div className="mt-20 space-y-14 md:mt-28 md:space-y-20">
          <SubBlock id="tent-rental-title" title="Tent rental" note="Add a tent to your pitch.">
            <ul className="border-t border-butter-100/20">
              {tentRentals.map((option) => (
                <li
                  key={option.label}
                  className="flex items-baseline justify-between gap-4 border-b border-butter-100/20 py-4"
                >
                  <span className="font-serif text-h4">{option.label}</span>
                  <Price option={option} />
                </li>
              ))}
            </ul>
          </SubBlock>

          {addOns.length > 0 && (
            <SubBlock
              id="add-ons-title"
              title="Add-ons"
              note="Extras for your stay. Mention them when you book."
            >
              <AddOnsList addOns={addOns} />
            </SubBlock>
          )}

          {upcoming.length > 0 && (
            <SubBlock
              id="upcoming-title"
              title="Coming soon"
              note="More ways to stay at Aluna are being built."
            >
              <ul className="border-t border-butter-100/20">
                {upcoming.map((item) => (
                  <UpcomingAccommodationRow key={item.id} item={item} />
                ))}
              </ul>
            </SubBlock>
          )}

          <SubBlock id="good-to-know-title" title="Good to know" note="Before you book.">
            <div className="max-w-xl space-y-4 text-lead text-butter-100/90">
              <p>
                Check-in from {siteConfig.stay.checkIn}, check-out by {siteConfig.stay.checkOut}.
                Promo prices show the usual price crossed out; please confirm rates and dates when
                you book.
              </p>
            </div>
          </SubBlock>
        </div>
      </div>
    </Section>
  );
}
