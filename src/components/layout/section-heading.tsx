import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

/**
 * A small outlined pill naming a section, centred above its content. Render
 * it as the h2 when the section has no large heading (About).
 */
export function SectionLabel({
  children,
  as: Tag = "p",
  id,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  as?: "p" | "h2";
  id?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={cn("flex justify-center", className)}>
      <Tag
        id={id}
        className={cn(
          "pill font-sans text-[0.875rem] font-medium",
          tone === "light" ? "text-olive-800" : "text-butter-100",
        )}
      >
        {children}
      </Tag>
    </div>
  );
}

/**
 * The centred section head: a very large italic h2 (one word may be set in
 * the script with <span className="script">), then one supporting line under
 * it. Pass `id` and reference it with aria-labelledby on the parent <section>.
 */
export function SectionHeading({
  id,
  title,
  aside,
  tone = "light",
  className,
}: {
  id?: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto flex max-w-5xl flex-col items-center text-center", className)}>
      <h2
        id={id}
        className={cn("text-h2 italic", tone === "light" ? "text-olive-800" : "text-butter-100")}
      >
        {title}
      </h2>
      {aside && (
        <div
          className={cn(
            "mt-10 max-w-lg text-lead md:mt-12",
            tone === "light" ? "text-charcoal-600" : "text-butter-100/80",
          )}
        >
          {aside}
        </div>
      )}
    </div>
  );
}
