import type { Localized } from "@/i18n/config";
import { localImage } from "@/lib/images";
import type { GalleryCategory, GalleryImageSource } from "@/types/content";

/**
 * Fallback gallery, in English and Bahasa Melayu — real Aluna photography from the official asset library
 * (processed into public/assets/aluna/). Captions describe only what is
 * visible in each photo. Order matters: the homepage grid pairs positions
 * 1–7 with tile shapes (positions 2 and 3 are tall tiles, so use portrait photos).
 */
const photo = (
  file: string,
  alt: Localized,
  category: GalleryCategory,
  displayOrder: number,
  caption?: Localized,
): GalleryImageSource => ({
  id: file,
  ...localImage(`/assets/aluna/${file}`, alt.en),
  alt,
  category,
  caption,
  displayOrder,
});

export const galleryImages: GalleryImageSource[] = [
  photo(
    "gallery/shaded-walkways.jpg",
    {
      en: "Shaded walkways winding between coconut palms",
      ms: "Laluan teduh yang berliku di antara pohon kelapa",
    },
    "campsite",
    1,
    { en: "Shaded walkways", ms: "Laluan teduh" },
  ),
  photo(
    "gallery/valley-and-mountains.jpg",
    {
      en: "Green valley and layered mountains under a bright, cloudy sky",
      ms: "Lembah hijau dan banjaran gunung berlapis di bawah langit cerah berawan",
    },
    "nature",
    2,
    { en: "Lenggeng's hills", ms: "Perbukitan Lenggeng" },
  ),
  photo(
    "gallery/wildflowers.jpg",
    {
      en: "Small purple wildflowers in the grass with the campsite lawn behind",
      ms: "Bunga liar ungu kecil di celah rumput, dengan padang tapak perkhemahan di belakang",
    },
    "nature",
    3,
    { en: "Wildflowers in the grass", ms: "Bunga liar di celah rumput" },
  ),
  photo(
    "gallery/evening-grill-overlook.jpg",
    {
      en: "Two people by a charcoal grill on a terrace overlooking the hills at dusk",
      ms: "Dua orang di sebelah pemanggang arang di teres yang menghadap perbukitan pada waktu senja",
    },
    "moments",
    4,
    { en: "Evenings outdoors", ms: "Petang di luar" },
  ),
  photo(
    "gallery/orchard-and-hills.jpg",
    {
      en: "Leafy trees and open lawn at Aluna, with green hills under a bright sky",
      ms: "Pokok rendang dan padang rumput di Aluna, dengan bukit hijau di bawah langit cerah",
    },
    "campsite",
    5,
    { en: "Shade and open lawns", ms: "Teduhan dan padang rumput" },
  ),
  photo(
    "gallery/wide-lawn-and-sky.jpg",
    {
      en: "A wide green lawn under a big sky of white clouds",
      ms: "Padang rumput hijau yang luas di bawah langit berawan putih",
    },
    "nature",
    6,
    { en: "Room to breathe", ms: "Ruang lapang" },
  ),
  photo(
    "gallery/hillside-seat-view.jpg",
    {
      en: "A brick seat and table looking out over trees towards forested hills",
      ms: "Bangku dan meja bata menghadap pepohon dan bukit berhutan",
    },
    "nature",
    7,
    { en: "A seat with a view", ms: "Tempat duduk berpemandangan" },
  ),
  photo(
    "gallery/evening-grounds.jpg",
    {
      en: "The grounds at Aluna in soft evening light, with hills behind",
      ms: "Kawasan Aluna dalam cahaya petang yang lembut, dengan perbukitan di belakang",
    },
    "nature",
    8,
  ),
  photo(
    "gallery/valley-view.jpg",
    {
      en: "Hills and valley seen over the treetops on a clear afternoon",
      ms: "Pemandangan bukit dan lembah dari atas pucuk pokok pada petang yang cerah",
    },
    "nature",
    9,
  ),
  // Shown in other homepage sections (Basic Camp, the photo band, About), so
  // they come last: the grid skips them without shifting the tile shapes above.
  photo(
    "gallery/sandy-path-coconut-palms.jpg",
    {
      en: "A sandy path lined with coconut palms and flowering shrubs",
      ms: "Laluan berpasir yang dihiasi pohon kelapa dan pokok renek berbunga",
    },
    "campsite",
    10,
    { en: "Walks between the palms", ms: "Bersiar di celah pohon kelapa" },
  ),
  photo(
    "gallery/dusk-over-the-hills.jpg",
    {
      en: "Soft dusk light over forested hills around Aluna",
      ms: "Cahaya senja yang lembut di atas bukit berhutan sekitar Aluna",
    },
    "nature",
    11,
    { en: "Dusk over the hills", ms: "Senja di atas bukit" },
  ),
  photo(
    "gallery/coconuts.jpg",
    {
      en: "Looking up at a cluster of coconuts on a palm",
      ms: "Setandan kelapa di pohon, dilihat dari bawah",
    },
    "nature",
    12,
  ),
];
