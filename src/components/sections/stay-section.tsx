import { getAccommodations } from "@/lib/content";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import {
  FeaturedAccommodationCard,
  UpcomingAccommodationCard,
} from "@/components/cards/accommodation-card";

/**
 * Accommodation types come from the CMS (or local fallback). Open types get a
 * full feature card; everything else is listed as "coming soon".
 */
export async function StaySection() {
  const accommodations = await getAccommodations();
  if (accommodations.length === 0) return null;

  const open = accommodations.filter((a) => a.status === "open");
  const upcoming = accommodations.filter((a) => a.status !== "open");

  return (
    <Section id="stay" tone="sand" aria-labelledby="stay-title">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="stay-title"
            eyebrow="Stay at Aluna"
            title={
              <>
                Pitch up beneath <em className="font-light">the palms.</em>
              </>
            }
            intro="Tent camping is open now. More ways to stay are taking shape."
          />
        </div>

        <div className="mt-12 space-y-6 md:mt-16">
          {open.map((item) => (
            <FeaturedAccommodationCard key={item.id} item={item} />
          ))}

          {upcoming.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {upcoming.map((item) => (
                <UpcomingAccommodationCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
