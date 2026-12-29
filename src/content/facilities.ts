import type { FacilitySource } from "@/types/content";

/**
 * Facilities confirmed by Aluna. Fallback until Sanity is connected.
 * Only list what is confirmed; planned items are labelled as planned.
 * The clubhouse is left out on purpose: it has its own section.
 */
export const facilities: FacilitySource[] = [
  {
    id: "toilets",
    name: { en: "Toilets and showers", ms: "Tandas dan bilik mandi" },
    description: {
      en: "Shared toilets and showers for Saujana and Bayu. Rimba has a private toilet, with showers available. No hot water at the campsites; each clubhouse room has its own bathroom with a hot shower.",
      ms: "Tandas dan bilik mandi berkongsi untuk Saujana dan Bayu. Rimba ada tandas persendirian, dengan bilik mandi disediakan. Tiada air panas di tapak khemah; setiap bilik clubhouse ada bilik air sendiri dengan air panas.",
    },
    displayOrder: 1,
  },
  {
    id: "prayer-space",
    name: { en: "Prayer space", ms: "Ruang solat" },
    description: {
      en: "Available to guests on site.",
      ms: "Disediakan untuk tetamu di Aluna.",
    },
    displayOrder: 2,
  },
  {
    id: "parking",
    name: { en: "Parking", ms: "Parking" },
    description: {
      en: "Free, and close to the pitches.",
      ms: "Percuma, dan dekat dengan tapak khemah.",
    },
    displayOrder: 3,
  },
  {
    id: "plug-points",
    name: { en: "Plug points", ms: "Plug point" },
    description: {
      en: "At the clubhouse, where campers are welcome to charge their phones. The camping pitches don't have any for now, so a power bank helps.",
      ms: "Ada di clubhouse, dan tetamu khemah boleh cas telefon di sana. Tapak khemah belum ada plug point buat masa ini, jadi elok bawa power bank.",
    },
    displayOrder: 4,
  },
  {
    id: "sinks",
    name: { en: "Sinks", ms: "Sinki" },
    description: {
      en: "For washing your dishes.",
      ms: "Untuk membasuh pinggan mangkuk.",
    },
    displayOrder: 5,
  },
  {
    id: "signal",
    name: { en: "Wi-Fi and phone signal", ms: "Wi-Fi dan liputan telefon" },
    description: {
      en: "No Wi-Fi, but phone signal is good on every network.",
      ms: "Tiada Wi-Fi, tetapi liputan telefon baik untuk semua telco.",
    },
    displayOrder: 6,
  },
  {
    id: "night-lights",
    name: { en: "Lights at the pitches", ms: "Lampu di tapak khemah" },
    description: {
      en: "On the way. For now, bring a lantern or a torch.",
      ms: "Akan dipasang. Buat masa ini, bawa lantern atau lampu suluh.",
    },
    displayOrder: 7,
  },
];

/**
 * True since Aluna confirmed the full list (December 2026). While false, a
 * [CONTENT NEEDED] marker shows under the list.
 */
export const facilitiesListComplete = true;
