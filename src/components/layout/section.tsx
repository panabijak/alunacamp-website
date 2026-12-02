import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Flat grounds only: the pale mist page ground, a mist surface, the olive
 * ground for the stay section and the darkest olive for the checklist band.
 */
const tones = {
  cream: "bg-cream-50 text-charcoal-900",
  sand: "bg-cream-100 text-charcoal-900",
  olive: "bg-olive-700 text-butter-100",
  dark: "bg-olive-900 text-butter-100",
} as const;

type SectionProps = ComponentProps<"section"> & {
  tone?: keyof typeof tones;
  /** Apply the standard vertical rhythm. */
  spaced?: boolean;
};

/** Page section with consistent background tones and vertical spacing. */
export function Section({ tone = "cream", spaced = true, className, ...props }: SectionProps) {
  return <section className={cn(tones[tone], spaced && "section-y", className)} {...props} />;
}
