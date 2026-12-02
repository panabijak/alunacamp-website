import { siteConfig } from "@/config/site";
import { getAccommodations, getAddOns } from "@/lib/content";
import { getWhatsAppHref } from "@/lib/cta";
import { localImage } from "@/lib/images";
import { Section } from "@/components/layout/section";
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

/**
 * Tents and prices on the one alternate surface band. Two packages sit beside
 * the head cell; add-ons and what's coming follow as ruled rows, each with its
 * label in the same left column.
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
    <Section id="stay" tone="sand" aria-labelledby="stay-title">
      <div className="container-page grid gap-x-6 gap-y-14 lg:grid-cols-12 lg:gap-y-20">
        <div className="lg:col-span-4">
          <h2 id="stay-title" className="text-h2">
            Tents and prices
          </h2>
          <p className="mt-4 max-w-md text-lead text-charcoal-600">
            Your tent, air mattress and air pillow are provided with every camp package. Prices are
            per tent, in RM.
          </p>
          <p className="mt-4 max-w-md text-charcoal-600">
            Check-in from {siteConfig.stay.checkIn}, check-out by {siteConfig.stay.checkOut}. Promo
            prices show the usual price crossed out; please confirm rates and dates when you book.
          </p>
          {ownTentHref && (
            <p className="mt-4 max-w-md text-charcoal-600">
              Bringing your own tent? That rate isn&apos;t set yet,{" "}
              <a
                href={ownTentHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw text-charcoal-900"
              >
                ask us on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          )}
        </div>

        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:col-span-8">
          {open.map((item) => (
            <AccommodationCard key={item.id} item={item} fallbackImage={pitchImage} />
          ))}
        </div>

        {addOns.length > 0 && (
          <>
            <div className="lg:col-span-4">
              <h3 id="add-ons-title" className="text-h3">
                Add-ons
              </h3>
              <p className="mt-2 max-w-sm text-charcoal-600">
                Extras for your stay. Mention them when you book.
              </p>
            </div>
            <section aria-labelledby="add-ons-title" className="-mt-8 lg:col-span-8 lg:mt-0">
              <AddOnsList addOns={addOns} />
            </section>
          </>
        )}

        {upcoming.length > 0 && (
          <>
            <div className="lg:col-span-4">
              <h3 id="upcoming-title" className="text-h3">
                Coming soon
              </h3>
              <p className="mt-2 max-w-sm text-charcoal-600">
                More ways to stay at Aluna are being built.
              </p>
            </div>
            <section aria-labelledby="upcoming-title" className="-mt-8 lg:col-span-8 lg:mt-0">
              <ul className="border-t border-(--border)">
                {upcoming.map((item) => (
                  <UpcomingAccommodationRow key={item.id} item={item} />
                ))}
              </ul>
            </section>
          </>
        )}
      </div>
    </Section>
  );
}
