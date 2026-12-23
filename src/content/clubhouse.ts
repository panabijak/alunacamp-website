import type { Localized } from "@/i18n/config";
import { localImage } from "@/lib/images";
import type { GalleryImageSource } from "@/types/content";

/**
 * The clubhouse's own photographs, in English and Bahasa Melayu, shown in the
 * Clubhouse section and nowhere else on the page. Captions name what is in
 * each photo. Order matters: the first photo is the wide one (landscape), the
 * rest are portrait tiles.
 */
const photo = (
  file: string,
  displayOrder: number,
  caption: Localized,
  alt: Localized,
): GalleryImageSource => ({
  id: file,
  ...localImage(`/assets/aluna/facilities/${file}.jpg`, alt.en),
  alt,
  caption,
  category: "facilities",
  displayOrder,
});

export const clubhousePhotos: GalleryImageSource[] = [
  photo(
    "clubhouse-exterior",
    1,
    { en: "The clubhouse from outside", ms: "Clubhouse dari luar" },
    {
      en: "The clubhouse building, with the Aluna Campsite sign on its stone wall and a covered walkway",
      ms: "Bangunan clubhouse, dengan papan tanda Aluna Campsite pada dinding batu dan laluan berbumbung",
    },
  ),
  photo(
    "clubhouse-lounge",
    2,
    { en: "Lounge", ms: "Ruang santai" },
    {
      en: "Sofas, a table and orange chairs in the clubhouse, under a woven pendant lamp",
      ms: "Sofa, meja dan kerusi oren di clubhouse, di bawah lampu gantung anyaman",
    },
  ),
  photo(
    "clubhouse-pool-table",
    3,
    { en: "Pool table", ms: "Meja pool" },
    {
      en: "Racked pool balls on a green table in the clubhouse, with orange chairs behind",
      ms: "Bola pool tersusun di atas meja hijau di clubhouse, dengan kerusi oren di belakang",
    },
  ),
  photo(
    "clubhouse-dining-tables",
    4,
    { en: "Dining tables and fridge", ms: "Meja makan dan peti sejuk" },
    {
      en: "Marble-look dining tables with orange chairs in the clubhouse, and a black fridge by a brick pillar",
      ms: "Meja makan bercorak marmar dengan kerusi oren di clubhouse, dan peti sejuk hitam di tepi tiang bata",
    },
  ),
  photo(
    "clubhouse-washroom",
    5,
    { en: "Toilet", ms: "Tandas" },
    {
      en: "A clubhouse toilet with green wall tiles, a basin and a mirror",
      ms: "Tandas clubhouse dengan jubin dinding hijau, sinki dan cermin",
    },
  ),
];
