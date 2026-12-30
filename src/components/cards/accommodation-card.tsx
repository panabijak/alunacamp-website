import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { getBookingHref, getWhatsAppHref } from "@/lib/cta";
import { formatRM } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Accommodation, ImageAsset, PriceOption } from "@/types/content";
import { LightboxProvider, LightboxTrigger } from "@/components/gallery/lightbox";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

/** "RM69" with the usual price crossed out, announced clearly to screen readers. */
export function Price({
  option,
  locale,
  className,
}: {
  option: PriceOption;
  locale: Locale;
  className?: string;
}) {
  const { card } = getDictionary(locale);
  return (
    <span className={cn("inline-flex items-baseline gap-2 whitespace-nowrap", className)}>
      {option.originalPrice !== undefined && (
        <>
          <span className="sr-only">{card.usualPrice}</span>
          <s className="tabular-nums opacity-60">{formatRM(option.originalPrice)}</s>
          <span className="sr-only">{card.promoPrice}</span>
        </>
      )}
      <data value={option.price} className="font-medium">
        {formatRM(option.price)}
      </data>
    </span>
  );
}

/** Ruled price rows: label left, price right in tabular figures. */
function PriceRows({ item, locale }: { item: Accommodation; locale: Locale }) {
  const { card } = getDictionary(locale);
  const pricing = item.pricing ?? [];
  if (pricing.length === 0) return <ContentNeeded className="mt-5">Price</ContentNeeded>;

  return (
    <ul className="mt-6 border-t border-olive-900/20">
      {pricing.map((option) => (
        <li
          key={option.label ?? option.price}
          className="flex min-h-12 items-baseline justify-between gap-4 border-b border-olive-900/20 py-3 text-[1.0625rem]"
        >
          <span className="text-olive-800">
            {option.label ?? (item.priceUnit ? card.priceWithUnit(item.priceUnit) : card.price)}
          </span>
          <Price option={option} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

const tints = {
  butter: "bg-butter-100",
  sage: "bg-sage-200",
} as const;

/**
 * A card's photographs, each opening in the card's own lightbox. Portrait sets
 * (the rooms) run two-up at 3:4; landscape sets (the campsites) put the first
 * photograph across the card with the rest two-up under it.
 */
function CardPhotos({
  photos,
  name,
  locale,
}: {
  photos: ImageAsset[];
  name: string;
  locale: Locale;
}) {
  const { gallery } = getDictionary(locale);
  const portrait = photos[0].height > photos[0].width;

  return (
    <LightboxProvider
      images={photos}
      labels={{
        viewer: `${gallery.viewer}: ${name}`,
        close: gallery.close,
        previous: gallery.previous,
        next: gallery.next,
        viewLarger: gallery.viewLarger,
      }}
    >
      <ul className="grid grid-cols-2 gap-2">
        {photos.map((photo, i) => {
          const lead = !portrait && i === 0;
          return (
            <li key={photo.src} className={cn(lead && "col-span-2")}>
              <LightboxTrigger
                index={i}
                label={photo.alt}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-photo bg-cream-200",
                  portrait ? "aspect-3/4" : "aspect-4/3",
                )}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder={photo.blurDataURL ? "blur" : "empty"}
                  blurDataURL={photo.blurDataURL}
                  sizes={
                    lead
                      ? "(min-width: 1440px) 400px, (min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      : "(min-width: 1440px) 200px, (min-width: 1280px) 17vw, (min-width: 768px) 25vw, 50vw"
                  }
                  style={{ objectPosition: photo.position }}
                  className="object-cover transition-transform duration-[400ms] ease-out-soft pointer-fine:group-hover:scale-[1.03] pointer-fine:group-hover:duration-[600ms]"
                />
              </LightboxTrigger>
            </li>
          );
        })}
      </ul>
    </LightboxProvider>
  );
}

/**
 * One bookable site or room as a framed card (a tinted card with an inner
 * hairline frame): its own photographs, the name in the display face, what it
 * is, its price as a ruled row and what's included as pills.
 */
export async function AccommodationCard({
  item,
  fallbackImage,
  tint = "butter",
  locale,
}: {
  item: Accommodation;
  locale: Locale;
  /** Used when the package has no cover photo of its own yet. */
  fallbackImage?: ImageAsset;
  tint?: keyof typeof tints;
}) {
  const isOpen = item.status === "open";
  const onPromo = (item.pricing ?? []).some((p) => p.originalPrice !== undefined);
  const multiple = (item.pricing?.length ?? 0) > 1;
  const { card, whatsapp } = getDictionary(locale);
  const settings = await getSiteSettings(locale);
  const bookingHref = getBookingHref(settings, locale, item.name);
  const href = isOpen
    ? (item.bookingCta?.href ?? bookingHref)
    : (getWhatsAppHref(settings, whatsapp.askAbout(item.name)) ?? bookingHref);
  const label = isOpen ? (item.bookingCta?.label ?? card.book(item.name)) : card.ask(item.name);
  const image = item.coverImage ?? fallbackImage;

  return (
    <article id={item.slug} className={cn("card-outer text-olive-900", tints[tint])}>
      <div className="card-inner flex flex-col p-3! md:p-4!">
        {image && (
          <CardPhotos photos={[image, ...(item.gallery ?? [])]} name={item.name} locale={locale} />
        )}

        <div className="flex flex-1 flex-col px-2 pt-6 pb-3 md:px-4 md:pt-8 md:pb-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <h3 className="text-h3">{item.name}</h3>
            {onPromo && (
              <span className="shrink-0 rounded-full bg-lime-400 px-3 py-1 text-sm font-medium whitespace-nowrap text-olive-950">
                {card.promo}
              </span>
            )}
          </div>
          <p className="mt-3 max-w-md text-olive-800">
            {item.summary}
            {multiple && item.priceUnit && <> {card.pricesUnit(item.priceUnit)}</>}
          </p>

          <PriceRows item={item} locale={locale} />
          {item.priceNote && <p className="mt-3 text-olive-800">{item.priceNote}</p>}

          {item.features && item.features.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {item.features.map((feature) => (
                <li key={feature} className="pill font-serif text-[1.0625rem]">
                  {feature}
                </li>
              ))}
            </ul>
          ) : (
            <ContentNeeded className="mt-5">What {item.name} includes</ContentNeeded>
          )}

          <div className="mt-auto pt-8">
            <ButtonLink href={href} locale={locale} variant="link">
              {label} <ArrowUpRightIcon />
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}

/** A plain ruled row for a stay that isn't bookable yet, with prices when they're set. */
export async function UpcomingAccommodationRow({
  item,
  locale,
}: {
  item: Accommodation;
  locale: Locale;
}) {
  const { card, whatsapp, a11y } = getDictionary(locale);
  const pricing = item.pricing ?? [];
  const lowest = pricing.length
    ? pricing.reduce((min, p) => (p.price < min.price ? p : min), pricing[0])
    : undefined;
  const ask = getWhatsAppHref(await getSiteSettings(locale), whatsapp.askAbout(item.name));

  return (
    <li className="border-b border-butter-100/20 py-5">
      <div>
        <h4 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-serif text-h4">{item.name}</span>
          <span className="pill text-butter-100/85">{card.status[item.status]}</span>
        </h4>
        <p className="mt-1.5 text-butter-100/75">
          {item.summary}
          {item.features?.length ? ` ${item.features.join(". ")}.` : ""}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 empty:hidden">
        {lowest && (
          <p className="text-butter-100/90">
            {card.from} <Price option={lowest} locale={locale} />{" "}
            {item.priceUnit && <span className="text-butter-100/70">{item.priceUnit}</span>}
          </p>
        )}
        {lowest && ask && (
          <a
            href={ask}
            target="_blank"
            rel="noopener noreferrer"
            className="relative link-draw text-butter-100 after:absolute after:inset-x-0 after:-inset-y-2.5"
          >
            {card.ask(item.name)}
            <span className="sr-only"> {a11y.opensWhatsApp}</span>
          </a>
        )}
      </div>
    </li>
  );
}
