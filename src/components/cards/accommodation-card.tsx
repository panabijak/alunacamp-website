import Image from "next/image";
import { getBookingHref } from "@/lib/cta";
import { cn } from "@/lib/utils";
import type { Accommodation, AccommodationStatus } from "@/types/content";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowRightIcon } from "@/components/ui/icons";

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

/** Large card for a bookable accommodation type (status: open). */
export function FeaturedAccommodationCard({ item }: { item: Accommodation }) {
  const bookingHref = item.bookingCta?.href ?? getBookingHref();
  return (
    <article className="grid reveal overflow-hidden rounded-2xl bg-white/60 shadow-soft ring-1 ring-(--border) md:grid-cols-12">
      <div className="relative aspect-4/3 md:col-span-7 md:aspect-auto md:min-h-[30rem]">
        {item.coverImage ? (
          <Image
            src={item.coverImage.src}
            alt={item.coverImage.alt}
            fill
            placeholder={item.coverImage.blurDataURL ? "blur" : "empty"}
            blurDataURL={item.coverImage.blurDataURL}
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-cream-200 p-6">
            <ContentNeeded>Cover photo for {item.name}</ContentNeeded>
          </div>
        )}
      </div>

      <div className="flex flex-col p-6 sm:p-8 md:col-span-5 lg:p-10">
        <StatusBadge status={item.status} className="self-start" />
        <h3 className="mt-5 text-h2">{item.name}</h3>
        <p className="mt-4 text-lead text-charcoal-600">{item.summary}</p>

        <div className="mt-8 space-y-5 border-t border-(--border) pt-6">
          <div>
            <h4 className="eyebrow font-sans text-charcoal-500">What&apos;s included</h4>
            {item.features && item.features.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {item.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-ember-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <ContentNeeded className="mt-3">Confirmed pitch details & inclusions</ContentNeeded>
            )}
          </div>
          <div>
            <h4 className="eyebrow font-sans text-charcoal-500">Rates</h4>
            {item.price ? (
              <p className="mt-2 font-serif text-xl">{item.price}</p>
            ) : (
              <ContentNeeded className="mt-3">Price per night / per pitch</ContentNeeded>
            )}
          </div>
        </div>

        <div className="mt-auto pt-8">
          <ButtonLink href={bookingHref} size="lg">
            {item.bookingCta?.label ?? "Book Your Stay"}
            <ArrowRightIcon />
          </ButtonLink>
        </div>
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
