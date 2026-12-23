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
      en: "Air-conditioned rooms you can book now. A shared space for every guest, with toys and board games, is coming soon; a coffee machine, a freezer and food are planned.",
      ms: "Bilik berhawa dingin yang boleh ditempah sekarang. Ruang bersama untuk semua tetamu, lengkap dengan mainan dan permainan papan, akan dibuka tidak lama lagi; mesin kopi, peti sejuk beku dan makanan juga dalam perancangan.",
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
];

/**
 * Set to true once Aluna confirms the full facilities list (showers, parking,
 * electricity…). Until then a [CONTENT NEEDED] marker shows under the list.
 */
export const facilitiesListComplete = false;
