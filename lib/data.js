import { LOGO_ENHANCED, FLYER } from "./images";

export const SITE = {
  name: "Aphro Lodge & Events Center",
  shortName: "Aphro Lodge",
  tagline: "Your Comfort, Our Priority",
  subTagline: "Affordable Hospitality",
  location: "Sowutuom Hills, Sowutuom, Accra",
  locationNote: "Near Heavenly Church, Sowutuom",
  whatsapp: "233531555002",
  phoneDisplay: "+233 53 155 5002",
  coords: { lat: 5.627136, lng: -0.291128 },
  rateFrom: "GH₵200",
  rateRange: "GH₵200–400",
};

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const ROOMS = [
  {
    slug: "semi-standard",
    name: "Semi Standard Room",
    tagline: "A cosy, affordable stay",
    bed: "Queen bed",
    blurb:
      "A clean, comfortable room for travellers who want a good night's rest at an affordable rate — everything you need, nothing you don't.",
    features: [
      "Queen bed",
      "Air conditioning",
      "Satellite TV",
      "Free Wi-Fi",
      "Private washroom",
      "Bed & breakfast available",
    ],
    price: "Price on enquiry",
    tone: "blue",
  },
  {
    slug: "standard",
    name: "Standard Room",
    tagline: "Comfort for short or long stays",
    bed: "King or queen bed",
    blurb:
      "Our classic room — bed, wardrobe, sofa chair, fridge, smart TV and a reading table. Suitable for both short visits and longer stays in Accra.",
    features: [
      "King or queen bed",
      "Air conditioning + heating",
      "Smart TV",
      "Fridge",
      "Wardrobe & reading table",
      "Free Wi-Fi",
      "Private washroom",
    ],
    price: "Price on enquiry",
    tone: "navy",
  },
  {
    slug: "semi-executive",
    name: "Semi-Executive Room",
    tagline: "Extra space, extra ease",
    bed: "King bed",
    blurb:
      "More room to stretch out, with a comfortable seating corner for work or winding down after a long day in the city.",
    features: [
      "King bed",
      "Air conditioning + heating",
      "Smart TV",
      "Fridge",
      "Seating corner",
      "Free Wi-Fi",
      "Private washroom",
      "Bed & breakfast available",
    ],
    price: "Price on enquiry",
    tone: "gold",
  },
  {
    slug: "executive",
    name: "Executive Room",
    tagline: "Our finest stay",
    bed: "King bed",
    blurb:
      "The top of the house — spacious, calm and well finished, for guests who want the best of Aphro Lodge.",
    features: [
      "King bed",
      "Air conditioning + heating",
      "Smart TV",
      "Fridge",
      "Lounge seating",
      "Free Wi-Fi",
      "Private washroom",
      "Bed & breakfast available",
    ],
    price: "Price on enquiry",
    tone: "deep",
  },
];

export const AMENITIES = [
  { icon: "bed", title: "King & queen beds", text: "Spacious, comfortable beds in every room." },
  { icon: "snow", title: "Air conditioning", text: "AC and heating, so the room is right in any weather." },
  { icon: "tv", title: "Satellite & smart TV", text: "Relax with your favourite channels in-room." },
  { icon: "wifi", title: "Free Wi-Fi", text: "Stay connected for work, family and everything between." },
  { icon: "fridge", title: "In-room fridge", text: "Keep drinks and snacks cold, right by your bed." },
  { icon: "bath", title: "Private washrooms", text: "Your own clean washroom in every room." },
  { icon: "coffee", title: "Bed & breakfast", text: "Start the day right without leaving the lodge." },
  { icon: "car", title: "Courtyard parking", text: "Tiled courtyard parking inside the premises." },
  { icon: "clock", title: "24/7 access", text: "Arrive when you arrive — our doors stay open." },
  { icon: "sofa", title: "Lounge area", text: "A relaxed corner to sit, chat and unwind." },
  { icon: "shield", title: "Clean, spacious & secure", text: "The standard we hold ourselves to, every day." },
  { icon: "smile", title: "Friendly reception", text: "A warm welcome at Sowutuom Hills." },
];

