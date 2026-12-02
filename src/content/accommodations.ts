import type { Accommodation } from "@/types/content";

/**
 * Fallback accommodation content (used until Sanity is connected), with
 * prices confirmed by Aluna. Promo prices are shown with the usual price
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
    pricing: [{ price: 69, originalPrice: 80 }],
    features: ["Tent provided", "Shared toilets"],
    displayOrder: 1,
  },
  {
    id: "luxe-camp",
    name: "Luxe Camp",
    slug: "luxe-camp",
    summary: "A more comfortable camping stay, for groups of 2, 4 or 6.",
    status: "open",
    pricing: [
      { label: "2 pax", price: 119, originalPrice: 149 },
      { label: "4 pax", price: 159, originalPrice: 199 },
      { label: "6 pax", price: 249, originalPrice: 299 },
    ],
    priceNote: "Breakfast: RM10 per person",
    features: ["Tent provided", "Private toilet"],
    displayOrder: 2,
  },
  {
    id: "clubhouse",
    name: "Clubhouse",
    slug: "clubhouse",
    summary: "Stay overnight in a clubhouse room, including the end room.",
    status: "open",
    pricing: [
      { label: "Room", price: 180, originalPrice: 220 },
      { label: "End room", price: 200, originalPrice: 250 },
    ],
    priceNote: "Prices are per room, per night.",
    features: [],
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
