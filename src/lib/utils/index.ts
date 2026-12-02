import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge, taught the custom type scale in globals.css. Without this it
 * reads `text-h2` as a colour and drops it when a `text-olive-800` follows.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: ["hero", "display", "h1", "h2", "statement", "figure", "h3", "h4", "lead", "label"],
        },
      ],
    },
  },
});

/** Merge Tailwind classes safely (shadcn/ui convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Sort CMS/local collections by their `displayOrder` field. */
export function byDisplayOrder<T extends { displayOrder: number }>(a: T, b: T) {
  return a.displayOrder - b.displayOrder;
}
