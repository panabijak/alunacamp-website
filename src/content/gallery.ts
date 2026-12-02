import { localImage } from "@/lib/images";
import type { GalleryCategory, GalleryImage } from "@/types/content";

/**
 * Fallback gallery — real Aluna photography from the official asset library
 * (processed into public/assets/aluna/). Captions describe only what is
 * visible in each photo. Order matters: the homepage grid pairs positions
 * 1–7 with tile shapes (positions 2 and 3 are tall tiles, so use portrait photos).
 */
const photo = (
  file: string,
  alt: string,
  category: GalleryCategory,
  displayOrder: number,
  caption?: string,
): GalleryImage => ({
  id: file,
  ...localImage(`/assets/aluna/${file}`, alt),
  category,
  caption,
  displayOrder,
});

export const galleryImages: GalleryImage[] = [
  photo(
    "gallery/shaded-walkways.jpg",
    "Shaded walkways winding between coconut palms",
    "campsite",
    1,
    "Shaded walkways",
  ),
  photo(
    "gallery/valley-and-mountains.jpg",
    "Green valley and layered mountains under a bright, cloudy sky",
    "nature",
    2,
    "Lenggeng's hills",
  ),
  photo(
    "gallery/wildflowers.jpg",
    "Small purple wildflowers in the grass with the campsite lawn behind",
    "nature",
    3,
    "Wildflowers in the grass",
  ),
  photo(
    "gallery/evening-grill-overlook.jpg",
    "Two people by a charcoal grill on a terrace overlooking the hills at dusk",
    "moments",
    4,
    "Evenings outdoors",
  ),
  photo(
    "gallery/orchard-and-hills.jpg",
    "Leafy trees and open lawn at Aluna, with green hills under a bright sky",
    "campsite",
    5,
    "Shade and open lawns",
  ),
  photo(
    "gallery/wide-lawn-and-sky.jpg",
    "A wide green lawn under a big sky of white clouds",
    "nature",
    6,
    "Room to breathe",
  ),
  photo(
    "gallery/hillside-seat-view.jpg",
    "A brick seat and table looking out over trees towards forested hills",
    "nature",
    7,
    "A seat with a view",
  ),
  photo(
    "gallery/evening-grounds.jpg",
    "The grounds at Aluna in soft evening light, with hills behind",
    "nature",
    8,
  ),
  photo(
    "gallery/valley-view.jpg",
    "Hills and valley seen over the treetops on a clear afternoon",
    "nature",
    9,
  ),
  // Shown in other homepage sections (Basic Camp, the photo band, About), so
  // they come last: the grid skips them without shifting the tile shapes above.
  photo(
    "gallery/sandy-path-coconut-palms.jpg",
    "A sandy path lined with coconut palms and flowering shrubs",
    "campsite",
    10,
    "Walks between the palms",
  ),
  photo(
    "gallery/dusk-over-the-hills.jpg",
    "Soft dusk light over forested hills around Aluna",
    "nature",
    11,
    "Dusk over the hills",
  ),
  photo("gallery/coconuts.jpg", "Looking up at a cluster of coconuts on a palm", "nature", 12),
];
