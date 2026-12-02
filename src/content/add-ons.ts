import type { AddOn } from "@/types/content";

/** Add-ons confirmed by Aluna. Fallback until Sanity is connected. */
export const addOns: AddOn[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    price: 10,
    unit: "per person",
    note: "Available to all guests.",
    displayOrder: 0,
  },
  { id: "mattress", name: "Extra air mattress (single)", price: 20, displayOrder: 1 },
  {
    id: "bbq-pit",
    name: "BBQ pit",
    price: 35,
    note: "Comes with charcoal tongs and a grill mesh. Lost items are charged separately.",
    displayOrder: 2,
  },
  { id: "charcoal", name: "Charcoal", price: 10, unit: "per kg", displayOrder: 3 },
  { id: "fire-starter", name: "Fire starter", price: 3, unit: "per 5 pcs", displayOrder: 4 },
  { id: "bbq-full-set", name: "Full BBQ set", price: 45, displayOrder: 5 },
  { id: "birthday-setup", name: "Birthday setup", price: 100, displayOrder: 6 },
];
