import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types/content";
import { LightboxProvider, LightboxTrigger } from "./lightbox";

/**
 * The photo wall: square-cornered tiles from line to line with a 2px gap.
 * The first tile takes four cells; every tile opens the full set in the
 * lightbox. `exclude` keeps photos already shown elsewhere on the page off the
 * wall (they stay in the lightbox). `children` render inside the lightbox
 * context, so a heading can carry a "See all photos" trigger.
 */
export function GalleryMosaic({
  images,
  limit = 9,
  exclude = [],
  children,
}: {
  images: GalleryImage[];
  limit?: number;
  exclude?: string[];
  children?: React.ReactNode;
}) {
  const wall = images
    .map((image, index) => ({ image, index }))
    .filter(({ image }) => !exclude.includes(image.src))
    .slice(0, limit);
  // On phones the big tile is one full row; drop the last small tile if it would sit alone.
  const orphan = (wall.length - 1) % 2 === 1;

  return (
    <LightboxProvider images={images}>
      {children}
      <ul className="mt-10 grid grid-cols-2 gap-0.5 md:mt-14 md:grid-cols-4">
        {wall.map(({ image, index }, i) => (
          <li
            key={image.id}
            className={cn(
              "relative",
              i === 0 ? "col-span-2 aspect-3/2 md:row-span-2 md:aspect-auto" : "aspect-3/2",
              orphan && i === wall.length - 1 && "hidden md:block",
            )}
          >
            <LightboxTrigger
              index={index}
              label={image.caption ?? image.alt}
              className="group absolute inset-0 overflow-hidden bg-cream-200"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder={image.blurDataURL ? "blur" : "empty"}
                blurDataURL={image.blurDataURL}
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[400ms] ease-out-soft pointer-fine:group-hover:scale-[1.03] pointer-fine:group-hover:duration-[600ms]"
              />
            </LightboxTrigger>
          </li>
        ))}
      </ul>
    </LightboxProvider>
  );
}
