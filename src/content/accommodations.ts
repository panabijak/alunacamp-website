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

/**
 * Fallback accommodation content (used until Sanity is connected), with
 * details confirmed by Aluna. Promo prices are shown with the usual price
 * crossed out; remove `originalPrice` when a promo ends.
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
    priceUnit: "per tent",
    features: [
      "Tent provided, fits 2 people",
      "Air mattress & air pillow for each guest",
      "Shared toilets",
    ],
    displayOrder: 1,
  },
  {
    id: "luxe-camp",
    name: "Luxe Camp",
    slug: "luxe-camp",
    summary: "A more comfortable camping stay, with your tent set up and ready when you arrive.",
    status: "open",
    // Aluna approved pairing Luxe Camp with the bell-tent photo.
    coverImage: localImage(
      "/assets/aluna/campsite/bell-tent-coconut-grove.jpg",
      "A canvas bell tent on a pitch beneath coconut palms at Aluna Campsite",
    ),
    pricing: [
      { label: "2 pax tent", price: 119, originalPrice: 149 },
      { label: "4 pax tent", price: 159, originalPrice: 199 },
      { label: "6 pax tent", price: 249, originalPrice: 299 },
    ],
    priceUnit: "per tent",
    features: ["Tent set up for you", "Air mattress & air pillow for each guest", "Private toilet"],
    displayOrder: 2,
  },
  {
    id: "clubhouse",
    name: "Clubhouse",
    slug: "clubhouse",
    summary: "Overnight rooms in the clubhouse, which is still being finished.",
    status: "coming-soon",
    pricing: [
      { label: "Room", price: 180, originalPrice: 220 },
      { label: "End room", price: 200, originalPrice: 250 },
    ],
    priceUnit: "per room, per night",
    features: ["The end room is larger and fits one extra guest"],
    displayOrder: 3,
  },
  {
    id: "cabin",
    name: "Cabin",
    slug: "cabin",
    summary: "A new way to stay at Aluna is taking shape. Details coming soon.",
    status: "coming-soon",
    displayOrder: 4,
  },
  {
    id: "caravan",
    name: "Caravan",
    slug: "caravan",
    summary: "Another way to stay at Aluna is on the way. Details coming soon.",
    status: "coming-soon",
    displayOrder: 5,
  },
];
