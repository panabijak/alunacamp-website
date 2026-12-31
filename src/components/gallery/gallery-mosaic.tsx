import Image from "next/image";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/types/content";
import { LightboxProvider, LightboxTrigger, type LightboxLabels } from "./lightbox";

/**
 * Tile shapes for the editorial grid, by position. Desktop (12 columns):
 * a 3:2 photograph on eight columns beside a portrait on four, the same
 * mirrored, then three 4:3s on four columns each. The portrait tiles take the
 * height of their row. Phones (2 columns): the wide ones full width, the
 * portraits and the 4:3 pair two-up. Positions 2 and 3 should be portrait photos.
 */
const shapes = [
  "col-span-2 aspect-3/2 md:col-span-8",
  "col-span-1 aspect-3/4 md:col-span-4 md:aspect-auto",
  "col-span-1 aspect-3/4 md:col-span-4 md:aspect-auto",
  "col-span-2 aspect-3/2 md:col-span-8",
  "col-span-1 aspect-square md:col-span-4 md:aspect-4/3",
  "col-span-1 aspect-square md:col-span-4 md:aspect-4/3",
  "col-span-2 aspect-3/2 md:col-span-4 md:aspect-4/3",
];

const sizes = [
  "(min-width: 1440px) 880px, (min-width: 768px) 66vw, 100vw",
  "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 50vw",
  "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 50vw",
  "(min-width: 1440px) 880px, (min-width: 768px) 66vw, 100vw",
  "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 50vw",
  "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 50vw",
  "(min-width: 1440px) 430px, (min-width: 768px) 33vw, 100vw",
];

/**
 * The photo grid: square-cornered photographs of different sizes on the page
 * grid, every one opening the full set in the lightbox. `exclude` keeps photos
 * already shown elsewhere on the page off the grid (they stay in the
 * lightbox). `children` render inside the lightbox context, so a heading can
 * carry a "See all photos" trigger.
 */
export function GalleryMosaic({
  images,
  exclude = [],
  labels,
  children,
}: {
  images: GalleryImage[];
  exclude?: string[];
  labels: LightboxLabels;
  children?: React.ReactNode;
}) {
  const wall = images
    .map((image, index) => ({ image, index }))
    .filter(({ image }) => !exclude.includes(image.src))
    .slice(0, shapes.length);

  return (
    <LightboxProvider images={images} labels={labels}>
      {children}
      <ul className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-6">
        {wall.map(({ image, index }, i) => (
          <li key={image.id} className={cn("relative", shapes[i])}>
            <LightboxTrigger
              index={index}
              label={image.caption ?? image.alt}
              className="group absolute inset-0 overflow-hidden rounded-photo bg-cream-200"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder={image.blurDataURL ? "blur" : "empty"}
                blurDataURL={image.blurDataURL}
                sizes={sizes[i]}
                style={{ objectPosition: image.position }}
                className="object-cover transition-transform duration-[400ms] ease-out-soft pointer-fine:group-hover:scale-[1.03] pointer-fine:group-hover:duration-[600ms]"
              />
            </LightboxTrigger>
          </li>
        ))}
      </ul>
    </LightboxProvider>
  );
}
