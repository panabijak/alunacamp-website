import { localImage } from "@/lib/images";
import type { Accommodation } from "@/types/content";

/**
 * Basic Camp's card photo, chosen by the site owner: the sandy path between
 * the coconut palms. The gallery grid skips it so it never shows twice.
 */
export const basicCampCover = localImage(
  "/assets/aluna/gallery/sandy-path-coconut-palms.jpg",
  "A sandy path lined with coconut palms and flowering shrubs at Aluna Campsite",
);

/** Room cards show the bedroom and its bathroom side by side. */
const roomPhoto = (file: string, alt: string) =>
  localImage(`/assets/aluna/facilities/${file}.jpg`, alt);

/**
 * Fallback accommodation content (used until Sanity is connected), with
 * details confirmed by Aluna (promo poster, December 2026). Promo prices are
 * shown with the usual price crossed out; remove `originalPrice` when a promo
 * ends.
 *
 * `features` lists only what Aluna has confirmed; add more as details come in.
 */
export const accommodations: Accommodation[] = [
  {
    id: "basic-camp",
    name: "Basic Camp",
    slug: "basic-camp",
    summary: "Camping the simple way, beneath the coconut palms.",
    status: "open",
    coverImage: basicCampCover,
    pricing: [{ price: 69, originalPrice: 80 }],
    priceUnit: "per pitch",
    features: ["Pitch only", "Shared toilets"],
    displayOrder: 1,
  },
  {
    id: "luxe-camp",
    name: "Luxe Camp",
    slug: "luxe-camp",
    summary: "A pitch with more comfort: your toilet is private.",
    status: "open",
    // Aluna approved pairing Luxe Camp with the bell-tent photo.
    coverImage: localImage(
      "/assets/aluna/campsite/bell-tent-coconut-grove.jpg",
      "A canvas bell tent on a pitch beneath coconut palms at Aluna Campsite",
    ),
    pricing: [{ price: 89, originalPrice: 100 }],
    priceUnit: "per pitch",
    features: ["Pitch only", "Private toilet"],
    displayOrder: 2,
  },
  {
    id: "clubhouse-queen",
    name: "Queen Room",
    slug: "clubhouse-queen-room",
    summary: "An air-conditioned room in the clubhouse with one queen bed.",
    status: "open",
    coverImage: roomPhoto(
      "clubhouse-queen-room",
      "Queen Room: a queen bed with white linen, air conditioner and ceiling fan",
    ),
    gallery: [
      roomPhoto(
        "clubhouse-queen-bathroom",
        "Queen Room bathroom with a shower, water heater, toilet and basin",
      ),
    ],
    pricing: [{ price: 250, originalPrice: 300 }],
    priceUnit: "per room, per night",
    features: ["1 queen bed", "Air conditioning", "Bathroom with water heater"],
    displayOrder: 3,
  },
  {
    id: "clubhouse-queen-single",
    name: "Queen + Single Room",
    slug: "clubhouse-queen-single-room",
    summary: "An air-conditioned room in the clubhouse with a queen bed and a single bed.",
    status: "open",
    coverImage: roomPhoto(
      "clubhouse-queen-single-room",
      "Queen + Single Room: the queen bed with white linen and the air conditioner",
    ),
    gallery: [
      roomPhoto(
        "clubhouse-queen-single-bathroom",
        "Queen + Single Room bathroom with a shower, water heater, toilet and basin",
      ),
    ],
    pricing: [{ price: 300, originalPrice: 350 }],
    priceUnit: "per room, per night",
    features: ["1 queen bed + 1 single bed", "Air conditioning", "Bathroom with water heater"],
    displayOrder: 4,
  },
  {
    id: "cabin",
    name: "Cabin",
    slug: "cabin",
    summary: "A new way to stay at Aluna is taking shape. Details coming soon.",
    status: "coming-soon",
    displayOrder: 5,
  },
  {
    id: "caravan",
    name: "Caravan",
    slug: "caravan",
    summary: "Another way to stay at Aluna is on the way. Details coming soon.",
    status: "coming-soon",
    displayOrder: 6,
  },
];
