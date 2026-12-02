/**
 * Aluna's "First-Time Camping Checklist" (Panduan Newbie), adapted from
 * Aluna's own social carousel. English first, with the original Malay
 * category names kept alongside.
 */
export type ChecklistGroup = {
  id: string;
  title: string;
  titleMalay: string;
  items: string[];
};

export const firstTimeChecklist: ChecklistGroup[] = [
  {
    id: "tent-sleep",
    title: "Tent & sleep",
    titleMalay: "Khemah & Tidur",
    items: [
      "Tent + flysheet (practise pitching it at home first)",
      "Groundsheet or tarp",
      "Sleeping bag",
      "Sleeping mat or air mattress",
      "Inflatable pillow",
    ],
  },
  {
    id: "light",
    title: "Lights",
    titleMalay: "Lampu & Cahaya",
    items: [
      "Headlamp (hands-free, so much easier)",
      "Lantern for inside the tent",
      "Backup torch",
      "Spare batteries",
      "Fully charged power bank",
    ],
  },
  {
    id: "cooking",
    title: "Cooking & food",
    titleMalay: "Masak & Makanan",
    items: [
      "Portable stove + gas canister",
      "Waterproof lighter or matches",
      "Pot, pan, plates & cutlery",
      "Enough drinking water",
      "Instant noodles, snacks & 3-in-1 coffee",
    ],
  },
  {
    id: "clothing",
    title: "Clothing",
    titleMalay: "Pakaian",
    items: [
      "Quick-dry clothes",
      "Light jacket for cool nights",
      "Raincoat or poncho",
      "Extra socks (trust us)",
      "Suitable shoes + slippers",
    ],
  },
  {
    id: "health-safety",
    title: "Health & safety",
    titleMalay: "Kesihatan & Keselamatan",
    items: [
      "First aid kit",
      "Mosquito repellent",
      "Personal medication",
      "Sunblock & a hat",
      "Whistle + emergency contact numbers",
    ],
  },
  {
    id: "hygiene",
    title: "Hygiene",
    titleMalay: "Kebersihan",
    items: [
      "Toothbrush & toothpaste",
      "Quick-dry towel",
      "Wet wipes & tissues",
      "Eco-friendly soap",
      "Rubbish bags (leave no trace)",
    ],
  },
  {
    id: "often-forgotten",
    title: "What first-timers always forget",
    titleMalay: "Yang Newbie Selalu Lupa",
    items: [
      "Camping chair",
      "Spare tent pegs + mallet",
      "Rope or a clothesline",
      "Ziplock bags (to keep things dry)",
      "Slippers for night walks",
    ],
  },
];
