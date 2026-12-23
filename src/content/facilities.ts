import type { FacilitySource } from "@/types/content";

/**
 * Facilities confirmed by Aluna. Fallback until Sanity is connected.
 * Only list what is confirmed; planned items are labelled as planned.
 */
export const facilities: FacilitySource[] = [
  {
    id: "clubhouse",
    name: { en: "Clubhouse", ms: "Clubhouse" },
    description: {
      en: "Air-conditioned rooms you can book, and a shared space always open to every guest, with dining tables, a pool table, toys, board games and a fridge. Food is planned.",
      ms: "Bilik berhawa dingin yang boleh ditempah, dan ruang bersama yang sentiasa dibuka untuk semua tetamu, lengkap dengan meja makan, meja pool, mainan, permainan papan dan peti sejuk. Makanan masih dalam perancangan.",
    },
    displayOrder: 1,
  },
  {
    id: "toilets",
    name: { en: "Toilets and showers", ms: "Tandas dan bilik mandi" },
    description: {
      en: "Shared toilets for Basic Camp, a private toilet for Luxe Camp, and showers for both. No hot water at the camps; the clubhouse rooms have a water heater.",
      ms: "Tandas berkongsi untuk Basic Camp, tandas persendirian untuk Luxe Camp, dan bilik mandi untuk kedua-duanya. Tiada air panas di kawasan khemah; bilik clubhouse ada pemanas air.",
    },
    displayOrder: 2,
  },
  {
    id: "prayer-space",
    name: { en: "Prayer space", ms: "Ruang solat" },
    description: {
      en: "Available to guests on site.",
      ms: "Disediakan untuk tetamu di Aluna.",
    },
    displayOrder: 3,
  },
  {
    id: "parking",
    name: { en: "Parking", ms: "Parking" },
    description: {
      en: "Free, and close to the pitches.",
      ms: "Percuma, dan dekat dengan tapak khemah.",
    },
    displayOrder: 4,
  },
  {
    id: "plug-points",
    name: { en: "Plug points", ms: "Plug point" },
    description: {
      en: "At the clubhouse, where campers are welcome to charge their phones. The camping pitches don't have any for now, so a power bank helps.",
      ms: "Ada di clubhouse, dan tetamu khemah boleh cas telefon di sana. Tapak khemah belum ada plug point buat masa ini, jadi elok bawa power bank.",
    },
    displayOrder: 5,
  },
  {
    id: "sinks",
    name: { en: "Sinks", ms: "Sinki" },
    description: {
      en: "For washing your dishes.",
      ms: "Untuk membasuh pinggan mangkuk.",
    },
    displayOrder: 6,
  },
  {
    id: "signal",
    name: { en: "Wi-Fi and phone signal", ms: "Wi-Fi dan liputan telefon" },
    description: {
      en: "No Wi-Fi, but phone signal is good on every network.",
      ms: "Tiada Wi-Fi, tetapi liputan telefon baik untuk semua telco.",
    },
    displayOrder: 7,
  },
  {
    id: "night-lights",
    name: { en: "Lights at the pitches", ms: "Lampu di tapak khemah" },
    description: {
      en: "On the way. For now, bring a lantern or a torch.",
      ms: "Akan dipasang. Buat masa ini, bawa lantern atau lampu suluh.",
    },
    displayOrder: 8,
  },
];

/**
 * True since Aluna confirmed the full list (December 2026). While false, a
 * [CONTENT NEEDED] marker shows under the list.
 */
export const facilitiesListComplete = true;
