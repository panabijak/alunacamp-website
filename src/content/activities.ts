import type { ActivitySource } from "@/types/content";

/** Activities confirmed by Aluna, in English and Bahasa Melayu. Fallback until Sanity is connected. */
export const activities: ActivitySource[] = [
  {
    id: "campfire",
    name: { en: "Campfire", ms: "Unggun api" },
    description: {
      en: "Gather round the fire as the evening settles in.",
      ms: "Berkumpul di sekeliling unggun api sambil malam menjelma.",
    },
    displayOrder: 1,
  },
  {
    id: "movie-night",
    name: { en: "Movie night", ms: "Malam tayangan filem" },
    description: {
      en: "Movie nights with our projector.",
      ms: "Tonton filem bersama-sama dengan projektor kami.",
    },
    displayOrder: 2,
  },
  {
    id: "ping-pong",
    name: { en: "Ping pong", ms: "Ping pong" },
    description: {
      en: "A friendly table-tennis match, or three.",
      ms: "Perlawanan ping pong santai, satu pusingan atau lebih.",
    },
    displayOrder: 3,
  },
  {
    id: "frisbee",
    name: { en: "Frisbee", ms: "Frisbee" },
    description: {
      en: "Plenty of open lawn for a game of frisbee.",
      ms: "Padang rumput yang luas untuk bermain frisbee.",
    },
    displayOrder: 4,
  },
  {
    id: "darts",
    name: { en: "Darts", ms: "Dart" },
    description: {
      en: "Test your aim with a round of darts.",
      ms: "Uji ketepatan anda dengan permainan dart.",
    },
    displayOrder: 5,
  },
  {
    id: "bowling-kampung",
    name: { en: "Bowling kampung", ms: "Boling kampung" },
    description: {
      en: "Village-style bowling, simple and fun.",
      ms: "Boling ala kampung, ringkas dan menyeronokkan.",
    },
    displayOrder: 6,
  },
  {
    id: "mini-football",
    name: { en: "Mini football", ms: "Bola sepak mini" },
    description: {
      en: "Small goals for a kickabout on the grass.",
      ms: "Gol kecil untuk bersepak bola santai di atas rumput.",
    },
    displayOrder: 7,
  },
  {
    id: "bubbles",
    name: { en: "Bubbles for kids", ms: "Buih sabun untuk kanak-kanak" },
    description: {
      en: "Bubble play for the little ones.",
      ms: "Main buih sabun untuk si kecil.",
    },
    displayOrder: 8,
  },
  {
    id: "healing-chair",
    name: { en: "Healing chairs", ms: "Kerusi santai" },
    description: {
      en: "Sink into a chair and simply do nothing.",
      ms: "Duduk bersantai tanpa perlu buat apa-apa.",
    },
    displayOrder: 9,
  },
];
