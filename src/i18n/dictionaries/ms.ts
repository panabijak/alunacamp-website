import type { Dictionary } from "./en";

/**
 * Teks antara muka Bahasa Melayu (bahasa lalai laman). Ditulis semula, bukan
 * diterjemah perkataan demi perkataan: nada mesra, ringkas dan mudah difahami
 * semua peringkat umur. Nama jenama dan istilah lazim kekal (Aluna Campsite,
 * Saujana, Bayu, Rimba, Clubhouse Room 1A, clubhouse, WhatsApp, Google Maps, Threads).
 */
export const ms: Dictionary = {
  meta: {
    title: "Aluna Campsite · Tapak perkhemahan di Lenggeng, Negeri Sembilan",
    description:
      "Aluna Campsite ialah tapak perkhemahan alam semula jadi di Lenggeng, Negeri Sembilan, kira-kira 1 jam 10 minit dari Kuala Lumpur. Berkhemah di bawah pohon kelapa atau menginap di bilik clubhouse, dengan unggun api, malam tayangan filem dan ruang yang luas untuk seisi keluarga.",
    keywords: [
      "Aluna Campsite",
      "tapak perkhemahan Lenggeng",
      "tempat camping Lenggeng",
      "tempat camping Negeri Sembilan",
      "perkhemahan keluarga Negeri Sembilan",
      "tempat camping dekat Kuala Lumpur",
    ],
    shareAlt:
      "Laluan taman yang berliku di antara pohon kelapa di Aluna Campsite, Lenggeng, Negeri Sembilan, dengan bukit berhutan di belakang",
  },
  a11y: {
    skip: "Langkau ke kandungan",
    openMaps: "(buka di Google Maps, tab baharu)",
    opensWhatsApp: "(buka WhatsApp dalam tab baharu)",
  },
  nav: {
    stay: "Penginapan",
    experience: "Aktiviti",
    facilities: "Kemudahan",
    gallery: "Galeri",
    firstTime: "Panduan Newbie",
    visit: "Lokasi",
    main: "Utama",
    more: "Lagi",
    footer: "Kaki halaman",
    home: "Aluna Campsite, laman utama",
  },
  language: {
    label: "Bahasa",
  },
  menu: {
    open: "Buka menu",
    close: "Tutup menu",
    dialog: "Menu laman",
    whatsapp: "WhatsApp kami",
    directions: "Dapatkan arah",
  },
  book: "Tempah sekarang",
  images: {
    hero: "Laluan taman yang berliku di antara pohon kelapa dan pokok rendang di Aluna Campsite, dengan bukit berhutan di bawah langit biru",
    introTall: "Pelepah kelapa membingkai pemandangan tapak perkhemahan dan bukit yang menghijau",
    introSmall: "Seekor cicak kecil berehat di pohon kelapa, di bawah setandan kelapa hijau",
    band: "Cahaya senja yang lembut di atas bukit berhutan sekitar Aluna",
    experience: "Sekumpulan kawan duduk bersama sambil menikmati pemandangan di atas pucuk pokok",
    visit:
      "Laluan berturap di bawah pokok rendang menuju ke sebuah khemah loceng putih di atas rumput",
    close: "Matahari terbenam keemasan menembusi awan di atas bukit dan lembah sekitar Aluna",
    pitch: "Tapak khemah yang ditinggikan dan berbingkai batu di bawah kebun kelapa",
    notFound: "Laluan berpasir yang berliku di antara pohon kelapa",
  },
  hero: {
    script: "Percutian kecil",
    caps: "ke",
    capsLine: "pangkuan alam.",
    explore: "Terokai Aluna",
    fromKL: (time: string) => `Kira-kira ${time} dari Kuala Lumpur`,
  },
  about: {
    label: "Tentang Aluna",
    statement:
      "Pohon kelapa, padang rumput yang luas dan bukit berhutan di kaki langit. Unggun api dan malam tayangan filem selepas senja, permainan di atas rumput pada waktu siang. Ajak keluarga dan kawan-kawan. Pasang khemah sendiri, sewa khemah kami, atau menginap di bilik.",
    highlight: "Ajak keluarga dan kawan-kawan.",
    fromKL: "Dari Kuala Lumpur",
    byCar: "Dengan kereta, bergantung pada trafik",
    campingFrom: "Tapak khemah dari",
    promoUsually: (price: string) => `promosi, harga biasa ${price}`,
    checkIn: "Daftar masuk",
    checkOutBy: (time: string) => `Daftar keluar sebelum ${time}`,
  },
  stay: {
    titleScript: "Penginapan",
    titleRest: "dan harga",
    intro:
      "Harga berkhemah adalah untuk tapak sahaja: bawa khemah sendiri atau sewa daripada kami. Boleh juga menginap di bilik clubhouse yang berhawa dingin. Semua harga dalam RM.",
    tentRental: "Sewa khemah",
    tentRentalNote: "Tambah khemah untuk tapak anda. Tilam dan bantal angin termasuk sekali.",
    tentRentalUnit: "satu malam",
    addOns: "Tambahan",
    addOnsNote: "Pilihan tambahan untuk penginapan anda. Beritahu kami semasa membuat tempahan.",
    comingSoon: "Akan datang",
    comingSoonNote: "Lebih banyak pilihan penginapan sedang disiapkan di Aluna.",
    goodToKnow: "Perlu tahu",
    goodToKnowNote: "Sebelum anda menempah.",
    goodToKnowBody: (checkIn: string, checkOut: string) =>
      `Daftar masuk dari ${checkIn}, daftar keluar sebelum ${checkOut}. Harga promosi dipaparkan bersama harga biasa yang dipotong; sila sahkan harga dan tarikh semasa membuat tempahan.`,
  },
  card: {
    promo: "Harga promosi",
    price: "Harga",
    priceWithUnit: (unit: string) => `Harga ${unit}`,
    pricesUnit: (unit: string) => `Harga ${unit}.`,
    book: (name: string) => `Tempah ${name}`,
    ask: (name: string) => `Tanya tentang ${name}`,
    from: "Dari",
    usualPrice: "Harga biasa",
    promoPrice: ", harga promosi",
    status: {
      open: "Dibuka sekarang",
      "coming-soon": "Akan datang",
      unavailable: "Tidak tersedia buat masa ini",
    },
  },
  experience: {
    titleScript: "Aktiviti",
    titleRest: "di Aluna",
    intro:
      "Permainan di atas rumput pada waktu siang, unggun api dan tayangan filem selepas senja, dengan ruang yang cukup untuk seisi keluarga.",
    onSite: "Kemudahan",
    onSiteNote: "Apa yang ada di Aluna, dan apa yang perlu dibawa.",
  },
  clubhouse: {
    titleScript: "Santai",
    titleRest: "di clubhouse",
    intro: "Sentiasa dibuka untuk semua tetamu, sama ada anda berkhemah atau menginap di bilik.",
    rooms: "Lihat bilik clubhouse",
    viewer: "Paparan foto clubhouse",
  },
  gallery: {
    titleScript: "Galeri",
    titleRest: "Aluna",
    intro: "Pohon kelapa, laluan yang teduh, perbukitan dan suasana petang.",
    seeAll: (count: number) => `Lihat kesemua ${count} foto`,
    viewer: "Paparan foto",
    close: "Tutup paparan foto",
    previous: "Foto sebelumnya",
    next: "Foto seterusnya",
    viewLarger: "Lihat lebih besar",
  },
  firstTime: {
    titleScript: "Panduan",
    titleRest: "Newbie",
    introBefore:
      "Senarai semak untuk kali pertama berkhemah, disediakan oleh Aluna sendiri. Tandakan barang sambil anda berkemas; tanda anda kekal pada peranti ini. Sewa khemah daripada kami? Khemah, tilam dan bantal angin disediakan, jadi tak perlu bawa sendiri.",
    introTerm: "",
    introAfter: "",
    showMalayGroupNames: false,
    stillUnsure: "Masih ragu-ragu?",
    askTitle: "Tanya dulu sebelum berkemas",
    askWhatsApp: "Tanya kami di WhatsApp",
    threads: "Lihat di Threads",
    clear: "Kosongkan semua tanda",
  },
  visit: {
    titleScript: "Cara",
    titleRest: "ke sini",
    address: "Alamat",
    fromKL: "Dari Kuala Lumpur",
    byCar: (time: string) => `Kira-kira ${time} dengan kereta, bergantung pada trafik`,
    checkInOut: "Daftar masuk dan keluar",
    inOut: (checkIn: string, checkOut: string) =>
      `Masuk dari ${checkIn}, keluar sebelum ${checkOut}`,
    questions: "Pertanyaan",
    directions: "Dapatkan arah",
  },
  close: {
    titleScript: "Tempah",
    titleRest: "penginapan anda di Aluna",
    line: (checkIn: string, checkOut: string) =>
      `Daftar masuk dari ${checkIn}, daftar keluar sebelum ${checkOut}.`,
    viaWhatsApp: "Hantarkan tarikh dan bilangan ahli kumpulan anda melalui WhatsApp.",
  },
  footer: {
    findUs: "Cari kami",
    pages: "Halaman",
    contact: "Hubungi kami",
    travelLine: (time: string, checkIn: string, checkOut: string) =>
      `Kira-kira ${time} dengan kereta dari Kuala Lumpur. Daftar masuk dari ${checkIn}, daftar keluar sebelum ${checkOut}.`,
  },
  notFound: {
    title: "Halaman tidak dijumpai",
    titleScript: "Halaman",
    titleRest: "tidak dijumpai",
    body: "Halaman yang anda cari mungkin telah dipindahkan. Tapak perkhemahan kami masih di tempat yang sama.",
    home: "Kembali ke laman utama",
  },
  whatsapp: {
    general: "Hai Aluna! Saya ingin bertanya tentang Aluna Campsite.",
    booking: (name?: string) =>
      [
        `Hai Aluna! Saya ingin membuat tempahan ${name ? `${name} ` : ""}di Aluna Campsite.`,
        "",
        "Tarikh:",
        "Bilangan tetamu:",
      ].join("\n"),
    askAbout: (name: string) => `Hai Aluna! Saya ingin tahu lebih lanjut tentang ${name}.`,
    firstTime:
      "Hai Aluna! Ini kali pertama saya berkhemah. Boleh bantu saya merancang percutian ini?",
  },
};
