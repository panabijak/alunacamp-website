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
      en: "Air-conditioned rooms you can book, and a shared space open to every guest, with seating, a pool table, toys, board games and a fridge. Food is planned.",
      ms: "Bilik berhawa dingin yang boleh ditempah, dan ruang bersama yang dibuka untuk semua tetamu, lengkap dengan tempat duduk, meja pool, mainan, permainan papan dan peti sejuk. Makanan masih dalam perancangan.",
    },
    displayOrder: 1,
  },
  {
    id: "toilets",
    name: { en: "Toilets", ms: "Tandas" },
    description: {
      en: "Shared toilets for Basic Camp. Luxe Camp comes with a private toilet.",
      ms: "Tandas berkongsi untuk Basic Camp. Luxe Camp disediakan dengan tandas persendirian.",
    },
    displayOrder: 2,
  },
  {
    id: "plug-points",
    name: { en: "Plug points", ms: "Plug point" },
    description: {
      en: "At the clubhouse. The camping pitches don't have any for now, so bring a fully charged power bank.",
      ms: "Ada di clubhouse. Tapak khemah belum ada plug point buat masa ini, jadi bawa power bank yang dicas penuh.",
    },
    displayOrder: 3,
  },
];

/**
 * Set to true once Aluna confirms the full facilities list (showers, parking,
 * prayer space…). Until then a [CONTENT NEEDED] marker shows under the list.
 */
export const facilitiesListComplete = false;
