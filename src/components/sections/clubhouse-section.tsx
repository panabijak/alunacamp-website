import Image from "next/image";
import { sectionHref, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getAccommodations, getClubhousePhotos } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { LightboxProvider, LightboxTrigger } from "@/components/gallery/lightbox";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";

/** Slugs of the clubhouse rooms start with this; a card's slug is its anchor. */
const ROOM_SLUG = "clubhouse-room-";

const WIDE_SIZES = "(min-width: 1440px) 880px, (min-width: 768px) 66vw, 100vw";
const PORTRAIT_SIZES = "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 50vw";

/** A 3:2 photograph on eight columns, full width on phones. */
const wide = { item: "col-span-2 md:col-span-8", frame: "aspect-3/2", sizes: WIDE_SIZES };
/** One of three portraits in a row. */
const portrait = {
  item: "col-span-1 md:col-span-4",
  frame: "aspect-3/4",
  sizes: PORTRAIT_SIZES,
};
/** A portrait beside a wide photograph: it takes the height of its row. */
const beside = { ...portrait, frame: "aspect-3/4 md:aspect-auto md:flex-1" };
/** The same, closing the grid: full width on phones, so no gap is left. */
const last = {
  item: "col-span-2 md:col-span-4",
  frame: "aspect-3/2 md:aspect-auto md:flex-1",
  sizes: "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 100vw",
};

/**
 * Tile shapes by position, on the gallery's twelve columns: a wide
 * photograph beside a portrait, then three portraits, and so on. On phones the
 * portraits run two-up between the wide ones, four at a time, so no gap is left.
 */
const tiles = [
  wide,
  beside,
  portrait,
  portrait,
  portrait,
  wide,
  beside,
  portrait,
  portrait,
  portrait,
  wide,
  last,
];

/**
 * The clubhouse on its own: the shared space every guest can use, as
 * photographs that open in their own lightbox (captions show only there), and a link to its rooms.
 */
export async function ClubhouseSection({ locale }: { locale: Locale }) {
  const { clubhouse, gallery } = getDictionary(locale);
  const [photos, accommodations] = await Promise.all([
    getClubhousePhotos(locale),
    getAccommodations(locale),
  ]);
  if (photos.length === 0) return null;
  const firstRoom = accommodations.find((a) => a.status === "open" && a.slug.startsWith(ROOM_SLUG));

  return (
    <Section id="clubhouse" tone="cream" aria-labelledby="clubhouse-title">
      <div className="container-page">
        <SectionHeading
          id="clubhouse-title"
          title={
            <>
              <span className="script">{clubhouse.titleScript}</span> {clubhouse.titleRest}
            </>
          }
          aside={
            <div className="flex flex-col items-center gap-5">
              <p>{clubhouse.intro}</p>
              {firstRoom && (
                <ButtonLink
                  href={sectionHref(locale, firstRoom.slug)}
                  locale={locale}
                  variant="link"
                >
                  {clubhouse.rooms} <ArrowRightIcon />
                </ButtonLink>
              )}
            </div>
          }
        />

        <LightboxProvider
          images={photos}
          labels={{
            viewer: clubhouse.viewer,
            close: gallery.close,
            previous: gallery.previous,
            next: gallery.next,
            viewLarger: gallery.viewLarger,
          }}
        >
          <ul className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-6">
            {photos.map((photo, i) => {
              const tile = tiles[i] ?? portrait;
              return (
                <li key={photo.id} className={cn("flex flex-col", tile.item)}>
                  <LightboxTrigger
                    index={i}
                    label={photo.caption ?? photo.alt}
                    className={cn(
                      "group relative block w-full overflow-hidden rounded-photo bg-cream-200",
                      tile.frame,
                    )}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      placeholder={photo.blurDataURL ? "blur" : "empty"}
                      blurDataURL={photo.blurDataURL}
                      sizes={tile.sizes}
                      style={{ objectPosition: photo.position }}
                      className="object-cover transition-transform duration-[400ms] ease-out-soft pointer-fine:group-hover:scale-[1.03] pointer-fine:group-hover:duration-[600ms]"
                    />
                  </LightboxTrigger>
                </li>
              );
            })}
          </ul>
        </LightboxProvider>
      </div>
    </Section>
  );
}
