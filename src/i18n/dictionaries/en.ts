/**
 * English interface text. The Bahasa Melayu file (ms.ts) must match this
 * shape exactly, so a string missing in either language fails the build.
 * Business facts (prices, times, address) come from src/config and
 * src/content, not from here.
 */
export const en = {
  meta: {
    title: "Aluna Campsite · Camping in Lenggeng, Negeri Sembilan",
    description:
      "Aluna Campsite is a nature campsite in Lenggeng, Negeri Sembilan, about 1 hr 10 min from Kuala Lumpur. Camp beneath coconut palms or stay in a clubhouse room, with campfires, movie nights and room for the whole family.",
    keywords: [
      "Aluna Campsite",
      "campsite Lenggeng",
      "camping Lenggeng",
      "campsite Negeri Sembilan",
      "family camping Negeri Sembilan",
      "camping near Kuala Lumpur",
    ],
    shareAlt:
      "A winding garden path through coconut palms at Aluna Campsite in Lenggeng, Negeri Sembilan, with forested hills behind",
  },
  a11y: {
    skip: "Skip to content",
    openMaps: "(open in Google Maps, new tab)",
    opensWhatsApp: "(opens WhatsApp in a new tab)",
  },
  nav: {
    stay: "Stay",
    experience: "Things to do",
    facilities: "Facilities",
    gallery: "Photos",
    firstTime: "First trip",
    visit: "Visit",
    main: "Main",
    more: "More",
    footer: "Footer",
    home: "Aluna Campsite, home",
  },
  language: {
    label: "Language",
  },
  menu: {
    open: "Open menu",
    close: "Close menu",
    dialog: "Site menu",
    whatsapp: "WhatsApp us",
    directions: "Get directions",
  },
  book: "Book your stay",
  images: {
    hero: "A winding garden path through coconut palms and shady trees at Aluna Campsite, with forested hills under a blue sky",
    introTall: "Coconut palm fronds framing a view over the campsite towards green hills",
    introSmall: "A small lizard resting on a coconut palm beneath a cluster of green coconuts",
    band: "Soft dusk light over forested hills around Aluna",
    experience: "Friends sitting together, looking out over the treetops",
    visit: "A paved path through shady trees leading to a white bell tent on the lawn",
    close: "Golden sunset breaking through clouds over the hills and valley around Aluna",
    pitch: "Raised tent pitches edged in stone beneath a grove of coconut palms",
    notFound: "A sandy path winding between coconut palms",
  },
  hero: {
    script: "Your little",
    caps: "escape",
    capsLine: "into nature.",
    explore: "Explore Aluna",
    fromKL: (time: string) => `About ${time} from Kuala Lumpur`,
  },
  about: {
    label: "About Aluna",
    statement:
      "Coconut palms, open lawns and forested hills on the horizon. Campfires and movie nights after dark, games on the grass by day. Bring your people. Pitch your own tent, rent one of ours, or take a room.",
    highlight: "Bring your people.",
    fromKL: "From Kuala Lumpur",
    byCar: "By car, give or take traffic",
    campingFrom: "Camping from",
    promoUsually: (price: string) => `promo, usually ${price}`,
    checkIn: "Check-in",
    checkOutBy: (time: string) => `Check-out by ${time}`,
  },
  stay: {
    titleScript: "Stays",
    titleRest: "and prices",
    intro:
      "Camp prices are for the pitch only: bring your own tent or rent one from us. Or stay in an air-conditioned clubhouse room. All prices in RM.",
    tentRental: "Tent rental",
    tentRentalNote: "Add a tent to your pitch. Air mattress and air pillow included.",
    tentRentalUnit: "per night",
    addOns: "Add-ons",
    addOnsNote: "Extras for your stay. Mention them when you book.",
    comingSoon: "Coming soon",
    comingSoonNote: "More ways to stay at Aluna are being built.",
    goodToKnow: "Good to know",
    goodToKnowNote: "Before you book.",
    goodToKnowBody: (checkIn: string, checkOut: string) =>
      `Check-in from ${checkIn}, check-out by ${checkOut}. Promo prices show the usual price crossed out; please confirm rates and dates when you book.`,
  },
  card: {
    promo: "Promo price",
    price: "Price",
    priceWithUnit: (unit: string) => `Price ${unit}`,
    pricesUnit: (unit: string) => `Prices ${unit}.`,
    book: (name: string) => `Book ${name}`,
    ask: (name: string) => `Ask about ${name}`,
    from: "From",
    usualPrice: "Usual price",
    promoPrice: ", promo price",
    status: {
      open: "Open now",
      "coming-soon": "Coming soon",
      unavailable: "Currently unavailable",
    },
  },
  experience: {
    titleScript: "Things",
    titleRest: "to do",
    intro:
      "Games on the lawn by day, the fire and the projector after dark, with room for the whole family.",
    onSite: "Facilities",
    onSiteNote: "What's here, and what to bring.",
  },
  clubhouse: {
    titleScript: "Relax",
    titleRest: "at the clubhouse",
    intro: "Always open to every guest, whether you're camping or staying in a room.",
    rooms: "See the clubhouse rooms",
    viewer: "Clubhouse photo viewer",
  },
  gallery: {
    titleScript: "Photos",
    titleRest: "of Aluna",
    intro: "The palms, the paths, the hills and the evenings.",
    seeAll: (count: number) => `See all ${count} photos`,
    viewer: "Photo viewer",
    close: "Close photo viewer",
    previous: "Previous photo",
    next: "Next photo",
    viewLarger: "View larger",
  },
  firstTime: {
    titleScript: "First-time",
    titleRest: "camping checklist",
    introBefore: "Aluna's own ",
    introTerm: "Panduan Newbie",
    introAfter:
      ". Tick things off as you pack; your ticks stay on this device. Renting a tent from us? The tent, air mattress and air pillow are included, so there's no need to pack them.",
    showMalayGroupNames: true,
    stillUnsure: "Still unsure?",
    askTitle: "Ask before you pack",
    askWhatsApp: "Ask us on WhatsApp",
    threads: "See it on Threads",
    clear: "Clear all ticks",
  },
  visit: {
    titleScript: "Getting",
    titleRest: "here",
    address: "Address",
    fromKL: "From Kuala Lumpur",
    byCar: (time: string) => `About ${time} by car, depending on traffic`,
    checkInOut: "Check-in and check-out",
    inOut: (checkIn: string, checkOut: string) => `In from ${checkIn}, out by ${checkOut}`,
    questions: "Questions",
    directions: "Get directions",
  },
  close: {
    titleScript: "Book",
    titleRest: "your stay at Aluna",
    line: (checkIn: string, checkOut: string) =>
      `Check-in from ${checkIn}, check-out by ${checkOut}.`,
    viaWhatsApp: "Send us your date and group size on WhatsApp.",
  },
  footer: {
    findUs: "Find us",
    pages: "Pages",
    contact: "Contact",
    travelLine: (time: string, checkIn: string, checkOut: string) =>
      `About ${time} by car from Kuala Lumpur. Check-in from ${checkIn}, check-out by ${checkOut}.`,
  },
  notFound: {
    title: "Page not found",
    titleScript: "Page",
    titleRest: "not found",
    body: "The page you're looking for may have moved. The campsite is still where it was.",
    home: "Go to the homepage",
  },
  whatsapp: {
    general: "Hi Aluna! I'd like to ask about Aluna Campsite.",
    booking: (name?: string) =>
      [
        `Hi Aluna! I'd like to book ${name ? `${name} at ` : "a stay at "}Aluna Campsite.`,
        "",
        "Date:",
        "Number of guests:",
      ].join("\n"),
    askAbout: (name: string) => `Hi Aluna! I'd like to know more about the ${name}.`,
    firstTime: "Hi Aluna! It's my first time camping. Could you help me plan my trip?",
  },
};

export type Dictionary = typeof en;
