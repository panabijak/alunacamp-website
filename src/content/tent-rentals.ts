import type { TentRentalSource } from "@/types/content";

/**
 * Tent rental per night, on top of a camp pitch. Confirmed by Aluna (promo
 * poster, December 2026). Fallback until Sanity is connected.
 */
export const tentRentals: TentRentalSource[] = [
  {
    id: "2-pax",
    label: { en: "2 pax", ms: "2 orang" },
    price: 40,
    originalPrice: 50,
    displayOrder: 1,
  },
  {
    id: "4-pax",
    label: { en: "4 pax", ms: "4 orang" },
    price: 80,
    originalPrice: 100,
    displayOrder: 2,
  },
  {
    id: "6-pax",
    label: { en: "6 pax", ms: "6 orang" },
    price: 170,
    originalPrice: 200,
    displayOrder: 3,
  },
];
