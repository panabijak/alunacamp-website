import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

type SectionLabelProps = {
  /** Two-digit position on the page, e.g. "02". Decorative. */
  index: string;
  /** The section's short name, matching its nav word ("Stay", "Visit"). */
  children: React.ReactNode;
  /** Render the name as the section's h2 (when the section has no large heading). */
  as?: "p" | "h2";
  id?: string;
  tone?: Tone;
  className?: string;
};

/**
 * The hairline row every section opens with: the index on the left line and
 * the section's name on the page's split line (column 7), in tracked capitals.
 */
export function SectionLabel({
  index,
  children,
  as: Tag = "p",
  id,
  tone = "light",
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-[3rem_minmax(0,1fr)] gap-x-6 border-t pt-4 label md:grid-cols-12 md:pt-5",
        tone === "light"
          ? "border-charcoal-900/15 text-charcoal-600"
          : "border-cream-50/20 text-cream-50/70",
        className,
      )}
    >
      <span aria-hidden="true" className="tabular-nums md:col-span-6">
        {index}
      </span>
      <Tag id={id} className="font-sans font-medium md:col-span-6">
        {children}
      </Tag>
    </div>
  );
}

type SectionHeadingProps = {
  index: string;
  label: React.ReactNode;
  id?: string;
  title: React.ReactNode;
  /** One short line (and optionally a link) set on the split line, on the heading's foot. */
  aside?: React.ReactNode;
  tone?: Tone;
  className?: string;
};

/**
 * Label row, then the large, noun-led h2 on the left half and one supporting
 * line on the right half, level with the heading's last line. Pass `id` and
 * reference it with aria-labelledby on the parent <section>.
 */
export function SectionHeading({
  index,
  label,
  id,
  title,
  aside,
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <SectionLabel index={index} tone={tone}>
        {label}
      </SectionLabel>
      <div className="mt-12 grid gap-x-6 gap-y-6 md:mt-20 md:grid-cols-12 md:items-end lg:mt-24">
        <h2 id={id} className="text-h2 md:col-span-6">
          {title}
        </h2>
        {aside && (
          <div
            className={cn(
              "max-w-md text-lead md:col-span-6 md:pb-1.5",
              tone === "light" ? "text-charcoal-600" : "text-cream-50/75",
            )}
          >
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}
