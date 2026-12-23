import type { Localized } from "@/i18n/config";

/**
 * Aluna's "First-Time Camping Checklist" (Panduan Newbie), adapted from
 * Aluna's own social carousel, in English and Bahasa Melayu. The Malay group
 * names are Aluna's originals. Item ids are by position, not by wording, so a
 * visitor's saved ticks survive a change of language.
 */
export type ChecklistGroup = {
  id: string;
  title: Localized;
  items: Localized[];
};

export const firstTimeChecklist: ChecklistGroup[] = [
  {
    id: "tent-sleep",
    title: { en: "Tent & sleep", ms: "Khemah & Tidur" },
    items: [
      {
        en: "Tent + flysheet (practise pitching it at home first)",
        ms: "Khemah + flysheet (cuba pasang di rumah dulu)",
      },
      { en: "Groundsheet or tarp", ms: "Alas khemah atau tarp" },
      { en: "Sleeping bag", ms: "Beg tidur" },
      { en: "Sleeping mat or air mattress", ms: "Tikar tidur atau tilam angin" },
      { en: "Inflatable pillow", ms: "Bantal angin" },
    ],
  },
  {
    id: "light",
    title: { en: "Lights", ms: "Lampu & Cahaya" },
    items: [
      {
        en: "Headlamp (hands-free, so much easier)",
        ms: "Lampu kepala (tangan bebas, jauh lebih senang)",
      },
      { en: "Lantern for inside the tent", ms: "Lampu lantern untuk dalam khemah" },
      { en: "Backup torch", ms: "Lampu suluh simpanan" },
      { en: "Spare batteries", ms: "Bateri ganti" },
      { en: "Fully charged power bank", ms: "Power bank yang dicas penuh" },
    ],
  },
  {
    id: "cooking",
    title: { en: "Cooking & food", ms: "Masak & Makanan" },
    items: [
      { en: "Portable stove + gas canister", ms: "Dapur mudah alih + tong gas kecil" },
      { en: "Waterproof lighter or matches", ms: "Pemetik api kalis air atau mancis" },
      { en: "Pot, pan, plates & cutlery", ms: "Periuk, kuali, pinggan & sudu garpu" },
      { en: "Enough drinking water", ms: "Air minuman yang cukup" },
      {
        en: "Instant noodles, snacks & 3-in-1 coffee",
        ms: "Mi segera, snek & kopi 3 dalam 1",
      },
    ],
  },
  {
    id: "clothing",
    title: { en: "Clothing", ms: "Pakaian" },
    items: [
      { en: "Quick-dry clothes", ms: "Pakaian cepat kering" },
      { en: "Light jacket for cool nights", ms: "Jaket nipis untuk malam yang sejuk" },
      { en: "Raincoat or poncho", ms: "Baju hujan atau ponco" },
      { en: "Extra socks (trust us)", ms: "Stoking lebih (percayalah)" },
      { en: "Suitable shoes + slippers", ms: "Kasut yang sesuai + selipar" },
    ],
  },
  {
    id: "health-safety",
    title: { en: "Health & safety", ms: "Kesihatan & Keselamatan" },
    items: [
      { en: "First aid kit", ms: "Peti pertolongan cemas" },
      { en: "Mosquito repellent", ms: "Penghalau nyamuk" },
      { en: "Personal medication", ms: "Ubat-ubatan peribadi" },
      { en: "Sunblock & a hat", ms: "Sunblock & topi" },
      {
        en: "Whistle + emergency contact numbers",
        ms: "Wisel + nombor telefon kecemasan",
      },
    ],
  },
  {
    id: "hygiene",
    title: { en: "Hygiene", ms: "Kebersihan" },
    items: [
      { en: "Toothbrush & toothpaste", ms: "Berus gigi & ubat gigi" },
      { en: "Quick-dry towel", ms: "Tuala cepat kering" },
      { en: "Wet wipes & tissues", ms: "Tisu basah & tisu" },
      { en: "Eco-friendly soap", ms: "Sabun mesra alam" },
      { en: "Rubbish bags (leave no trace)", ms: "Beg sampah (jangan tinggalkan kesan)" },
    ],
  },
  {
    id: "often-forgotten",
    title: { en: "What first-timers always forget", ms: "Yang Newbie Selalu Lupa" },
    items: [
      { en: "Camping chair", ms: "Kerusi lipat" },
      { en: "Spare tent pegs + mallet", ms: "Pancang khemah ganti + tukul" },
      { en: "Rope or a clothesline", ms: "Tali atau ampaian" },
      {
        en: "Ziplock bags (to keep things dry)",
        ms: "Beg ziplock (supaya barang kekal kering)",
      },
      { en: "Slippers for night walks", ms: "Selipar untuk berjalan pada waktu malam" },
    ],
  },
];
