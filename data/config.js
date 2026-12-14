// ============================================================
// Site-wide configuration — edit these to match your business.
// ============================================================

export const site = {
  name: "ATHLETICA WEAR",
  shortName: "Athletica",
  tagline: "For The Woman You're Becoming",
  heroTagline: "Confidence Starts Here.",

  // --- Canonical production URL ---
  // Single source of truth for metadata, canonical tags, the sitemap, robots
  // and all structured data. CHANGE THIS to your live domain if it differs.
  url: "https://athleticawear.com",

  // --- Contact & order routing (COD) ---
  // IMPORTANT: replace with your real WhatsApp number in international
  // format, no "+" and no spaces. Orders are sent here for confirmation.
  whatsapp: "212660157003",
  phoneDisplay: "+212 660 157003",
  email: "hello@athleticawear.com",
  instagram: "https://instagram.com/athleticawear__",
  instagramHandle: "@athleticawear__",

  // --- Commerce (MAD) ---
  currency: "MAD",
  freeShippingThreshold: 1000, // free delivery at/above this subtotal
  deliveryFee: 35, // flat COD delivery fee below the threshold
};

// Major Moroccan cities for the checkout city selector.
export const moroccanCities = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Tanger",
  "Fès",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Salé",
  "Mohammedia",
  "El Jadida",
  "Nador",
  "Béni Mellal",
  "Khouribga",
  "Settat",
  "Larache",
  "Khémisset",
  "Taza",
  "Essaouira",
  "Ifrane",
  "Dakhla",
  "Laâyoune",
  "Errachidia",
  "Ouarzazate",
];

// Size guide used across product pages.
export const sizes = ["XS", "S", "M", "L", "XL"];

// Trust signals shown on the value-props strip.
export const valueProps = [
  {
    title: "Cash on Delivery",
    text: "Pay when it arrives at your door. No card needed.",
    icon: "cod",
  },
  {
    title: "Free Delivery over 1000 MAD",
    text: "Fast, tracked shipping to every city in Morocco.",
    icon: "truck",
  },
  {
    title: "Premium Squat-Proof Fabric",
    text: "Buttery-soft, opaque and made to last wash after wash.",
    icon: "sparkle",
  },
];

export const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "The Collection", href: "/shop" },
  { label: "Our Story", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
