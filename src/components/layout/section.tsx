import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = {
  cream: "bg-cream-50 text-charcoal-900",
  sand: "bg-cream-100 text-charcoal-900",
  forest: "grain bg-forest-900 text-cream-50",
} as const;

type SectionProps = ComponentProps<"section"> & {
  tone?: keyof typeof tones;
  /** Apply the standard vertical rhythm. Off for full-bleed photo sections. */
  spaced?: boolean;
};

/** Page section with consistent background tones and vertical spacing. */
export function Section({ tone = "cream", spaced = true, className, ...props }: SectionProps) {
  return <section className={cn(tones[tone], spaced && "section-y", className)} {...props} />;
}
