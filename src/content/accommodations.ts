import { localImageL } from "@/lib/images";
import type { AccommodationSource } from "@/types/content";

/**
 * Basic Camp's card photo, chosen by the site owner: the sand pitch itself, as
 * in Aluna's own "Saujana, Basic Camp" post. The gallery grid skips it so it
 * never shows twice.
 */
export const basicCampCover = localImageL("/assets/aluna/gallery/sand-pitch-under-palms.jpg", {
  en: "A sand-filled Basic Camp pitch on the lawn, framed by coconut palms at Aluna Campsite",
  ms: "Tapak Basic Camp berpasir di atas padang rumput, dibingkai pohon kelapa di Aluna Campsite",
});

/** Room cards show the bedroom and its bathroom side by side. */
const roomPhoto = (file: string, alt: { en: string; ms: string }) =>
  localImageL(`/assets/aluna/facilities/${file}.jpg`, alt);

const perNight = { en: "per night", ms: "untuk satu malam" };
const perRoomNight = { en: "per room, per night", ms: "untuk satu bilik, satu malam" };
const roomFeatures = {
  airCon: { en: "Air conditioning", ms: "Penghawa dingin" },
  bathroom: { en: "Own bathroom with hot shower", ms: "Bilik air sendiri dengan air panas" },
};

/**
 * Fallback accommodation content (used until Sanity is connected), with
 * details confirmed by Aluna (promo poster, December 2026), in English and
 * Bahasa Melayu. Package names (Basic Camp, Luxe Camp) are brand names and stay
 * the same in both languages. Promo prices are shown with the usual price
 * crossed out; remove `originalPrice` when a promo ends.
 *
 * `features` lists only what Aluna has confirmed; add more as details come in.
 */
export const accommodations: AccommodationSource[] = [
  {
    id: "basic-camp",
    name: { en: "Basic Camp", ms: "Basic Camp" },
    slug: "basic-camp",
    summary: {
      en: "Camping the simple way, beneath the coconut palms.",
      ms: "Berkhemah secara ringkas di bawah pohon kelapa.",
    },
    status: "open",
    coverImage: basicCampCover,
    pricing: [{ price: 69, originalPrice: 80 }],
    priceUnit: perNight,
    features: {
      en: ["Pitch only", "Shared toilets"],
      ms: ["Tapak sahaja", "Tandas berkongsi"],
    },
    displayOrder: 1,
  },
  {
    id: "luxe-camp",
    name: { en: "Luxe Camp", ms: "Luxe Camp" },
    slug: "luxe-camp",
    summary: {
      en: "A pitch with more comfort: your toilet is private.",
      ms: "Tapak yang lebih selesa, lengkap dengan tandas persendirian.",
    },
    status: "open",
    // Aluna approved pairing Luxe Camp with the bell-tent photo.
    coverImage: localImageL("/assets/aluna/campsite/bell-tent-coconut-grove.jpg", {
      en: "A canvas bell tent on a pitch beneath coconut palms at Aluna Campsite",
      ms: "Khemah loceng kanvas di atas tapak di bawah pohon kelapa di Aluna Campsite",
    }),
    pricing: [{ price: 89, originalPrice: 100 }],
    priceUnit: perNight,
    features: {
      en: ["Pitch only", "Private toilet"],
      ms: ["Tapak sahaja", "Tandas persendirian"],
    },
    displayOrder: 2,
  },
  {
    id: "clubhouse-queen",
    name: { en: "Queen Room", ms: "Bilik Queen" },
    slug: "clubhouse-queen-room",
    summary: {
      en: "An air-conditioned room in the clubhouse with one queen bed.",
      ms: "Bilik berhawa dingin di clubhouse dengan sebuah katil queen.",
    },
    status: "open",
    coverImage: roomPhoto("clubhouse-queen-room", {
      en: "Queen Room: a queen bed with white linen, air conditioner and ceiling fan",
      ms: "Bilik Queen: katil queen bercadar putih, penghawa dingin dan kipas siling",
    }),
    gallery: [
      roomPhoto("clubhouse-queen-bathroom", {
        en: "Queen Room bathroom with a shower, water heater, toilet and basin",
        ms: "Bilik air Bilik Queen dengan pancuran, pemanas air, tandas dan sinki",
      }),
    ],
    pricing: [{ price: 250, originalPrice: 300 }],
    priceUnit: perRoomNight,
    features: {
      en: ["Sleeps 2", "1 queen bed", roomFeatures.airCon.en, roomFeatures.bathroom.en],
      ms: ["Untuk 2 orang", "1 katil queen", roomFeatures.airCon.ms, roomFeatures.bathroom.ms],
    },
    displayOrder: 3,
  },
  {
    id: "clubhouse-queen-single",
    name: { en: "Queen + Single Room", ms: "Bilik Queen + Single" },
    slug: "clubhouse-queen-single-room",
    summary: {
      en: "An air-conditioned room in the clubhouse with a queen bed and a single bed.",
      ms: "Bilik berhawa dingin di clubhouse dengan sebuah katil queen dan sebuah katil single.",
    },
    status: "open",
    coverImage: roomPhoto("clubhouse-queen-single-room", {
      en: "Queen + Single Room: the queen bed with white linen and the air conditioner",
      ms: "Bilik Queen + Single: katil queen bercadar putih dan penghawa dingin",
    }),
    gallery: [
      roomPhoto("clubhouse-queen-single-bathroom", {
        en: "Queen + Single Room bathroom with a shower, water heater, toilet and basin",
        ms: "Bilik air Bilik Queen + Single dengan pancuran, pemanas air, tandas dan sinki",
      }),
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
    displayOrder: 4,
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
    displayOrder: 5,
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
    displayOrder: 6,
  },
];
