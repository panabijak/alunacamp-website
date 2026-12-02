import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types/content";
import { LightboxProvider, LightboxTrigger } from "./lightbox";
import { ExpandIcon } from "@/components/ui/icons";

/**
 * Editorial mosaic: a repeating 12-column rhythm of large and small tiles.
 * Every tile opens the full gallery in the lightbox.
 */
const tileLayout = [
  // mobile: 2-column grid          desktop: 12-column grid
  "col-span-2 row-span-2 md:col-span-7 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-5 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-5 md:row-span-1",
  "col-span-1 row-span-2 md:col-span-4 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-4 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-4 md:row-span-2",
  "col-span-2 row-span-1 md:col-span-4 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-6 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-6 md:row-span-1",
];

export function GalleryMosaic({
  images,
  limit = tileLayout.length,
}: {
  images: GalleryImage[];
  limit?: number;
}) {
  const visible = images.slice(0, limit);

  return (
    <LightboxProvider images={images}>
      <ul className="grid grid-flow-dense auto-rows-[38vw] grid-cols-2 gap-2 sm:auto-rows-[30vw] sm:gap-3 md:auto-rows-[15rem] md:grid-cols-12 md:gap-4 xl:auto-rows-[17.5rem]">
        {visible.map((image, i) => (
          <li key={image.id} className={cn("reveal", tileLayout[i % tileLayout.length])}>
            <LightboxTrigger
              index={i}
              label={image.caption ?? image.alt}
              className="group relative block size-full overflow-hidden rounded-lg bg-cream-200 md:rounded-xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder={image.blurDataURL ? "blur" : "empty"}
                blurDataURL={image.blurDataURL}
                sizes={i === 0 ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-charcoal-900/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left text-cream-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="font-serif text-lg italic">{image.caption}</span>
                <ExpandIcon className="size-5 shrink-0" />
              </span>
            </LightboxTrigger>
          </li>
        ))}
      </ul>
    </LightboxProvider>
  );
}
