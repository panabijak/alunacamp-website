import { localImage } from "@/lib/images";
import type { GalleryCategory, GalleryImage } from "@/types/content";

/**
 * Fallback gallery — real Aluna photography from the official asset library
 * (processed into public/assets/aluna/). Captions describe only what is
 * visible in each photo. Order matters: the homepage mosaic pairs positions
 * 1–9 with tile shapes (position 4 is a tall tile, so use a portrait photo).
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
    "gallery/sandy-path-coconut-palms.jpg",
    "A sandy path lined with coconut palms and flowering shrubs",
    "campsite",
    1,
    "Walks between the palms",
  ),
  photo(
    "gallery/dusk-over-the-hills.jpg",
    "Soft dusk light over forested hills around Aluna",
    "nature",
    2,
    "Dusk over the hills",
  ),
  photo(
    "campsite/tent-pitches-under-palms.jpg",
    "Raised tent pitches edged in stone beneath a grove of coconut palms",
    "campsite",
    3,
    "Pitches under the palms",
  ),
  photo(
    "gallery/valley-and-mountains.jpg",
    "Green valley and layered mountains under a bright, cloudy sky",
    "nature",
    4,
    "Lenggeng's hills",
  ),
  photo(
    "gallery/orchard-and-hills.jpg",
    "Leafy trees and open lawn at Aluna, with green hills under a bright sky",
    "campsite",
    5,
    "Shade and open lawns",
  ),
  photo(
    "gallery/wildflowers.jpg",
    "Small purple wildflowers in the grass with the campsite lawn behind",
    "nature",
    6,
    "Wildflowers in the grass",
  ),
  photo(
    "gallery/evening-grill-overlook.jpg",
    "Two people by a charcoal grill on a terrace overlooking the hills at dusk",
    "moments",
    7,
    "Evenings outdoors",
  ),
  photo(
    "gallery/wide-lawn-and-sky.jpg",
    "A wide green lawn under a big sky of white clouds",
    "nature",
    8,
    "Room to breathe",
  ),
  photo(
    "gallery/hillside-seat-view.jpg",
    "A brick seat and table looking out over trees towards forested hills",
    "nature",
    9,
    "A seat with a view",
  ),
  photo(
    "gallery/shaded-walkways.jpg",
    "Shaded walkways winding between coconut palms",
    "campsite",
    10,
  ),
  photo(
    "gallery/valley-view.jpg",
    "Hills and valley seen over the treetops on a clear afternoon",
    "nature",
    11,
  ),
  photo("gallery/coconuts.jpg", "Looking up at a cluster of coconuts on a palm", "nature", 12),
];
