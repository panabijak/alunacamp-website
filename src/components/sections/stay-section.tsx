import { siteConfig } from "@/config/site";
import { getAccommodations, getAddOns } from "@/lib/content";
import { getWhatsAppHref } from "@/lib/cta";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { AccommodationCard, UpcomingAccommodationRow } from "@/components/cards/accommodation-card";
import { AddOnsList } from "@/components/cards/add-ons-panel";

/**
 * Pitch photo shown for an open package that has no cover photo of its own
 * (currently Basic Camp). Ask Aluna to confirm or supply a Basic Camp photo.
 */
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
 * Tents and prices on the olive ground: the large butter title, the two open
 * packages as framed butter cards, then add-ons, what's coming and the small
 * print as ruled sub-blocks.
 */
export async function StaySection() {
  const [accommodations, addOns] = await Promise.all([getAccommodations(), getAddOns()]);
  if (accommodations.length === 0) return null;

  const open = accommodations.filter((a) => a.status === "open");
  const upcoming = accommodations.filter((a) => a.status !== "open");
  const ownTentHref = getWhatsAppHref(
    "Hi Aluna! I'd like to bring my own tent. What's the rate for that?",
  );

  return (
    <Section id="stay" tone="olive" aria-labelledby="stay-title">
      <div className="container-page">
        <SectionHeading
          id="stay-title"
          tone="dark"
          title={
            <>
              <span className="script">Tents</span> and prices
            </>
          }
          aside={
            <p>
              Your tent, air mattress and air pillow are provided with every camp package. Prices
              are per tent, in RM.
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
              {ownTentHref && (
                <p>
                  Bringing your own tent? That rate isn&apos;t set yet,{" "}
                  <a
                    href={ownTentHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw text-butter-100"
                  >
                    ask us on WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </p>
              )}
            </div>
          </SubBlock>
        </div>
      </div>
    </Section>
  );
}
