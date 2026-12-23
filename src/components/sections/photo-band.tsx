import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localImage } from "@/lib/images";

/** Shown here, so the gallery grid skips it. */
export const BAND_SRC = "/assets/aluna/gallery/dusk-over-the-hills.jpg";

/**
 * The section transition between the clubhouse and things to do: one photograph
 * that opens from the page column to the full width of the screen as it
 * scrolls in (`band-reveal` in globals.css). Nothing is set on it.
 */
export function PhotoBand({ locale }: { locale: Locale }) {
  const bandImage = localImage(BAND_SRC, getDictionary(locale).images.band);
  return (
    <div className="bg-cream-50">
      <div className="relative aspect-4/5 band-reveal overflow-hidden bg-olive-900 sm:aspect-16/9 lg:aspect-auto lg:h-[min(92svh,62rem)]">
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
