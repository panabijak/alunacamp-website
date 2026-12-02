import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  title: React.ReactNode;
  /** One short line (and optionally a link) set on the right, on the heading's baseline. */
  aside?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * The head row every section opens with: a plain, noun-led h2 on the left
 * line and, at its right, one supporting line. Pass `id` and reference it
 * with aria-labelledby on the parent <section>.
 */
export function SectionHeading({
  id,
  title,
  aside,
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-x-6 gap-y-4 md:grid-cols-12 md:items-end", className)}>
      <h2 id={id} className="text-h2 md:col-span-6">
        {title}
      </h2>
      {aside && (
        <div
          className={cn(
            "max-w-xl md:col-span-6 md:pb-1",
            tone === "light" ? "text-charcoal-600" : "text-cream-50/75",
          )}
        >
          {aside}
        </div>
      )}
    </div>
  );
}
