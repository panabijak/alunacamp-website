import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "start" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Eyebrow + serif H2 + optional intro. Pass `id` and reference it with
 * aria-labelledby on the parent <section>.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "start",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl reveal", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("mb-4 eyebrow", tone === "light" ? "text-ember-700" : "text-ember-400")}>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      {intro && (
        <div
          className={cn(
            "mt-5 text-lead",
            tone === "light" ? "text-charcoal-600" : "text-cream-50/75",
          )}
        >
          {intro}
        </div>
      )}
    </div>
  );
}