export const EVENTS = [
  {
    slug: "weddings",
    name: "Weddings",
    text: "Celebrate your big day with an event hall set for dining, room for your guests to stay over, and a team that treats your day like their own.",
    tone: "gold",
  },
  {
    slug: "parties",
    name: "Parties & Celebrations",
    text: "Birthdays, anniversaries, naming ceremonies and get-togethers — a welcoming space in Sowutuom for the moments that matter.",
    tone: "blue",
  },
  {
    slug: "conferences",
    name: "Mini Conferences",
    text: "A calm, comfortable setting for meetings, trainings and small conferences, away from the noise of the city centre.",
    tone: "navy",
  },
  {
    slug: "cake-training",
    name: "Cake & Sugarcraft Training",
    text: "Hands-on cake and sugarcraft training hosted at the lodge — learn a skill, build a business.",
    tone: "deep",
  },
  {
    slug: "catering-training",
    name: "Catering Training",
    text: "Practical catering training for aspiring cooks and caterers, run at Aphro Lodge & Events Center.",
    tone: "gold",
  },
];

export const GALLERY = [
  { title: "The lodge at Sowutuom Hills", kind: "real", src: FLYER, note: "From our Instagram" },
  { title: "Aphro Lodge crest", kind: "real", src: LOGO_ENHANCED, note: "Our logo" },
  { title: "Guest rooms", kind: "sample", tone: "navy", note: "Sample image — your room photos go here" },
  { title: "Event hall set for dining", kind: "sample", tone: "gold", note: "Sample image — your event photos go here" },
  { title: "Lounge area", kind: "sample", tone: "blue", note: "Sample image — your lounge photos go here" },
  { title: "Breakfast at the lodge", kind: "sample", tone: "deep", note: "Sample image — your food photos go here" },
  { title: "Weddings & celebrations", kind: "sample", tone: "gold", note: "Sample image — your celebration photos go here" },
  { title: "Courtyard & parking", kind: "sample", tone: "blue", note: "Sample image — your courtyard photos go here" },
];

// ---- Admin demo seed data (clearly sample) ----
export const SEED = {
  rooms: ROOMS.map((r, i) => ({
    slug: r.slug,
    name: r.name,
    rate: "Price on enquiry",
    rateNote: "Published range GH₵200–400 — set exact rate here",
    available: [true, true, true, false][i],
    units: "—",
  })),
  bookings: [
    { id: "BK-1042", guest: "Sample — Ama S.", room: "Standard Room", checkIn: "2026-12-14", nights: 2, guests: 2, status: "new", channel: "WhatsApp" },
    { id: "BK-1041", guest: "Sample — Kwame O.", room: "Executive Room", checkIn: "2026-12-13", nights: 1, guests: 1, status: "confirmed", channel: "WhatsApp" },
    { id: "BK-1040", guest: "Sample — Efua M.", room: "Semi Standard Room", checkIn: "2026-12-11", nights: 3, guests: 2, status: "checked-in", channel: "Walk-in" },
    { id: "BK-1039", guest: "Sample — Yaw D.", room: "Semi-Executive Room", checkIn: "2026-12-08", nights: 2, guests: 2, status: "completed", channel: "Phone" },
    { id: "BK-1038", guest: "Sample — Akosua B.", room: "Standard Room", checkIn: "2026-12-20", nights: 4, guests: 3, status: "new", channel: "WhatsApp" },
  ],
  eventEnquiries: [
    { id: "EV-118", name: "Sample — Nana A.", type: "Wedding", date: "2027-01-16", guests: 120, status: "new" },
    { id: "EV-117", name: "Sample — Grace T.", type: "Cake & Sugarcraft Training", date: "2026-12-19", guests: 15, status: "confirmed" },
    { id: "EV-116", name: "Sample — Mensah Group", type: "Mini Conference", date: "2026-12-15", guests: 30, status: "confirmed" },
    { id: "EV-115", name: "Sample — Kojo P.", type: "Birthday Party", date: "2026-12-27", guests: 50, status: "new" },
  ],
  settings: {
    phone: SITE.phoneDisplay,
    whatsapp: SITE.whatsapp,
    location: SITE.location,
    rateFrom: SITE.rateFrom,
    rateRange: SITE.rateRange,
    tagline: SITE.tagline,
  },
};
