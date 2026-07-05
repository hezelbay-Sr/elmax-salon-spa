// Data sourced from https://elmaxdubai.com/ (fetched 2026-07-06).
// Every block below is labeled REAL (pulled directly from their live site) or
// PLACEHOLDER (not published anywhere — confirm with the salon before pitching as fact).
//
// NOTE ON IMAGES: the real site uses AI-generated photos (Midjourney/ChatGPT —
// visible directly in their image filenames, e.g. "-ar_169_-raw_-v_6.1_..." and
// "ChatGPT-Image-..."). Those were not used here. Every photo in public/images
// is a real, free-to-use stock photo (Pexels), verified with curl before download.

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface Review {
  name: string;
  text: string;
}

export const salon = {
  // REAL
  name: "ELMAX Salon & Spa",
  shortName: "ELMAX",
  tagline: "A Stunning Masterpiece",
  subTagline: "Dubai's premier hair salon & spa — trusted by 5,000+ happy clients",
  logo: "/images/logo.png",

  // Template structure kept as-is (charcoal bg, gradient glow blobs), with the
  // primary accent pulled from their real logo's gold-on-black color instead
  // of the template's default emerald green (see CLAUDE.md Branding Rules).
  colors: {
    bg: "#1C1815",
    bgAlt: "#241F1A",
    surface: "#2B2520",
    border: "#3A322A",
    primary: "#F2B705",
    primaryDark: "#B8890A",
    primaryLight: "#F8D666",
    onPrimary: "#241A02",
    goldGlow: "#A69373",
    cream: "#F5EFE4",
    text: "#F5EFE4",
    textMuted: "#B7AB9A",
    charcoal: "#0E0D0C",
    cardBlack: "#1B1917",
    emerald: "#1B4332",
    plum: "#3D2354",
  },

  // REAL — Media City branch used as the primary location (2 branches exist; JLT is the other)
  contact: {
    area: "Dubai Media City",
    city: "Dubai",
    address: "Arjaan by Rotana, Dubai Media City, Dubai, UAE",
    phone: "+971 56 688 2288",
    whatsappLink: "https://wa.me/971566882288",
    email: "elmax.main.reception@gmail.com",
    hours: "Daily · 10:00 AM – 10:00 PM",
    instagram: "https://instagram.com/elmax_salon_and_spa",
    facebook: "https://www.google.com/maps/search/?api=1&query=ELMAX+Salon+Spa+Arjaan+by+Rotana+Dubai+Media+City",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=ELMAX+Salon+Spa+Arjaan+by+Rotana+Dubai+Media+City",
  },

  // REAL trust stats, from their About page (4.9 Google rating, 5,000+ clients)
  stats: {
    rating: "4.9",
    ratingLabel: "Google Rating",
    clients: "5,000+",
  },

  // Free-to-use real stock photos (Pexels) — see note at top of file
  hero: {
    titleMain: "A Stunning",
    titleEm: "Masterpiece",
    images: ["/images/gallery-1.jpg", "/images/gallery-3.jpg", "/images/gallery-4.jpg"],
  },
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],

  // REAL — categories match the Ladies Services nav on their live site
  // (Pressotherapy and Other Services trimmed for this curated demo)
  categories: [
    { id: "hair", name: "Hair", image: "/images/cat-hair.jpg" },
    { id: "nails", name: "Nails", image: "/images/cat-nails.jpg" },
    { id: "waxing", name: "Waxing", image: "/images/cat-waxing.jpg" },
    { id: "lashes", name: "Eyelashes", image: "/images/cat-lashes.jpg" },
    { id: "brows", name: "Brows", image: "/images/cat-brows.jpg" },
  ] satisfies Category[],

  // Hair and Eyelashes prices are REAL, pulled from their live Prices pages.
  // Where the site lists a range, the middle of the range is shown here.
  // Nails, Waxing, and Brows prices are PLACEHOLDER — not published on their
  // site; confirm real ones with the salon before pitching as fact.
  services: {
    hair: [
      { id: "hair-1", name: "Haircut with Blow Dry", price: 350, duration: "60 min" },
      { id: "hair-2", name: "Balayage / Ombre / Shatush", price: 1300, duration: "180 min" },
      { id: "hair-3", name: "Keratin Treatment", price: 1300, duration: "150 min" },
    ],
    nails: [
      { id: "nails-1", name: "Classic Manicure", price: 120, duration: "45 min" },
      { id: "nails-2", name: "Classic Pedicure", price: 150, duration: "60 min" },
      { id: "nails-3", name: "Gel Nail Extensions", price: 280, duration: "90 min" },
    ],
    waxing: [
      { id: "waxing-1", name: "Brazilian Wax", price: 160, duration: "30 min" },
      { id: "waxing-2", name: "Full Legs Wax", price: 180, duration: "45 min" },
      { id: "waxing-3", name: "Underarms Wax", price: 70, duration: "15 min" },
    ],
    lashes: [
      { id: "lashes-1", name: "Classic Extensions Full Set", price: 340, duration: "90 min" },
      { id: "lashes-2", name: "Volume 3D-4D Extensions", price: 420, duration: "120 min" },
      { id: "lashes-3", name: "Eyelash Lamination", price: 150, duration: "45 min" },
    ],
    brows: [
      { id: "brows-1", name: "Eyebrow Threading", price: 40, duration: "15 min" },
      { id: "brows-2", name: "Eyebrow Tint", price: 60, duration: "20 min" },
      { id: "brows-3", name: "Eyebrow Henna", price: 90, duration: "30 min" },
    ],
  } as Record<string, Service[]>,

  // PLACEHOLDER — no individual staff names are published; their About page
  // only mentions "a team of skilled therapists from Russian, Asian, and
  // Arabic backgrounds" without naming anyone
  stylists: [
    { id: "stylist-1", name: "[Stylist 1]", role: "Senior Hair Colorist", initials: "S1" },
    { id: "stylist-2", name: "[Stylist 2]", role: "Nail & Lash Specialist", initials: "S2" },
    { id: "stylist-3", name: "[Stylist 3]", role: "Brow & Waxing Specialist", initials: "S3" },
  ] satisfies Stylist[],

  // PLACEHOLDER — no individual reviews are published on-site (only the
  // aggregate 4.9 rating / 5,000+ clients stat, shown for real in the hero badge)
  reviews: [
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
  ] satisfies Review[],

  // Fixed structural data — not salon-specific
  times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"],
  steps: ["Category", "Service", "Stylist", "Date & Time", "Details", "Confirm"],
};
