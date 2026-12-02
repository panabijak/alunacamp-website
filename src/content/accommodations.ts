import { localImage } from "@/lib/images";
import type { Accommodation } from "@/types/content";

/**
 * Fallback accommodation content, used until Sanity is connected.
 * In production, accommodation types are managed in Sanity (Accommodation
 * documents) — new types appear on the site without code changes.
 */
export const accommodations: Accommodation[] = [
  {
    id: "campsite",
    name: "Campsite",
    slug: "campsite",
    summary:
      "Tent camping beneath the coconut palms, with open lawns around you and forested hills on the horizon.",
    status: "open",
    coverImage: localImage(
      "/assets/aluna/campsite/bell-tent-coconut-grove.jpg",
      "A canvas bell tent on a pitch beneath coconut palms at Aluna Campsite",
    ),
    // Features and price are left empty on purpose: add the confirmed details in Sanity.
    features: [],
    price: undefined,
    bookingCta: { label: "Book a pitch" },
    displayOrder: 1,
  },
  {
    id: "cabin",
    name: "Cabin",
    slug: "cabin",
    summary: "A new way to stay at Aluna is taking shape. Details coming soon.",
    status: "coming-soon",
    displayOrder: 2,
  },
  {
    id: "caravan",
    name: "Caravan",
    slug: "caravan",
    summary: "Another way to stay at Aluna is on the way. Details coming soon.",
    status: "coming-soon",
    displayOrder: 3,
  },
];
