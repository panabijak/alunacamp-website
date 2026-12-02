import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Aluna's official logo (ALUNA over CAMPSITE), vectorised from the owner's Canva export. */
const LOGO_SRC = "/assets/aluna/brand/aluna-logo.svg";

const mask = `url(${LOGO_SRC}) center / contain no-repeat`;

/**
 * The official logo, painted in the current text colour so the same file works
 * on the hero photo, cream surfaces and the forest footer. The SVG is used as a
 * CSS mask (one cached file instead of ~25 KB of inline paths per use).
 * Size it with a height class; the width follows the logo's proportions.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={siteConfig.name}
      style={{ mask, WebkitMask: mask }}
      className={cn(
        "block aspect-[497.5/242.5] h-10 bg-current forced-colors:bg-[CanvasText]",
        className,
      )}
    />
  );
}
