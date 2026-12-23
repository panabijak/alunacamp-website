import type { Localized } from "@/i18n/config";
import { localImage } from "@/lib/images";
import type { GalleryImageSource } from "@/types/content";

/**
 * The clubhouse's own photographs, in English and Bahasa Melayu, shown in the
 * Clubhouse section and nowhere else on the page. Captions name what is in
 * each photo; they show in the lightbox and name the tiles for screen readers. Order matters: positions 1, 6 and 11 are wide tiles
 * (landscape), the rest are portrait. The owner approved the photos with guests.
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
    "clubhouse-indoor-pool",
    1,
    { en: "The shared space and its fish pond", ms: "Ruang bersama dan kolam ikan" },
    {
      en: "The clubhouse's shared space: a blue-tiled fish pond, dining tables with orange chairs and a pool table",
      ms: "Ruang bersama clubhouse: kolam ikan berjubin biru, meja makan dengan kerusi oren dan meja pool",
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
    "clubhouse-playing-pool",
    3,
    { en: "A game of pool", ms: "Bermain pool" },
    {
      en: "A guest lining up a shot at the green pool table, with woven lamps and a fridge behind",
      ms: "Seorang tetamu membidik bola di meja pool hijau, dengan lampu anyaman dan peti sejuk di belakang",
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
    "clubhouse-radio",
    5,
    { en: "Radio and lantern", ms: "Radio dan lantern" },
    {
      en: "A vintage-style radio and a black lantern on pale green shelves",
      ms: "Radio bergaya lama dan lantern hitam di atas rak hijau pucat",
    },
  ),
  photo(
    "clubhouse-shared-space",
    6,
    { en: "Evening at the clubhouse", ms: "Malam di clubhouse" },
    {
      en: "The clubhouse's shared space, with a guest at the pool table and orange chairs around the tables",
      ms: "Ruang bersama clubhouse, dengan seorang tetamu di meja pool dan kerusi oren di keliling meja",
    },
  ),
  photo(
    "clubhouse-terrace",
    7,
    { en: "Terrace", ms: "Teras" },
    {
      en: "The view from the clubhouse terrace: a coconut palm and hills under a woven lamp",
      ms: "Pemandangan dari teras clubhouse: pohon kelapa dan bukit di bawah lampu anyaman",
    },
  ),
  photo(
    "clubhouse-pool-table",
    8,
    { en: "Pool table", ms: "Meja pool" },
    {
      en: "Racked pool balls on a green table in the clubhouse, with orange chairs behind",
      ms: "Bola pool tersusun di atas meja hijau di clubhouse, dengan kerusi oren di belakang",
    },
  ),
  photo(
    "clubhouse-washroom",
    9,
    { en: "Toilet", ms: "Tandas" },
    {
      en: "A clubhouse toilet with green wall tiles, a basin and a mirror",
      ms: "Tandas clubhouse dengan jubin dinding hijau, sinki dan cermin",
    },
  ),
  photo(
    "clubhouse-corner",
    10,
    { en: "A quiet corner", ms: "Sudut tenang" },
    {
      en: "A dining table with four orange chairs in a corner of the clubhouse, with a world map on the wall",
      ms: "Meja makan dengan empat kerusi oren di satu sudut clubhouse, dengan peta dunia di dinding",
    },
  ),
  photo(
    "clubhouse-exterior",
    11,
    { en: "The clubhouse from outside", ms: "Clubhouse dari luar" },
    {
      en: "The clubhouse building, with the Aluna Campsite sign on its stone wall and a covered walkway",
      ms: "Bangunan clubhouse, dengan papan tanda Aluna Campsite pada dinding batu dan laluan berbumbung",
    },
  ),
  photo(
    "clubhouse-sign-at-night",
    12,
    { en: "The sign at night", ms: "Papan tanda waktu malam" },
    {
      en: "The Aluna Campsite sign lit up on the clubhouse's stone wall at night",
      ms: "Papan tanda Aluna Campsite menyala pada dinding batu clubhouse waktu malam",
    },
  ),
];
