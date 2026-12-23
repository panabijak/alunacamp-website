import Image from "next/image";
import { getBookingHref, getWhatsAppHref } from "@/lib/cta";
import { formatRM } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Accommodation, AccommodationStatus, ImageAsset, PriceOption } from "@/types/content";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const statusLabel: Record<AccommodationStatus, string> = {
  open: "Open now",
  "coming-soon": "Coming soon",
  unavailable: "Currently unavailable",
};

/** "RM69" with the usual price crossed out, announced clearly to screen readers. */
export function Price({ option, className }: { option: PriceOption; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-2 whitespace-nowrap", className)}>
      {option.originalPrice !== undefined && (
        <>
          <span className="sr-only">Usual price</span>
          <s className="tabular-nums opacity-60">{formatRM(option.originalPrice)}</s>
          <span className="sr-only">, promo price</span>
        </>
      )}
      <data value={option.price} className="font-medium">
        {formatRM(option.price)}
      </data>
    </span>
  );
}

/** Ruled price rows: label left, price right in tabular figures. */
function PriceRows({ item }: { item: Accommodation }) {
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
            {option.label ?? (item.priceUnit ? `Price ${item.priceUnit}` : "Price")}
          </span>
          <Price option={option} />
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
 * One bookable package as a framed card (a tinted card with an inner hairline
 * frame): a rounded 5:4 photograph, the name in the display face, what it is,
 * its prices as ruled rows and what's included as pills. The photograph and
 * the link both book it.
 */
export function AccommodationCard({
  item,
  fallbackImage,
  tint = "butter",
}: {
  item: Accommodation;
  /** Used when the package has no cover photo of its own yet. */
  fallbackImage?: ImageAsset;
  tint?: keyof typeof tints;
}) {
  const isOpen = item.status === "open";
  const onPromo = (item.pricing ?? []).some((p) => p.originalPrice !== undefined);
  const multiple = (item.pricing?.length ?? 0) > 1;
  const href = isOpen
    ? (item.bookingCta?.href ?? getBookingHref(item.name))
    : (getWhatsAppHref(`Hi Aluna! I'd like to know more about the ${item.name}.`) ??
      getBookingHref(item.name));
  const label = isOpen ? (item.bookingCta?.label ?? `Book ${item.name}`) : `Ask about ${item.name}`;
  const image = item.coverImage ?? fallbackImage;

  return (
    <article className={cn("card-outer text-olive-900", tints[tint])}>
      <div className="card-inner flex flex-col p-3! md:p-4!">
        {image && item.gallery?.length ? (
          // Rooms: bedroom and bathroom side by side.
          <div className="grid grid-cols-2 gap-2">
            {[image, ...item.gallery.slice(0, 1)].map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-3/4 overflow-hidden rounded-photo bg-cream-200"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder={photo.blurDataURL ? "blur" : "empty"}
                  blurDataURL={photo.blurDataURL}
                  sizes="(min-width: 1440px) 320px, (min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : image ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="group relative block aspect-5/4 overflow-hidden rounded-photo bg-cream-200"
          >
            <Image
              src={image.src}
              alt=""
              fill
              placeholder={image.blurDataURL ? "blur" : "empty"}
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 1440px) 640px, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[400ms] ease-out-soft pointer-fine:group-hover:scale-[1.03] pointer-fine:group-hover:duration-[600ms]"
            />
          </a>
        ) : null}

        <div className="flex flex-1 flex-col px-2 pt-6 pb-3 md:px-4 md:pt-8 md:pb-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-h3">{item.name}</h3>
            {onPromo && (
              <span className="shrink-0 rounded-full bg-lime-400 px-3 py-1 text-sm font-medium whitespace-nowrap text-olive-950">
                Promo price
              </span>
            )}
          </div>
          <p className="mt-3 max-w-md text-olive-800">
            {item.summary}
            {multiple && item.priceUnit && <> Prices {item.priceUnit}.</>}
          </p>

          <PriceRows item={item} />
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
            <ButtonLink href={href} variant="link">
              {label} <ArrowUpRightIcon />
            </ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}

/** A plain ruled row for a stay that isn't bookable yet, with prices when they're set. */
export function UpcomingAccommodationRow({ item }: { item: Accommodation }) {
  const pricing = item.pricing ?? [];
  const lowest = pricing.length
    ? pricing.reduce((min, p) => (p.price < min.price ? p : min), pricing[0])
    : undefined;
  const ask = getWhatsAppHref(`Hi Aluna! I'd like to know more about the ${item.name}.`);

  return (
    <li className="border-b border-butter-100/20 py-5">
      <div>
        <h4 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-serif text-h4">{item.name}</span>
          <span className="pill text-butter-100/85">{statusLabel[item.status]}</span>
        </h4>
        <p className="mt-1.5 text-butter-100/75">
          {item.summary}
          {item.features?.length ? ` ${item.features.join(". ")}.` : ""}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 empty:hidden">
        {lowest && (
          <p className="text-butter-100/90">
            From <Price option={lowest} />{" "}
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
            Ask about {item.name}
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  );
}
