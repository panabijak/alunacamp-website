import type { ImageAsset } from "@/types/content";

/** An image as the `image` projection in queries.ts returns it (nulls already dropped). */
export type SanityImage = {
  url?: string;
  alt?: string;
  width?: number;
  height?: number;
  blurDataURL?: string;
  /** Fractions cut off each side in the Studio. */
  crop?: { top: number; bottom: number; left: number; right: number };
  /** The point of interest picked in the Studio, as fractions of the whole photo. */
  hotspot?: { x: number; y: number };
};

/** Widest version asked from Sanity; next/image makes the smaller sizes from it. */
const MAX_WIDTH = 2560;

const percent = (fraction: number) =>
  `${Math.round(Math.min(Math.max(fraction, 0), 1) * 1000) / 10}%`;

/**
 * Sanity image → ImageAsset, with the editor's crop and point of interest
 * applied. Returns undefined when no photo has been uploaded.
 */
export function toImageAsset(image: SanityImage | undefined): ImageAsset | undefined {
  if (!image?.url || !image.width || !image.height) return undefined;
  const { crop, hotspot } = image;

  const left = Math.round((crop?.left ?? 0) * image.width);
  const top = Math.round((crop?.top ?? 0) * image.height);
  const width = image.width - left - Math.round((crop?.right ?? 0) * image.width);
  const height = image.height - top - Math.round((crop?.bottom ?? 0) * image.height);

  const params = new URLSearchParams({ w: String(MAX_WIDTH), fit: "max", fm: "jpg", q: "90" });
  if (width !== image.width || height !== image.height) {
    params.set("rect", [left, top, width, height].join(","));
  }

  return {
    src: `${image.url}?${params}`,
    alt: image.alt ?? "",
    width,
    height,
    blurDataURL: image.blurDataURL,
    position:
      hotspot &&
      `${percent((hotspot.x * image.width - left) / width)} ${percent((hotspot.y * image.height - top) / height)}`,
  };
}
