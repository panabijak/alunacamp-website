import type { PriceOptionSource } from "@/types/content";

/** Tent rental per night, on top of a camp pitch. Confirmed by Aluna (promo poster, December 2026). */
export const tentRentals: PriceOptionSource[] = [
  { label: { en: "2 pax", ms: "2 orang" }, price: 40, originalPrice: 50 },
  { label: { en: "4 pax", ms: "4 orang" }, price: 80, originalPrice: 100 },
  { label: { en: "6 pax", ms: "6 orang" }, price: 170, originalPrice: 200 },
];
