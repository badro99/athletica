// ============================================================
// PRODUCT CATALOG
// Swap images / prices / copy here — the whole store reads from this file.
// Real products carry photos from /public/products. "comingSoon" items
// render an "add picture here" placeholder until you add their shots.
// ============================================================

const LOVE_DETAILS = [
  "Signature heart back seam",
  "High-rise & squat-proof",
  "Buttery-soft seamless knit",
  "Removable bust padding",
  "Matching set — bra + leggings",
];

const ELEVATE_DETAILS = [
  "Flattering high-rise flare",
  "Open-back cap-sleeve crop",
  "Weightless second-skin knit",
  "Four-way stretch, stays put",
  "Matching set — top + flare leggings",
];

const SCULPT_DETAILS = [
  "Compressive sculpting knit",
  "High-rise scrunch-back leggings",
  "Supportive halter tank",
  "Snatched-waist silhouette",
  "Matching set — top + leggings",
];

// The Sculpt legging sold on its own (leftover stock from the set).
const SCULPT_LEGGINGS_DETAILS = [
  "Compressive sculpting knit",
  "High-rise scrunch-back leggings",
  "Snatched-waist, squat-proof fit",
  "Second-skin, buttery-soft feel",
  "Leggings only — top sold separately",
];

const ALEA_DETAILS = [
  "Adjustable cross-back cami straps",
  "High-rise wide-leg flare",
  "Buttery second-skin knit",
  "Built-in bust support",
  "Matching set — cami + flare pants",
];

const SOLEA_DETAILS = [
  "Halter neck with open back",
  "High-rise wide-leg flare",
  "Buttery second-skin knit",
  "Snatched, ruched waist",
  "Matching set — halter + flare pants",
];

const ALIGN_DETAILS = [
  "Strappy double-strap triangle bra",
  "Contrast-tone strap detail",
  "High-rise V-back sculpting leggings",
  "Buttery second-skin knit",
  "Matching set — bra + leggings",
];

const CONTOUR_DETAILS = [
  "Off-shoulder long-sleeve scallop crop",
  "Contrast-tone halter strap",
  "High-rise scallop-waist leggings",
  "Buttery second-skin knit",
  "Matching set — top + leggings",
];

const NOVA_DETAILS = [
  "Halter V-neck with open back",
  "High-waisted wide-leg trousers",
  "V-shaped back waist seam",
  "Matching set: halter bra + trousers",
];

