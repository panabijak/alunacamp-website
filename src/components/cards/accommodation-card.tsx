import Image from "next/image";
import { getBookingHref, getWhatsAppHref } from "@/lib/cta";
import { formatRM } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Accommodation, AccommodationStatus, PriceOption } from "@/types/content";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const statusLabel: Record<AccommodationStatus, string> = {
  open: "Open now",
  "coming-soon": "Coming soon",
  unavailable: "Currently unavailable",
};

export function StatusBadge({
  status,
  className,
}: {
  status: AccommodationStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        status === "open" ? "bg-forest-800 text-cream-50" : "bg-sand-300/60 text-earth-700",
        className,
      )}
    >
      {/* Shape + text, never colour alone */}
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          status === "open" ? "bg-sage-300" : "border border-current bg-transparent",
        )}
      />
      {statusLabel[status]}
    </span>
  );
}

/** "RM119" with the usual price crossed out, announced clearly to screen readers. */
function Price({ option, size = "md" }: { option: PriceOption; size?: "md" | "lg" }) {
  return (
    <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
      {option.originalPrice !== undefined && (
        <>
          <span className="sr-only">Usual price</span>
          <s className="text-sm text-charcoal-500">{formatRM(option.originalPrice)}</s>
          <span className="sr-only">, promo price</span>
        </>
      )}
      <span className={cn("font-serif", size === "lg" ? "text-3xl" : "text-xl")}>
        {formatRM(option.price)}
      </span>
    </span>
  );
}

/**
 * Card for an accommodation type with prices. Open types get a booking button;
 * priced types that aren't open yet show their status and an "Ask about" button.
 */
export function AccommodationCard({ item }: { item: Accommodation }) {
  const pricing = item.pricing ?? [];
  const lowest = pricing.length
    ? pricing.reduce((min, p) => (p.price < min.price ? p : min), pricing[0])
    : undefined;
  const onPromo = pricing.some((p) => p.originalPrice !== undefined);
  const isOpen = item.status === "open";
  const ctaHref = isOpen
    ? (item.bookingCta?.href ?? getBookingHref(item.name))
    : (getWhatsAppHref(`Hi Aluna! I'd like to know more about the ${item.name}.`) ??
      getBookingHref(item.name));
  const ctaLabel = isOpen
    ? (item.bookingCta?.label ?? `Book ${item.name}`)
    : `Ask about ${item.name}`;

  return (
    <article className="reveal overflow-hidden rounded-2xl bg-cream-50/80 shadow-soft ring-1 ring-(--border)">
      {item.coverImage && (
        <div className="relative aspect-[16/7]">
          <Image
            src={item.coverImage.src}
            alt={item.coverImage.alt}
            fill
            placeholder={item.coverImage.blurDataURL ? "blur" : "empty"}
            blurDataURL={item.coverImage.blurDataURL}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0 flex-1 basis-56">
            {(onPromo || !isOpen) && (
              <div className="mb-3 flex flex-wrap gap-2">
                {!isOpen && <StatusBadge status={item.status} />}
                {onPromo && (
                  <span className="inline-flex items-center rounded-full bg-ember-500/15 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-ember-700">
                    Promo
                  </span>
                )}
              </div>
            )}
            <h3 className="text-h3">{item.name}</h3>
            <p className="mt-2 text-charcoal-600">{item.summary}</p>
          </div>

          {/* Single price: show it big. Several: show "from" the lowest. */}
          {pricing.length === 1 && lowest && (
            <p className="sm:text-right">
              <Price option={lowest} size="lg" />
              {item.priceUnit && (
                <span className="block text-sm text-charcoal-500">{item.priceUnit}</span>
              )}
            </p>
          )}
          {pricing.length > 1 && lowest && (
            <p className="sm:text-right">
              <span className="block text-xs font-medium tracking-wide text-charcoal-500 uppercase">
                From
              </span>
              <span className="font-serif text-3xl">{formatRM(lowest.price)}</span>
              {item.priceUnit && (
                <span className="block text-sm text-charcoal-500">{item.priceUnit}</span>
              )}
            </p>
          )}
          {pricing.length === 0 && <ContentNeeded>Price</ContentNeeded>}
        </div>

        {pricing.length > 1 && (
          <ul className="mt-6 divide-y divide-(--border) border-y border-(--border)">
            {pricing.map((option) => (
              <li
                key={option.label ?? option.price}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <span className="text-charcoal-700">{option.label}</span>
                <Price option={option} />
              </li>
            ))}
          </ul>
        )}

        {item.priceNote && <p className="mt-4 text-sm text-charcoal-600">{item.priceNote}</p>}

        <div className="mt-6">
          <h4 className="eyebrow font-sans text-charcoal-500">What&apos;s included</h4>
          {item.features && item.features.length > 0 ? (
            <ul className="mt-3 grid gap-2">
              {item.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-ember-600" />
                  {feature}
                </li>
              ))}
            </ul>
          ) : (
            <ContentNeeded className="mt-3">What {item.name} includes</ContentNeeded>
          )}
        </div>

        <ButtonLink href={ctaHref} variant={isOpen ? "primary" : "outline"} className="mt-7">
          {ctaLabel}
          <ArrowUpRightIcon />
        </ButtonLink>
      </div>
    </article>
  );
}

/** Compact card for accommodation that isn't bookable yet. */
export function UpcomingAccommodationCard({ item }: { item: Accommodation }) {
  return (
    <article className="flex h-full reveal flex-col rounded-2xl border border-dashed border-sand-500/60 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-h3">{item.name}</h3>
        <StatusBadge status={item.status} />
      </div>
      <p className="mt-4 text-charcoal-600">{item.summary}</p>
      {item.coverImage && (
        <div className="relative mt-6 aspect-3/2 overflow-hidden rounded-lg">
          <Image
            src={item.coverImage.src}
            alt={item.coverImage.alt}
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
    </article>
  );
}
