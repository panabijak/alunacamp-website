import Image from "next/image";
import { localImage } from "@/lib/images";

/** Shown here, so the gallery wall skips it. */
export const bandImage = localImage(
  "/assets/aluna/gallery/dusk-over-the-hills.jpg",
  "Soft dusk light over forested hills around Aluna",
);

/**
 * The section transition between the prices and the evenings: one photograph
 * that opens from the page column to the full width of the screen as it
 * scrolls in (`band-reveal` in globals.css). Nothing is set on it.
 */
export function PhotoBand() {
  return (
    <div className="bg-cream-50">
      <div className="relative aspect-4/5 band-reveal overflow-hidden bg-forest-900 sm:aspect-16/9 lg:aspect-auto lg:h-[min(92svh,62rem)]">
        <Image
          src={bandImage.src}
          alt={bandImage.alt}
          fill
          placeholder="blur"
          blurDataURL={bandImage.blurDataURL}
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
