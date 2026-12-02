import manifest from "@/content/generated/image-manifest.json";
import type { ImageAsset } from "@/types/content";

type ManifestEntry = { width: number; height: number; blurDataURL?: string };
const entries = manifest as Record<string, ManifestEntry>;

/**
 * Build an ImageAsset for a file in public/assets/aluna, reading its real
 * dimensions and blur placeholder from the generated manifest
 * (regenerate with `npm run assets`).
 */
export function localImage(src: string, alt: string): ImageAsset {
  const entry = entries[src];
  if (!entry) {
    throw new Error(`Image "${src}" is not in the image manifest. Run \`npm run assets\`.`);
  }
  return { src, alt, ...entry };
}
