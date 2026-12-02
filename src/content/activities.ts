import type { Activity } from "@/types/content";

/** Activities confirmed by Aluna. Fallback until Sanity is connected. */
export const activities: Activity[] = [
  {
    id: "campfire",
    name: "Campfire",
    description: "Gather round the fire as the evening settles in.",
    displayOrder: 1,
  },
  {
    id: "movie-night",
    name: "Movie night",
    description: "Movie nights with our projector.",
    displayOrder: 2,
  },
  {
    id: "ping-pong",
    name: "Ping pong",
    description: "A friendly table-tennis match, or three.",
    displayOrder: 3,
  },
  {
    id: "frisbee",
    name: "Frisbee",
    description: "Plenty of open lawn for a game of frisbee.",
    displayOrder: 4,
  },
  {
    id: "darts",
    name: "Darts",
    description: "Test your aim with a round of darts.",
    displayOrder: 5,
  },
  {
    id: "bowling-kampung",
    name: "Bowling kampung",
    description: "Village-style bowling, simple and fun.",
    displayOrder: 6,
  },
  {
    id: "mini-football",
    name: "Mini football",
    description: "Small goals for a kickabout on the grass.",
    displayOrder: 7,
  },
  {
    id: "bubbles",
    name: "Bubbles for kids",
    description: "Bubble play for the little ones.",
    displayOrder: 8,
  },
  {
    id: "healing-chair",
    name: "Healing chairs",
    description: "Sink into a chair and simply do nothing.",
    displayOrder: 9,
  },
];
