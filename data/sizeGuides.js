// ============================================================
// Per-product size guides.
//
// Keyed by a product's `family` (see data/products.js). Each guide holds one
// table per garment in the set (leggings + top/bra), with that garment's own
// column headers. All measurements are in CENTIMETRES, taken flat by hand
// (lay the garment flat and measure across) — these are garment, not body,
// measurements. Sizes keep the dual label the brand uses on its charts
// (S/8, M/10 …); the Contour set uses plain letter sizes.
//
// A product whose family has no entry here still gets a working "Size guide"
// control — the modal falls back to generic fit guidance.
// ============================================================

export const SIZE_GUIDE_NOTE =
  "Measurements are in centimetres, taken flat by hand — please allow a 1–3 cm variation.";

export const FIT_TIP =
  "If you're between sizes, size down for a compressive, sculpted fit or size up for a more relaxed one.";

export const sizeGuides = {
  // Align Set — strappy triangle bra + high-rise V-back leggings
  align: {
    tables: [
      {
        title: "Leggings",
        columns: ["Size", "Trousers length", "Waist", "Hip", "Slack bottom"],
        rows: [
          ["S/8", "87", "52", "68", "19"],
          ["M/10", "88", "56", "72", "20"],
          ["L/12", "89", "60", "76", "21"],
          ["XL/14", "90", "64", "80", "22"],
        ],
      },
      {
        title: "Bra",
        columns: ["Size", "Length", "Chest", "Waist"],
        rows: [
          ["S/8", "17.5", "62", "58"],
          ["M/10", "18.5", "66", "62"],
          ["L/12", "19.5", "70", "66"],
          ["XL/14", "20.5", "74", "70"],
        ],
      },
    ],
  },

  // Alea Set
  alea: {
    tables: [
      {
        title: "Leggings",
        columns: ["Size", "Trousers length", "Waist", "Hip", "Slack bottom"],
        rows: [
          ["S/8", "113", "51", "90", "59"],
          ["M/10", "114", "55", "94", "61"],
          ["L/12", "115", "59", "98", "63"],
          ["XL/14", "116", "63", "102", "65"],
        ],
      },
      {
        title: "Top",
        columns: ["Size", "Length", "Bust", "Bottom"],
        rows: [
          ["S/8", "37.5", "64", "60"],
          ["M/10", "38.5", "68", "64"],
          ["L/12", "39.5", "72", "68"],
          ["XL/14", "40.5", "76", "72"],
        ],
      },
    ],
  },

  // Solea Set
  solea: {
    tables: [
      {
        title: "Leggings",
        columns: ["Size", "Trousers length", "Waist", "Hip", "Slack bottom"],
        rows: [
          ["S/8", "108", "52", "88", "58"],
          ["M/10", "109", "56", "92", "60"],
          ["L/12", "110", "60", "96", "62"],
          ["XL/14", "111", "64", "100", "64"],
        ],
      },
      {
        title: "Top",
        columns: ["Size", "Length", "Waist", "Bust", "Bottom"],
        rows: [
          ["S/8", "49", "59", "71", "73"],
          ["M/10", "50", "63", "75", "77"],
          ["L/12", "51", "67", "79", "81"],
          ["XL/14", "52", "71", "83", "85"],
        ],
      },
    ],
  },

  // Contour Set — off-shoulder long-sleeve scallop crop + scallop-waist leggings
  contour: {
    tables: [
      {
        title: "Leggings",
        columns: ["Size", "Length", "Waist", "Hip", "Leg opening"],
        rows: [
          ["S", "88", "49", "68", "17"],
          ["M", "90", "53", "72", "18"],
          ["L", "92", "57", "76", "19"],
          ["XL", "94", "61", "80", "20"],
        ],
      },
      {
        title: "Top",
        columns: ["Size", "Center back length", "Bust", "Hem", "Sleeve length"],
        rows: [
          ["S", "16", "70", "58", "52"],
          ["M", "17", "74", "62", "53"],
          ["L", "18", "78", "66", "54"],
          ["XL", "19", "82", "70", "55"],
        ],
      },
    ],
  },
};

export function getSizeGuide(family) {
  return sizeGuides[family] || null;
}
