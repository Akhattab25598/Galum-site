/* ==========================================================
   GALUM PRODUCT DATA
   - One entry = one product model. Each colour is a variation.
   - "images" are the photos for that colour (first one = main image).
   - Prices, descriptions, sizes and compareAt are PLACEHOLDERS:
     edit them freely here; the whole site updates.
   - tags drive the collection filters: "rope", "stripes", "black", "print"
   ========================================================== */
const SIZES_DEFAULT = ["S","M","L","XL"];

const PRODUCTS = [
  {
    id: "rope-tie-jogger", name: "Rope-Tie Jogger", category: "Joggers",
    price: 850, compareAt: null, isNew: true, tags: ["rope","black"],
    description: "PLACEHOLDER — Relaxed tapered jogger with a rope drawstring and ribbed cuffs.",
    sizes: SIZES_DEFAULT,
    colors: [
      { name: "Beige", hex: "#d9c4a3", images: ["assets/products/rope-tie-jogger-beige.jpg","assets/products/rope-tie-jogger-beige-alt.jpg"] },
      { name: "Black", hex: "#141414", images: ["assets/products/rope-tie-jogger-black.jpg","assets/products/rope-tie-jogger-black-alt.jpg"] },
      { name: "Grey",  hex: "#8e9196", images: ["assets/products/rope-tie-jogger-grey.jpg","assets/products/rope-tie-jogger-grey-alt.jpg"] }
    ]
  },
  {
    id: "rope-tie-wide-leg", name: "Rope-Tie Pleated Wide-Leg", category: "Trousers",
    price: 1300, compareAt: null, isNew: true, tags: ["rope"],
    description: "PLACEHOLDER — Pleated wide-leg trouser with a rope tie waist.",
    sizes: SIZES_DEFAULT,
    colors: [
      { name: "Cream", hex: "#efe6d2", images: ["assets/products/rope-tie-wide-leg-cream.jpg"] },
      { name: "Black", hex: "#141414", images: ["assets/products/rope-tie-wide-leg-black.jpg"] },
      { name: "Grey",  hex: "#b9bcc1", images: ["assets/products/rope-tie-wide-leg-grey.jpg"] }
    ]
  },
  {
    id: "balloon-sweatpants", name: "Balloon Sweatpants", category: "Sweatpants",
    price: 900, compareAt: null, isNew: true, tags: [],
    description: "PLACEHOLDER — Oversized balloon-cut sweatpants in soft brushed fleece.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Royal Blue", hex: "#2f6fd6", images: ["assets/products/balloon-sweatpants-blue.jpg"] } ]
  },
  {
    id: "side-stripe-wide-leg", name: "Side-Stripe Wide-Leg", category: "Trousers",
    price: 1000, compareAt: null, isNew: true, tags: ["stripes"],
    description: "PLACEHOLDER — Wide-leg pants with cream and black side stripes.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Grey", hex: "#9fa3a9", images: ["assets/products/side-stripe-wide-leg-grey.jpg"] } ]
  },
  {
    id: "double-stripe-sweatpants", name: "Double-Stripe Sweatpants", category: "Sweatpants",
    price: 950, compareAt: null, isNew: false, tags: ["stripes","black"],
    description: "PLACEHOLDER — Wide sweatpants with contrast double side stripes.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Off-White", hex: "#f2f2ef", images: ["assets/products/double-stripe-sweatpants-white.jpg"] } ]
  },
  {
    id: "curve-panel-wide-pants", name: "Curve Panel Wide Pants", category: "Sweatpants",
    price: 1200, compareAt: null, isNew: false, tags: ["black"],
    description: "PLACEHOLDER — Black wide pants with a cream curved side panel.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Black", hex: "#141414", images: ["assets/products/curve-panel-wide-pants-black.jpg"] } ]
  },
  {
    id: "gold-stripe-wide-pants", name: "Gold-Stripe Wide Pants", category: "Sweatpants",
    price: 1100, compareAt: 1350, isNew: false, tags: ["stripes","black"],
    description: "PLACEHOLDER — Black wide pants with gold triple side stripes and drawstring.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Black", hex: "#141414", images: ["assets/products/gold-stripe-wide-pants-black.jpg"] } ]
  },
  {
    id: "star-print-pants", name: "Star Print Pants", category: "Sweatpants",
    price: 1050, compareAt: null, isNew: false, tags: ["print","black"],
    description: "PLACEHOLDER — Black wide pants with an oversized distressed star print.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Black", hex: "#141414", images: ["assets/products/star-print-pants-black.jpg"] } ]
  },
  {
    id: "mosaic-panel-trousers", name: "Mosaic Panel Trousers", category: "Trousers",
    price: 1800, compareAt: null, isNew: false, tags: ["print","black"],
    description: "PLACEHOLDER — Black straight trousers with a patterned mosaic side panel.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Black", hex: "#141414", images: ["assets/products/mosaic-panel-trousers-black.jpg"] } ]
  },
  {
    id: "keffiyeh-panel-sweatpants", name: "Keffiyeh Panel Sweatpants", category: "Sweatpants",
    price: 1000, compareAt: null, isNew: false, tags: ["print","black"],
    description: "PLACEHOLDER — Black wide sweatpants with a black-and-white keffiyeh side panel.",
    sizes: SIZES_DEFAULT,
    colors: [ { name: "Black", hex: "#141414", images: ["assets/products/keffiyeh-panel-sweatpants-black.jpg"] } ]
  }
];
