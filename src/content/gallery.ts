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
    "gallery/garden-and-palms.jpg",
    {
      en: "Sunlit coconut palms and garden at Aluna, with the Aluna sign on a stone wall behind",
      ms: "Pohon kelapa dan taman Aluna disinari matahari, dengan papan tanda Aluna pada dinding batu di belakang",
    },
    "campsite",
    1,
    { en: "Green all around", ms: "Hijau di sekeliling" },
  ),
  photo(
    "gallery/campsite-cat.jpg",
    {
      en: "A black and white cat stretched out beside a low brick wall",
      ms: "Seekor kucing hitam putih berbaring di tepi tembok bata yang rendah",
    },
    "moments",
    2,
    { en: "Taking it easy", ms: "Berehat santai" },
  ),
  photo(
    "gallery/charcoal-flames.jpg",
    {
      en: "Flames rising from glowing charcoal in a barrel grill",
      ms: "Api marak dari arang yang membara di dalam pemanggang tong",
    },
    "moments",
    3,
    { en: "Glowing charcoal", ms: "Arang yang membara" },
  ),
  photo(
    "gallery/sunset-behind-the-gazebo.jpg",
    {
      en: "A red-roofed gazebo and palms against a golden sunset, with hills in the distance",
      ms: "Gazebo beratap merah dan pokok palma berlatarkan matahari terbenam keemasan, dengan perbukitan di kejauhan",
    },
    "nature",
    4,
    { en: "Sunset by the gazebo", ms: "Senja di tepi gazebo" },
  ),
  photo(
    "gallery/sand-pitch-under-palms.jpg",
    {
      en: "A sand-filled camping pitch on the lawn, framed by coconut palms",
      ms: "Tapak khemah berpasir di atas padang rumput, dibingkai pohon kelapa",
    },
    "campsite",
    5,
    { en: "A Basic Camp pitch", ms: "Tapak Basic Camp" },
  ),
  photo(
    "gallery/pink-blossoms.jpg",
    {
      en: "Bright pink blossoms in the garden, with palms and a hill behind",
      ms: "Bunga merah jambu terang di taman, dengan pokok palma dan bukit di belakang",
    },
    "nature",
    6,
    { en: "The garden in bloom", ms: "Taman sedang berbunga" },
  ),
  photo(
    "gallery/clubhouse-pool-table.jpg",
    {
      en: "Racked pool balls on a green table in the clubhouse, with orange chairs behind",
      ms: "Bola pool tersusun di atas meja hijau di clubhouse, dengan kerusi oren di belakang",
    },
    "facilities",
    7,
    { en: "Pool table at the clubhouse", ms: "Meja pool di clubhouse" },
  ),
  photo(
    "gallery/clubhouse-lounge.jpg",
    {
      en: "Sofas, a table and orange chairs in the clubhouse, under a woven pendant lamp",
      ms: "Sofa, meja dan kerusi oren di clubhouse, di bawah lampu gantung anyaman",
    },
    "facilities",
    8,
    { en: "The clubhouse lounge", ms: "Ruang santai clubhouse" },
  ),
  photo(
    "gallery/sausages-on-the-grill.jpg",
    {
      en: "A row of sausages browning on a charcoal grill",
      ms: "Sebaris sosej sedang dipanggang di atas pemanggang arang",
    },
    "moments",
    9,
    { en: "Sausages on the grill", ms: "Sosej di atas pemanggang" },
  ),
  photo(
    "gallery/butterfly-on-wildflowers.jpg",
    {
      en: "A brown butterfly resting on small purple wildflowers",
      ms: "Rama-rama perang hinggap pada bunga liar ungu yang kecil",
    },
    "nature",
    10,
  ),
  photo(
    "gallery/sunlight-through-leaves.jpg",
    {
      en: "Sunlight breaking through bright green leaves, seen from below",
      ms: "Cahaya matahari menembusi dedaun hijau terang, dilihat dari bawah",
    },
    "nature",
    11,
  ),
  photo(
    "gallery/steps-through-the-garden.jpg",
    {
      en: "Concrete steps with black railings leading down through leafy trees",
      ms: "Tangga konkrit berpagar hitam menuruni kawasan pokok yang rendang",
    },
    "campsite",
    12,
  ),
  photo(
    "gallery/blue-hour-hills.jpg",
    {
      en: "The last light of day over dark blue hills and palms",
      ms: "Cahaya terakhir hari di atas perbukitan biru gelap dan pokok palma",
    },
    "nature",
    13,
  ),
  photo(
    "gallery/aluna-stone-sign.jpg",
    {
      en: "The green Aluna Campsite sign on a natural stone wall",
      ms: "Papan tanda hijau Aluna Campsite pada dinding batu semula jadi",
    },
    "campsite",
    14,
  ),
  photo(
    "gallery/shaded-walkways.jpg",
    {
      en: "Shaded walkways winding between coconut palms",
      ms: "Laluan teduh yang berliku di antara pohon kelapa",
    },
    "campsite",
    15,
    { en: "Shaded walkways", ms: "Laluan teduh" },
  ),
  photo(
    "gallery/valley-and-mountains.jpg",
    {
      en: "Green valley and layered mountains under a bright, cloudy sky",
      ms: "Lembah hijau dan banjaran gunung berlapis di bawah langit cerah berawan",
    },
    "nature",
    16,
    { en: "Lenggeng's hills", ms: "Perbukitan Lenggeng" },
  ),
  photo(
    "gallery/wildflowers.jpg",
    {
      en: "Small purple wildflowers in the grass with the campsite lawn behind",
      ms: "Bunga liar ungu kecil di celah rumput, dengan padang tapak perkhemahan di belakang",
    },
    "nature",
    17,
    { en: "Wildflowers in the grass", ms: "Bunga liar di celah rumput" },
  ),
  photo(
    "gallery/evening-grill-overlook.jpg",
    {
      en: "Two people by a charcoal grill on a terrace overlooking the hills at dusk",
      ms: "Dua orang di sebelah pemanggang arang di teres yang menghadap perbukitan pada waktu senja",
    },
    "moments",
    18,
    { en: "Evenings outdoors", ms: "Petang di luar" },
  ),
  photo(
    "gallery/orchard-and-hills.jpg",
    {
      en: "Leafy trees and open lawn at Aluna, with green hills under a bright sky",
      ms: "Pokok rendang dan padang rumput di Aluna, dengan bukit hijau di bawah langit cerah",
    },
    "campsite",
    19,
    { en: "Shade and open lawns", ms: "Teduhan dan padang rumput" },
  ),
  photo(
    "gallery/wide-lawn-and-sky.jpg",
    {
      en: "A wide green lawn under a big sky of white clouds",
      ms: "Padang rumput hijau yang luas di bawah langit berawan putih",
    },
    "nature",
    20,
    { en: "Room to breathe", ms: "Ruang lapang" },
  ),
  photo(
    "gallery/hillside-seat-view.jpg",
    {
      en: "A brick seat and table looking out over trees towards forested hills",
      ms: "Bangku dan meja bata menghadap pepohon dan bukit berhutan",
    },
    "nature",
    21,
    { en: "A seat with a view", ms: "Tempat duduk berpemandangan" },
  ),
  photo(
    "gallery/evening-grounds.jpg",
    {
      en: "The grounds at Aluna in soft evening light, with hills behind",
      ms: "Kawasan Aluna dalam cahaya petang yang lembut, dengan perbukitan di belakang",
    },
    "nature",
    22,
  ),
  photo(
    "gallery/valley-view.jpg",
    {
      en: "Hills and valley seen over the treetops on a clear afternoon",
      ms: "Pemandangan bukit dan lembah dari atas pucuk pokok pada petang yang cerah",
    },
    "nature",
    23,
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
    24,
    { en: "Walks between the palms", ms: "Bersiar di celah pohon kelapa" },
  ),
  photo(
    "gallery/dusk-over-the-hills.jpg",
    {
      en: "Soft dusk light over forested hills around Aluna",
      ms: "Cahaya senja yang lembut di atas bukit berhutan sekitar Aluna",
    },
    "nature",
    25,
    { en: "Dusk over the hills", ms: "Senja di atas bukit" },
  ),
  photo(
    "gallery/coconuts.jpg",
    {
      en: "Looking up at a cluster of coconuts on a palm",
      ms: "Setandan kelapa di pohon, dilihat dari bawah",
    },
    "nature",
    26,
  ),
];
