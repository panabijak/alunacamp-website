import { localImageL } from "@/lib/images";
import type { AccommodationSource } from "@/types/content";

/** A photo of one accommodation. Each site and room only ever shows its own photos. */
const photo = (file: string, en: string, ms: string) =>
  localImageL(`/assets/aluna/${file}.jpg`, { en, ms });

const perNight = { en: "per night", ms: "untuk satu malam" };
const perRoomNight = { en: "per room, per night", ms: "untuk satu bilik, satu malam" };
const roomFeatures = {
  airCon: { en: "Air conditioning", ms: "Penghawa dingin" },
  bathroom: { en: "Own bathroom with hot shower", ms: "Bilik air sendiri dengan air panas" },
};

/**
 * Fallback accommodation content (used until Sanity is connected), with
 * details confirmed by Aluna (promo poster, December 2026), in English and
 * Bahasa Melayu. Site and room names (Saujana, Bayu, Rimba, Clubhouse Room 1A…) stay
 * the same in both languages. Promo prices are shown with the usual price
 * crossed out; remove `originalPrice` when a promo ends.
 *
 * `features` lists only what Aluna has confirmed; add more as details come in.
 */
export const accommodations: AccommodationSource[] = [
  {
    id: "saujana",
    name: { en: "Saujana", ms: "Saujana" },
    slug: "saujana",
    summary: {
      en: "An open, grassy campsite surrounded by coconut palms.",
      ms: "Tapak rumput yang terbuka, dikelilingi pohon kelapa.",
    },
    status: "open",
    coverImage: photo(
      "campsite/saujana-open-lawn",
      "The open lawn at Saujana, with coconut palms and hills behind",
      "Padang rumput terbuka di Saujana, dengan pohon kelapa dan bukit di belakang",
    ),
    gallery: [
      photo(
        "campsite/saujana-palms-and-hills",
        "Coconut palms along the edge of Saujana, with green hills beyond",
        "Pohon kelapa di pinggir Saujana, dengan bukit hijau di kejauhan",
      ),
      photo(
        "gallery/open-garden-lawn",
        "The grass at Saujana on a sunny day, under a blue sky",
        "Padang rumput Saujana pada hari yang cerah, di bawah langit biru",
      ),
    ],
    pricing: [{ price: 69, originalPrice: 80 }],
    priceUnit: perNight,
    features: {
      en: ["Pitch only", "Shared toilets and showers", "5 pitches"],
      ms: ["Tapak sahaja", "Tandas dan bilik mandi berkongsi", "5 tapak"],
    },
    displayOrder: 1,
  },
  {
    id: "bayu",
    name: { en: "Bayu", ms: "Bayu" },
    slug: "bayu",
    summary: {
      en: "A sandy campsite near the clubhouse, surrounded by trees.",
      ms: "Tapak berpasir berhampiran clubhouse, dikelilingi pokok.",
    },
    status: "open",
    coverImage: photo(
      "campsite/bayu-tent-on-site",
      "A large beige tent pitched at Bayu, below a slope with trees",
      "Khemah besar warna krem di Bayu, di kaki cerun yang berpokok",
    ),
    gallery: [
      photo(
        "campsite/bayu-sandy-ground",
        "The sandy ground at Bayu, with tall trees behind",
        "Tanah berpasir di Bayu, dengan pokok tinggi di belakang",
      ),
      photo(
        "campsite/bayu-trees-and-sky",
        "The slope and trees around Bayu under a blue sky, with a brick house beyond",
        "Cerun dan pokok di sekeliling Bayu di bawah langit biru, dengan rumah bata di belakang",
      ),
    ],
    pricing: [{ price: 69, originalPrice: 80 }],
    priceUnit: perNight,
    features: {
      en: ["Pitch only", "Shared toilets and showers", "5 pitches"],
      ms: ["Tapak sahaja", "Tandas dan bilik mandi berkongsi", "5 tapak"],
    },
    displayOrder: 2,
  },
  {
    id: "rimba",
    name: { en: "Rimba", ms: "Rimba" },
    slug: "rimba",
    summary: {
      en: "A shaded campsite surrounded by trees.",
      ms: "Tapak yang teduh, dikelilingi pokok.",
    },
    status: "open",
    coverImage: photo(
      "campsite/rimba-tent-and-toilet",
      "A beige tent at Rimba beside its stone-walled toilet, with trees behind",
      "Khemah warna krem di Rimba di sebelah tandas berdinding batu, dengan pokok di belakang",
    ),
    gallery: [
      photo(
        "campsite/bell-tent-coconut-grove",
        "A canvas bell tent at Rimba beneath the coconut palms",
        "Khemah loceng kanvas di Rimba, di bawah pohon kelapa",
      ),
      photo(
        "campsite/rimba-shaded-pitch",
        "A tent on its pitch at Rimba, shaded by palms and tall trees",
        "Khemah di atas tapak Rimba, diteduhi pohon kelapa dan pokok tinggi",
      ),
    ],
    pricing: [{ price: 89, originalPrice: 100 }],
    priceUnit: perNight,
    features: {
      en: ["Pitch only", "Private toilet", "Showers available", "4 pitches"],
      ms: ["Tapak sahaja", "Tandas persendirian", "Bilik mandi disediakan", "4 tapak"],
    },
    displayOrder: 3,
  },
  {
    id: "clubhouse-1a",
    name: { en: "Clubhouse Room 1A", ms: "Clubhouse Room 1A" },
    slug: "clubhouse-room-1a",
    summary: {
      en: "A Queen Room in the clubhouse, with one queen bed.",
      ms: "Bilik Queen di clubhouse, dengan sebuah katil queen.",
    },
    status: "open",
    coverImage: photo(
      "facilities/clubhouse-room-1a-bed",
      "Clubhouse Room 1A: a queen bed with white linen, a ceiling fan and air conditioner",
      "Clubhouse Room 1A: katil queen bercadar putih, kipas siling dan penghawa dingin",
    ),
    gallery: [
      photo(
        "facilities/clubhouse-room-1a-bathroom",
        "The bathroom of Room 1A, with a rain shower, water heater, toilet and basin",
        "Bilik air Room 1A, dengan pancuran, pemanas air, tandas dan sinki",
      ),
      photo(
        "facilities/clubhouse-room-1a-front",
        "The queen bed in Room 1A seen from its foot, with a clothes rack beside it",
        "Katil queen Room 1A dari hujung katil, dengan rak baju di sebelahnya",
      ),
      photo(
        "facilities/clubhouse-room-1a-corner",
        "Room 1A from the bed, with a clothes rack and a wall lamp",
        "Room 1A dari arah katil, dengan rak baju dan lampu dinding",
      ),
    ],
    pricing: [{ price: 250, originalPrice: 300 }],
    priceUnit: perRoomNight,
    features: {
      en: ["Sleeps 2", "1 queen bed", roomFeatures.airCon.en, roomFeatures.bathroom.en],
      ms: ["Untuk 2 orang", "1 katil queen", roomFeatures.airCon.ms, roomFeatures.bathroom.ms],
    },
    displayOrder: 4,
  },
  {
    id: "clubhouse-1b",
    name: { en: "Clubhouse Room 1B", ms: "Clubhouse Room 1B" },
    slug: "clubhouse-room-1b",
    summary: {
      en: "A Queen Room in the clubhouse, with one queen bed.",
      ms: "Bilik Queen di clubhouse, dengan sebuah katil queen.",
    },
    status: "open",
    coverImage: photo(
      "facilities/clubhouse-room-1b-bed",
      "Clubhouse Room 1B: a queen bed with white linen, a clothes rack and air conditioner",
      "Clubhouse Room 1B: katil queen bercadar putih, rak baju dan penghawa dingin",
    ),
    gallery: [
      photo(
        "facilities/clubhouse-room-1b-bathroom",
        "The bathroom of Room 1B, with terracotta tiles, a hot shower, toilet and basin",
        "Bilik air Room 1B, dengan jubin terakota, pancuran air panas, tandas dan sinki",
      ),
      photo(
        "facilities/clubhouse-room-1b-side",
        "The queen bed in Room 1B from the side, under a ceiling fan",
        "Katil queen Room 1B dari sisi, di bawah kipas siling",
      ),
      photo(
        "facilities/clubhouse-room-1b-corner",
        "Room 1B from the clothes rack, with the bed and wooden floor",
        "Room 1B dari arah rak baju, dengan katil dan lantai kayu",
      ),
    ],
    pricing: [{ price: 250, originalPrice: 300 }],
    priceUnit: perRoomNight,
    features: {
      en: ["Sleeps 2", "1 queen bed", roomFeatures.airCon.en, roomFeatures.bathroom.en],
      ms: ["Untuk 2 orang", "1 katil queen", roomFeatures.airCon.ms, roomFeatures.bathroom.ms],
    },
    displayOrder: 5,
  },
  {
    id: "clubhouse-2",
    name: { en: "Clubhouse Room 2", ms: "Clubhouse Room 2" },
    slug: "clubhouse-room-2",
    summary: {
      en: "A Queen + Single Room in the clubhouse, with a queen bed and a single bed.",
      ms: "Bilik Queen + Single di clubhouse, dengan sebuah katil queen dan sebuah katil single.",
    },
    status: "open",
    coverImage: photo(
      "facilities/clubhouse-room-2-bed",
      "Clubhouse Room 2: the queen bed with white linen, a window and air conditioner",
      "Clubhouse Room 2: katil queen bercadar putih, tingkap dan penghawa dingin",
    ),
    gallery: [
      photo(
        "facilities/clubhouse-room-2-bathroom",
        "The bathroom of Room 2, with green tiles, a hot shower, toilet and basin",
        "Bilik air Room 2, dengan jubin hijau, pancuran air panas, tandas dan sinki",
      ),
      photo(
        "facilities/clubhouse-room-2-corner",
        "Room 2 from the other side, with the queen bed, clothes rack and window",
        "Room 2 dari sebelah lagi, dengan katil queen, rak baju dan tingkap",
      ),
      photo(
        "facilities/clubhouse-room-2-shower",
        "The bathroom of Room 2 from the door, with green tiles and a water heater",
        "Bilik air Room 2 dari arah pintu, dengan jubin hijau dan pemanas air",
      ),
    ],
    pricing: [{ price: 300, originalPrice: 350 }],
    priceUnit: perRoomNight,
    features: {
      en: [
        "Sleeps 3",
        "1 queen bed + 1 single bed",
        roomFeatures.airCon.en,
        roomFeatures.bathroom.en,
      ],
      ms: [
        "Untuk 3 orang",
        "1 katil queen + 1 katil single",
        roomFeatures.airCon.ms,
        roomFeatures.bathroom.ms,
      ],
    },
    displayOrder: 6,
  },
  {
    id: "cabin",
    name: { en: "Cabin", ms: "Kabin" },
    slug: "cabin",
    summary: {
      en: "A new way to stay at Aluna is taking shape. Details coming soon.",
      ms: "Pilihan penginapan baharu di Aluna sedang disiapkan. Butirannya akan dikongsi tidak lama lagi.",
    },
    status: "coming-soon",
    displayOrder: 7,
  },
  {
    id: "caravan",
    name: { en: "Caravan", ms: "Karavan" },
    slug: "caravan",
    summary: {
      en: "Another way to stay at Aluna is on the way. Details coming soon.",
      ms: "Satu lagi pilihan penginapan di Aluna bakal tiba. Butirannya akan dikongsi tidak lama lagi.",
    },
    status: "coming-soon",
    displayOrder: 8,
  },
];
