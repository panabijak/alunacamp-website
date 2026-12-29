import type { AddOnSource } from "@/types/content";

/** Add-ons confirmed by Aluna, in English and Bahasa Melayu. Fallback until Sanity is connected. */
export const addOns: AddOnSource[] = [
  {
    id: "breakfast",
    name: { en: "Breakfast", ms: "Sarapan" },
    price: 15,
    unit: { en: "per person", ms: "seorang" },
    note: { en: "Available to all guests.", ms: "Disediakan untuk semua tetamu." },
    displayOrder: 0,
  },
  {
    id: "mattress",
    name: { en: "Air mattress (single)", ms: "Tilam angin (single)" },
    price: 20,
    unit: { en: "per stay", ms: "sekali bayar" },
    note: { en: "Already included with tent rental.", ms: "Sudah termasuk dalam sewa khemah." },
    displayOrder: 1,
  },
  {
    id: "bbq-pit",
    name: { en: "BBQ pit", ms: "Pemanggang BBQ" },
    price: 35,
    unit: { en: "per stay", ms: "sekali bayar" },
    note: {
      en: "Comes with charcoal tongs and a grill mesh. Lost items are charged separately.",
      ms: "Disertakan penyepit arang dan jaring pemanggang. Barang yang hilang dicaj berasingan.",
    },
    displayOrder: 2,
  },
  {
    id: "charcoal",
    name: { en: "Charcoal", ms: "Arang" },
    price: 10,
    unit: { en: "per kg", ms: "sekilogram" },
    displayOrder: 3,
  },
  {
    id: "fire-starter",
    name: { en: "Fire starter", ms: "Penghidup api" },
    price: 3,
    unit: { en: "per 5 pcs", ms: "untuk 5 ketul" },
    displayOrder: 4,
  },
  {
    id: "bbq-full-set",
    name: { en: "Full BBQ set", ms: "Set BBQ lengkap" },
    price: 45,
    displayOrder: 5,
  },
  {
    id: "birthday-setup",
    name: { en: "Birthday setup", ms: "Hiasan hari jadi" },
    price: 100,
    displayOrder: 6,
  },
];