export const products = [
  // ---------------- NEW · S/S 27 COLLECTION ----------------
  {
    slug: "nova-set-burgundy",
    name: "Nova Set",
    family: "nova",
    color: "Burgundy",
    swatch: "#5b1f2e",
    category: "Sets",
    collection: "S/S 27",
    isNew: true,
    price: 550,
    badge: "New",
    featured: false,
    images: [
      "/products/nova-set-burgundy-1.jpg",
      "/products/nova-set-burgundy-2.jpg",
      "/products/nova-set-burgundy-3.jpg",
      "/products/nova-set-burgundy-4.jpg",
    ],
    tagline: "Deep burgundy, clean lines.",
    description:
      "The Nova Set in deep burgundy: a V-neck halter bra with an open back and a high-waisted wide-leg trouser with a V-shaped back seam. Snug at the hips, falling straight to the floor.",
    details: NOVA_DETAILS,
  },
  {
    slug: "nova-set-blueberry",
    name: "Nova Set",
    family: "nova",
    color: "Blueberry",
    swatch: "#34496c",
    category: "Sets",
    collection: "S/S 27",
    isNew: true,
    price: 550,
    badge: "New",
    featured: false,
    images: [
      "/products/nova-set-blueberry-1.jpg",
      "/products/nova-set-blueberry-2.jpg",
      "/products/nova-set-blueberry-3.jpg",
      "/products/nova-set-blueberry-4.jpg",
    ],
    tagline: "Blueberry, calm and sharp.",
    description:
      "The Nova Set in blueberry blue: a V-neck halter bra with an open back and a high-waisted wide-leg trouser with a V-shaped back seam. Snug at the hips, falling straight to the floor.",
    details: NOVA_DETAILS,
  },
  {
    slug: "nova-set-white",
    name: "Nova Set",
    family: "nova",
    color: "White",
    swatch: "#efe9da",
    category: "Sets",
    collection: "S/S 27",
    isNew: true,
    price: 550,
    badge: "New",
    featured: false,
    images: [
      "/products/nova-set-white-1.jpg",
      "/products/nova-set-white-2.jpg",
      "/products/nova-set-white-3.jpg",
      "/products/nova-set-white-4.jpg",
    ],
    tagline: "Soft white, head to toe.",
    description:
      "The Nova Set in soft white: a V-neck halter bra with an open back and a high-waisted wide-leg trouser with a V-shaped back seam. Snug at the hips, falling straight to the floor.",
    details: NOVA_DETAILS,
  },

  // ---------------- LOVE SET ----------------
  {
    slug: "love-set-red-wine",
    name: "Love Set",
    family: "love",
    color: "Red Wine",
    swatch: "#722f37",
    category: "Sets",
    price: 395,
    compareAt: 450,
    badge: "Bestseller",
    featured: true,
    rating: 4.9,
    reviews: 128,
    images: [
      "/products/love-set-red-wine-1.jpg",
      "/products/love-set-red-wine-2.jpg",
    ],
    tagline: "Our signature set, in the deepest wine.",
    description:
      "A second-skin sculpting set finished with our signature heart back seam. Buttery-soft, high-rise and squat-proof — made to move with you from your first rep to your last, then straight into the rest of your day.",
    details: LOVE_DETAILS,
  },
  {
    slug: "love-set-blush-pink",
    name: "Love Set",
    family: "love",
    color: "Blush Pink",
    swatch: "#c98a93",
    category: "Sets",
    price: 395,
    compareAt: 450,
    badge: "New",
    featured: true,
    rating: 4.8,
    reviews: 74,
    images: [
      "/products/love-set-blush-pink-1.jpg",
      "/products/love-set-blush-pink-2.jpg",
    ],
    tagline: "Soft, feminine, quietly powerful.",
    description:
      "The Love Set in a warm blush rose. The same sculpting second-skin fabric and signature heart back seam — a softer way to feel strong, in and out of the studio.",
    details: LOVE_DETAILS,
  },
  {
    slug: "love-set-black",
    name: "Love Set",
    family: "love",
    color: "Black",
    swatch: "#1a1a1a",
    category: "Sets",
    price: 395,
    compareAt: 450,
    featured: false,
    rating: 4.9,
    reviews: 156,
    images: [
      "/products/love-set-black-1.jpg",
      "/products/love-set-black-2.jpg",
    ],
    tagline: "The one you'll reach for every time.",
    description:
      "Timeless black, elevated. Our Love Set with crisp contrast piping and the signature heart back seam — sculpting, opaque and endlessly wearable.",
    details: LOVE_DETAILS,
  },

  // ---------------- SCULPT SET (new · 25% off) ----------------
  {
    slug: "sculpt-set-black",
    name: "Sculpt Set",
    family: "sculpt",
    color: "Black",
    swatch: "#1a1a1a",
    category: "Sets",
    price: 310,
    compareAt: 380,
    badge: "New",
    featured: true,
    rating: 4.9,
    reviews: 42,
    images: [
      "/products/sculpt-set-black-1.jpg",
      "/products/sculpt-set-black-2.jpg",
    ],
    tagline: "Snatched, sculpted, unstoppable.",
    description:
      "Our most sculpting set yet — a supportive halter tank and high-rise scrunch-back legging in a compressive second-skin knit. Snatched at the waist, lifted at the back, and made to make every angle count.",
    details: SCULPT_DETAILS,
  },
  {
    slug: "sculpt-set-burgundy",
    name: "Sculpt Set",
    family: "sculpt",
    color: "Burgundy",
    swatch: "#6d2f3a",
    category: "Sets",
    price: 310,
    compareAt: 380,
    badge: "New",
    featured: false,
    rating: 4.8,
    reviews: 27,
    images: [
      "/products/sculpt-set-burgundy-1.jpg",
      "/products/sculpt-set-burgundy-2.jpg",
    ],
    tagline: "Deep wine, deeper confidence.",
    description:
      "The Sculpt Set in a rich wine burgundy — supportive halter tank and high-rise scrunch-back legging in our compressive sculpting knit. Snatched, lifted and impossible to ignore.",
    details: SCULPT_DETAILS,
  },
  {
    slug: "sculpt-set-grey",
    name: "Sculpt Set",
    family: "sculpt",
    color: "Slate Grey",
    swatch: "#86818e",
    category: "Sets",
    price: 310,
    compareAt: 380,
    badge: "New",
    featured: false,
    rating: 4.8,
    reviews: 21,
    images: [
      "/products/sculpt-set-grey-1.jpg",
      "/products/sculpt-set-grey-2.jpg",
    ],
    tagline: "Soft on the eye, strong on the day.",
    description:
      "The Sculpt Set in a soft slate grey — supportive halter tank and high-rise scrunch-back legging in a compressive second-skin knit. Understated, snatched and endlessly wearable.",
    details: SCULPT_DETAILS,
  },

  // ---------------- SCULPT LEGGINGS (sold alone · leftover from the set) ----------------
  {
    slug: "sculpt-leggings-black",
    name: "Sculpt Leggings",
    family: "sculpt-leggings",
    color: "Black",
    swatch: "#1a1a1a",
    category: "Leggings",
    price: 179,
    compareAt: 215,
    badge: "Leggings only",
    featured: false,
    images: [
      "/products/sculpt-set-black-1.jpg",
      "/products/sculpt-set-black-2.jpg",
    ],
    tagline: "The sculpt legging, solo.",
    description:
      "Our high-rise scrunch-back Sculpt legging in classic black — now sold on its own. A compressive, squat-proof second-skin knit that snatches the waist and lifts at the back. Leggings only; the matching top is sold separately.",
    details: SCULPT_LEGGINGS_DETAILS,
  },
  {
    slug: "sculpt-leggings-burgundy",
    name: "Sculpt Leggings",
    family: "sculpt-leggings",
    color: "Burgundy",
    swatch: "#6d2f3a",
    category: "Leggings",
    price: 179,
    compareAt: 215,
    badge: "Leggings only",
    featured: false,
    images: [
      "/products/sculpt-set-burgundy-1.jpg",
      "/products/sculpt-set-burgundy-2.jpg",
    ],
    tagline: "Wine-deep, worn solo.",
    description:
      "The Sculpt legging in rich wine burgundy — sold on its own. High-rise, scrunch-back and squat-proof in our compressive sculpting knit. Leggings only; the matching top is sold separately.",
    details: SCULPT_LEGGINGS_DETAILS,
  },
  {
    slug: "sculpt-leggings-grey",
    name: "Sculpt Leggings",
    family: "sculpt-leggings",
    color: "Slate Grey",
    swatch: "#86818e",
    category: "Leggings",
    price: 179,
    compareAt: 215,
    badge: "Leggings only",
    featured: false,
    images: [
      "/products/sculpt-set-grey-1.jpg",
      "/products/sculpt-set-grey-2.jpg",
    ],
    tagline: "Soft slate, serious lift.",
    description:
      "The Sculpt legging in soft slate grey — sold on its own. High-rise, scrunch-back and squat-proof in a compressive second-skin knit. Leggings only; the matching top is sold separately.",
    details: SCULPT_LEGGINGS_DETAILS,
  },

  // ---------------- ELEVATE SET ----------------
  {
    slug: "elevate-set-purple",
    name: "Elevate Set",
    family: "elevate",
    color: "Plum",
    swatch: "#5d3a5e",
    category: "Sets",
    price: 339,
    compareAt: 399,
    featured: true,
    rating: 4.8,
    reviews: 61,
    images: [
      "/products/elevate-set-purple-1.jpg",
      "/products/elevate-set-purple-2.jpg",
    ],
    tagline: "Reformer to rest-of-your-day.",
    description:
      "A cap-sleeve crop and high-rise flare in our weightless seamless knit. Effortless lines that take you from the reformer to coffee without missing a beat.",
    details: ELEVATE_DETAILS,
  },
  {
    slug: "elevate-set-blue",
    name: "Elevate Set",
    family: "elevate",
    color: "Steel Blue",
    swatch: "#4a5a78",
    category: "Sets",
    price: 339,
    compareAt: 399,
    badge: "New",
    rating: 4.7,
    reviews: 39,
    images: [
      "/products/elevate-set-blue-1.jpg",
      "/products/elevate-set-blue-2.jpg",
    ],
    tagline: "Cool-toned, quietly confident.",
    description:
      "The Elevate Set in a deep steel blue. Open-back cap-sleeve crop and a flattering high-rise flare in second-skin fabric that moves the way you do.",
    details: ELEVATE_DETAILS,
  },

  // ---------------- NEW · F/W 26 COLLECTION ----------------
  {
    slug: "alea-set-pink",
    name: "Alea Set",
    family: "alea",
    color: "Pink",
    swatch: "#eec6d6",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 550,
    badge: "New",
    featured: false,
    rating: 5.0,
    reviews: 12,
    images: [
      "/products/alea-set-pink-1.jpg",
      "/products/alea-set-pink-2.jpg",
      "/products/alea-set-pink-3.jpg",
    ],
    tagline: "Soft lilac, off-duty polish.",
    description:
      "The Alea Set opens our F/W 26 collection — a V-neck cami with adjustable cross-back straps and a high-rise wide-leg flare, cut from our buttery second-skin knit. Elevated enough for the street, soft enough to live in.",
    details: ALEA_DETAILS,
  },
  {
    slug: "solea-set-butter-yellow",
    name: "Solea Set",
    family: "solea",
    color: "Butter Yellow",
    swatch: "#ecd982",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 550,
    badge: "New",
    featured: false,
    rating: 5.0,
    reviews: 9,
    images: [
      "/products/solea-set-butter-yellow-1.jpg",
      "/products/solea-set-butter-yellow-2.jpg",
      "/products/solea-set-butter-yellow-3.jpg",
    ],
    tagline: "Butter yellow, quietly radiant.",
    description:
      "The Solea Set brings our F/W 26 collection to life — a halter neck with an open back and a high-rise wide-leg flare in our buttery second-skin knit. Snatched at the waist, made to turn heads.",
    details: SOLEA_DETAILS,
  },
  {
    slug: "align-set-mocha",
    name: "Align Set",
    family: "align",
    color: "Mocha/Blush",
    swatch: "#4d362e",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 419,
    badge: "New",
    featured: false,
    rating: 5.0,
    reviews: 11,
    images: [
      "/products/align-set-mocha-1.jpg",
      "/products/align-set-mocha-2.jpg",
    ],
    tagline: "Rich mocha, blush-pink straps.",
    description:
      "The Align Set in deep mocha, lifted with blush-pink contrast straps — a strappy double-strap triangle bra and high-rise V-back legging in our buttery second-skin knit. Seasonal warmth with studio-to-street polish.",
    details: ALIGN_DETAILS,
  },
  {
    slug: "align-set-ocean",
    name: "Align Set",
    family: "align",
    color: "Ocean/Sky",
    swatch: "#5a84a6",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 419,
    badge: "New",
    featured: false,
    rating: 4.9,
    reviews: 7,
    images: [
      "/products/align-set-ocean-1.jpg",
      "/products/align-set-ocean-2.jpg",
    ],
    tagline: "Ocean blue, sky-tone straps.",
    description:
      "The Align Set in a calm ocean blue with soft sky-tone contrast straps — a strappy double-strap triangle bra and high-rise V-back legging in our buttery second-skin knit. Cool, clean and quietly confident.",
    details: ALIGN_DETAILS,
  },
  {
    slug: "align-set-wine",
    name: "Align Set",
    family: "align",
    color: "Wine/Plum",
    swatch: "#8f2f3a",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 419,
    badge: "New",
    featured: false,
    rating: 5.0,
    reviews: 9,
    images: [
      "/products/align-set-wine-1.jpg",
      "/products/align-set-wine-2.jpg",
    ],
    tagline: "Wine red, plum-tone straps.",
    description:
      "The Align Set in a deep wine red, finished with plum contrast straps — a strappy double-strap triangle bra and high-rise V-back legging in our buttery second-skin knit. Bold, elevated and made to be seen.",
    details: ALIGN_DETAILS,
  },
  {
    slug: "contour-set-blue",
    name: "Contour Set",
    family: "contour",
    color: "Navy/Sky",
    swatch: "#262d48",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 525,
    badge: "New",
    featured: false,
    rating: 5.0,
    reviews: 8,
    images: [
      "/products/contour-set-blue-1.jpg",
      "/products/contour-set-blue-2.jpg",
    ],
    tagline: "Deep navy, sky-blue halter.",
    description:
      "The Contour Set in deep navy, lifted with a soft sky-blue halter strap — an off-shoulder long-sleeve crop and high-rise legging finished with our signature scalloped edges, cut from our buttery second-skin knit. Sculpted, elevated and made to turn heads.",
    details: CONTOUR_DETAILS,
  },
  {
    slug: "contour-set-brown",
    name: "Contour Set",
    family: "contour",
    color: "Chocolate/Taupe",
    swatch: "#4a3127",
    category: "Sets",
    collection: "F/W 26",
    isNew: true,
    price: 525,
    badge: "New",
    featured: false,
    rating: 4.9,
    reviews: 6,
    images: [
      "/products/contour-set-brown-1.jpg",
      "/products/contour-set-brown-2.jpg",
    ],
    tagline: "Rich chocolate, warm taupe halter.",
    description:
      "The Contour Set in rich chocolate brown with a warm taupe halter strap — an off-shoulder long-sleeve crop and high-rise legging finished with our signature scalloped edges, cut from our buttery second-skin knit. Seasonal warmth with studio-to-street polish.",
    details: CONTOUR_DETAILS,
  },
];

