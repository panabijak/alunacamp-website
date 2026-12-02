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
          <s className="text-charcoal-500 tabular-nums">{formatRM(option.originalPrice)}</s>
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
    <ul className="mt-6 border-t border-charcoal-900/15">
      {pricing.map((option) => (
        <li
          key={option.label ?? option.price}
          className="flex min-h-12 items-baseline justify-between gap-4 border-b border-charcoal-900/15 py-3 text-[1.0625rem]"
        >
          <span className="text-charcoal-700">
            {option.label ?? (item.priceUnit ? `Price ${item.priceUnit}` : "Price")}
          </span>
          <Price option={option} />
        </li>
      ))}
    </ul>
  );
}

/**
 * One bookable package: a large 5:4 photograph, the name in the display face,
 * what it is, its prices as ruled rows and what's included. The photograph and
 * the link both book it.
 */
export function AccommodationCard({
  item,
  fallbackImage,
}: {
  item: Accommodation;
  /** Used when the package has no cover photo of its own yet. */
  fallbackImage?: ImageAsset;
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
    <article className="flex flex-col">
      {image && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="group relative block aspect-5/4 overflow-hidden bg-cream-200"
        >
          <Image
            src={image.src}
            alt=""
            fill
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
            sizes="(min-width: 1440px) 664px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[400ms] ease-out-soft pointer-fine:group-hover:scale-[1.03] pointer-fine:group-hover:duration-[600ms]"
          />
        </a>
      )}

      <div className="mt-6 flex flex-1 flex-col md:mt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-h3">{item.name}</h3>
          {onPromo && <span className="label text-ember-700">Promo price</span>}
        </div>
        <p className="mt-3 max-w-md text-charcoal-600">
          {item.summary}
          {multiple && item.priceUnit && <> Prices {item.priceUnit}.</>}
        </p>

        <PriceRows item={item} />
        {item.priceNote && <p className="mt-3 text-charcoal-600">{item.priceNote}</p>}

        {item.features && item.features.length > 0 ? (
          <ul className="mt-6 space-y-2 text-charcoal-700">
            {item.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-charcoal-400" />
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
    <li className="border-b border-charcoal-900/15 py-5">
      <div>
        <h4 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-serif text-h4">{item.name}</span>
          <span className="label text-charcoal-600">{statusLabel[item.status]}</span>
        </h4>
        <p className="mt-1.5 text-charcoal-600">
          {item.summary}
          {item.features?.length ? ` ${item.features.join(". ")}.` : ""}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 empty:hidden">
        {lowest && (
          <p className="text-charcoal-700">
            From <Price option={lowest} />{" "}
            {item.priceUnit && <span className="text-charcoal-600">{item.priceUnit}</span>}
          </p>
        )}
        {lowest && ask && (
          <a
            href={ask}
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw text-charcoal-900"
          >
            Ask about {item.name}
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  );
}
