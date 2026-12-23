import type { Facility } from "@/types/content";

/**
 * Facilities confirmed by Aluna. Fallback until Sanity is connected.
 * Only list what is confirmed; planned items are labelled as planned.
 */
export const facilities: Facility[] = [
  {
    id: "clubhouse",
    name: "Clubhouse",
    description:
      "Air-conditioned rooms you can book now. A shared space for every guest, with toys and board games, is coming soon; a coffee machine, a freezer and food are planned.",
    displayOrder: 1,
  },
  {
    id: "toilets",
    name: "Toilets",
    description: "Shared toilets for Basic Camp. Luxe Camp comes with a private toilet.",
    displayOrder: 2,
  },
];

/**
 * Set to true once Aluna confirms the full facilities list (showers, parking,
 * electricity…). Until then a [CONTENT NEEDED] marker shows under the list.
 */
export const facilitiesListComplete = false;