// ---------------- helpers ----------------
export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getFeaturedProducts(limit = 4) {
  return products.filter((p) => p.featured && !p.comingSoon).slice(0, limit);
}

// The current drop — powers the homepage "New Collection" feature.
export function getNewCollection(name = "S/S 27") {
  return products.filter((p) => p.collection === name && !p.comingSoon);
}

// The S/S 26 collection is our core sets and leggings: everything that does not
// belong to a named drop. Powers /collections/ss-26.
export function getOffSeasonCollection() {
  return products.filter((p) => !p.collection && !p.comingSoon);
}

// Bestsellers — ranked by a sales proxy (review volume), with any product
// explicitly flagged `badge: "Bestseller"` boosted to the front so the owner
// can pin a hero piece. Swap in a real sales feed from the dashboard later
// without touching the homepage.
export function getBestsellers(limit = 4) {
  const score = (p) => (p.badge === "Bestseller" ? 1e6 : 0) + (p.reviews || 0);
  return [...products]
    .filter((p) => !p.comingSoon)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

// Sibling colorways (same family) for the product page color picker.
export function getColorways(product) {
  if (!product) return [];
  return products.filter((p) => p.family === product.family && !p.comingSoon);
}

// Catalog-wide stats, computed from the real per-product ratings. Used for the
// homepage social-proof line AND the aggregateRating in structured data, so the
// number shown to shoppers and the number told to Google/AI engines always agree.
export function getCatalogStats() {
  const rated = products.filter((p) => p.rating && p.reviews && !p.comingSoon);
  const reviewCount = rated.reduce((s, p) => s + p.reviews, 0);
  const ratingValue = reviewCount
    ? rated.reduce((s, p) => s + p.rating * p.reviews, 0) / reviewCount
    : 0;
  return {
    reviewCount,
    ratingValue: Math.round(ratingValue * 10) / 10, // one decimal, e.g. 4.9
    // Rounded down to a clean marketing figure, e.g. 610 -> "600+".
    reviewCountRounded: Math.floor(reviewCount / 100) * 100,
    productCount: products.filter((p) => !p.comingSoon).length,
  };
}

export const categories = [
  "All",
  ...Array.from(new Set(products.map((p) => p.category))),
];
