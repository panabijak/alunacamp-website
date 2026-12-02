import { showContentPlaceholders } from "@/lib/placeholders";
import { cn } from "@/lib/utils";

type ContentNeededProps = {
  /** What is missing, e.g. "Price per night". */
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Clearly marked placeholder for business information Aluna hasn't confirmed
 * yet. Never replace one of these with invented content — get the real
 * details, then add them in Sanity or src/config/site.ts.
 * Hidden entirely when NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS=false.
 */
export function ContentNeeded({ children, tone = "light", className }: ContentNeededProps) {
  if (!showContentPlaceholders) return null;
  return (
    <span
      role="note"
      className={cn(
        "inline-block max-w-full rounded-md border border-dashed px-2.5 py-1.5 font-mono text-xs leading-snug",
        tone === "light"
          ? "border-ember-600/50 bg-ember-500/[0.06] text-ember-700"
          : "border-ember-400/60 bg-ember-400/10 text-ember-400",
        className,
      )}
    >
      <span className="font-semibold tracking-wide">[CONTENT NEEDED]</span> {children}
    </span>
  );
}
