export type ProductCategory =
  | "All"
  | "Bouquets"
  | "Bags"
  | "Jewelry"
  | "Baby"
  | "Wearables"
  | "Decor & Gifts"
  | "Keychains & Charms";

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  price: number;
  currency: string;
  image: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  imageBg?: string;
  tag?: string;
  description: string;
  materials: string;
  turnaround: string;
  featured?: boolean;
}

export interface HeroSlide {
  id: string;
  image: string;
  label: string;
  title: string;
  priceHint: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  item: string;
  comment: string;
  date: string;
}

/**
 * BRAND & CONTACT SETTINGS
 * Update your real WhatsApp number, Instagram link, and email here anytime.
 */
export const SITE_CONFIG = {
  brandName: "GUL-E-DHAGA",
  brandTitle: "Gul-e-Dhaga",
  tagline: "Handcrafted Crochet Blooms, Bags & Heirloom Gifts",
  shortStory:
    "Every flower, bag, and keepsake is lovingly crocheted by hand using soft cotton yarn, custom color palettes, and warm gift-ready packaging.",
  whatsappNumber: "923319032808",
  whatsappDisplay: "+92 331 9032808",
  instagramHandle: "@gule_dhaga",
  instagramUrl: "https://www.instagram.com/gule_dhaga/",
  email: "hello@guledhaga.com", // Placeholder: replace with your email address
  location: "Pakistan • Nationwide Delivery",
  currency: "Rs.",
  deliveryNote:
    "Standard custom orders dispatch in 5–8 working days, depending on product and quantity.",
};

export function buildWhatsAppLink(message: string) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MSG =
  "Hi! I'm interested in Gul-e-Dhaga crochet services.";

export function buildProductWhatsAppLink(product: Product, origin = "") {
  const formattedPrice = `${product.currency} ${product.price.toLocaleString()}`;
  const isLiveOrigin =
    Boolean(origin) &&
    !origin.includes("localhost") &&
    !origin.includes("127.0.0.1");
  const productUrl = isLiveOrigin ? `${origin}/product/${product.id}` : "";

  const lines = [
    `Hi! I'm interested in this item from ${SITE_CONFIG.brandTitle}:`,
    `• Product: ${product.name}`,
    `• Category: ${product.category}`,
    `• Price: ${formattedPrice}`,
    ...(productUrl ? ["", productUrl] : []),
    "",
    "Please share availability and delivery details.",
  ];
  return buildWhatsAppLink(lines.join("\n"));
}

/**
 * HERO SLIDER (Auto-slides left every 2 seconds on the landing page)
 * Replace these 2–3 hero images and captions with your selected photos anytime.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    image: "/images/products/card-2-baby-dress.webp",
    label: "Featured Wearable",
    title: "Sage & Cream Floral Baby Dress",
    priceHint: "Starting Rs. 3,450",
  },
  {
    id: "slide-2",
    image: "/images/products/card-1-poppy.jpg",
    label: "Signature Blooms",
    title: "Poppy Bloom Stems",
    priceHint: "Starting Rs. 1,299",
  },
  {
    id: "slide-3",
    image: "/images/products/DL0A7140-1024x683.jpg",
    label: "Decor & Gifts",
    title: "Striped Festive Ornaments",
    priceHint: "Starting Rs. 950",
  },
  {
    id: "slide-4",
    image: "/images/products/lily-rose-mini-bouquet.jpg",
    label: "Forever Blooms",
    title: "Pink Lily & Rose Bouquet",
    priceHint: "Starting Rs. 1,650",
  },
];

/**
 * PRODUCTS CATALOG (Temporary preview cards, replace with your real photos & prices)
 */
export const PRODUCTS: Product[] = [
  // Row 1: Signature Showcase
  {
    id: "poppy-bloom-stems",
    name: "Poppy Bloom Stems",
    category: "Bouquets",
    price: 1299,
    currency: "Rs.",
    image: "/images/products/card-1-poppy.jpg",
    tag: "Bestseller",
    description:
      "Hand-crocheted vibrant burnt orange poppy stems with detailed black fringed centers and beaded accents. A bold, forever-blooming centerpiece for any vase.",
    materials: "100% combed cotton yarn, floral wire stems",
    turnaround: "2–4 days",
    featured: true,
  },
  {
    id: "sage-floral-baby-dress",
    name: "Sage & Cream Floral Baby Dress",
    category: "Wearables",
    price: 3450,
    currency: "Rs.",
    image: "/images/products/card-2-baby-dress.webp",
    tag: "New Arrival",
    description:
      "Soft cream bodice with wooden buttons paired with a scalloped sage green skirt accented with handmade crochet daisies. Gentle, breathable, and photo-ready.",
    materials: "Baby-soft milk cotton yarn, natural wooden buttons",
    turnaround: "5–7 days",
    featured: true,
  },
  {
    id: "potted-tulip-bloom",
    name: "Potted Tulip Keepsake",
    category: "Decor & Gifts",
    price: 1150,
    currency: "Rs.",
    image: "/images/product-tulip-pot.jpg",
    tag: "Gift Favorite",
    description:
      "A charming desk-sized dusty blush tulip nestled in a tiny hand-crocheted cream pot. Zero watering needed, bringing warmth to every shelf.",
    materials: "Soft milk cotton yarn, weighted crochet pot",
    turnaround: "2–3 days",
    featured: true,
  },
  {
    id: "blush-cocoa-shawl",
    name: "Blush & Cocoa Striped Shawl",
    category: "Wearables",
    price: 3800,
    currency: "Rs.",
    image: "/images/products/card-4-shawl.webp",
    imagePosition: "object-[center_35%]",
    tag: "Custom Colors",
    description:
      "Lightweight openwork crochet wrap knitted in warm dusty blush, taupe, and cocoa stripes. Drapes effortlessly over casual and festive outfits alike.",
    materials: "Premium soft acrylic-cotton blend yarn",
    turnaround: "5–7 days",
    featured: true,
  },

  // Row 2: Bouquets & Flowers
  {
    id: "crimson-rose-pearl-bouquet",
    name: "Crimson Rose Pearl Bouquet",
    category: "Bouquets",
    price: 2850,
    currency: "Rs.",
    image: "/images/products/crimson-rose-bouquet.jpg",
    tag: "Bestseller",
    description:
      "Rich crimson crochet roses wrapped in layered ivory paper with pearl-edged lace trim and a satin red ribbon. Made for unforgettable gifting.",
    materials: "Soft milk cotton yarn, pearl trim wrap, satin ribbon",
    turnaround: "3–5 days",
    featured: false,
  },
  {
    id: "pink-lily-rose-mini-bouquet",
    name: "Pink Lily & Rose Mini Bouquet",
    category: "Bouquets",
    price: 1650,
    currency: "Rs.",
    image: "/images/products/lily-rose-mini-bouquet.jpg",
    tag: "Gift Favorite",
    description:
      "Blush pink crochet lily paired with vibrant rose buds, finished in soft sage-green wrapping paper and a cream satin bow.",
    materials: "Milk cotton yarn, wire stems, linen wrap",
    turnaround: "2–4 days",
    featured: false,
  },
  {
    id: "classic-red-rose-stem",
    name: "Classic Red Rose Stem",
    category: "Bouquets",
    price: 499,
    currency: "Rs.",
    image: "/images/products/red-rose-stem.jpg",
    description:
      "A timeless single red crochet rose stem that never wilts. Ideal for pairing with gift boxes, letters, or custom bouquets.",
    materials: "Milk cotton yarn, flexible stem",
    turnaround: "1–2 days",
    featured: false,
  },
  {
    id: "blush-pink-lily-stem",
    name: "Blush Pink Lily Stem",
    category: "Bouquets",
    price: 650,
    currency: "Rs.",
    image: "/images/products/pink-lily-stem.jpg",
    description:
      "Graceful open-petal pink crochet lily with delicate golden stamens and leafy green accents. Custom colors available on request.",
    materials: "Soft cotton yarn, floral wire core",
    turnaround: "1–3 days",
    featured: false,
  },

  // Row 3: More Bouquets, Tote Bag & Sunflower Pot
  {
    id: "garden-rose-bouquet",
    name: "Garden Rose Crochet Bouquet",
    category: "Bouquets",
    price: 2650,
    currency: "Rs.",
    image: "/images/products/garden-rose-bouquet.jpg",
    tag: "Custom Colors",
    description:
      "A cheerful mix of hand-crocheted roses in ruby, blush, lavender, and buttercream. Pick your favorite color blend for birthdays or anniversaries.",
    materials: "Milk cotton yarn, flexible floral stems",
    turnaround: "3–5 days",
    featured: false,
  },
  {
    id: "single-sunflower-stem",
    name: "Golden Sunflower Stem",
    category: "Bouquets",
    price: 550,
    currency: "Rs.",
    image: "/images/products/single-sunflower-stem.jpg",
    tag: "Single Stem",
    description:
      "Bright sunshine-yellow petals around a rich espresso center with sculpted green crochet leaves. Order one or bundle a full bouquet.",
    materials: "Combed cotton yarn, wrapped wire stem",
    turnaround: "1–2 days",
    featured: false,
  },
  {
    id: "granny-square-rose-tote",
    name: "Granny Square Rose Tote",
    category: "Bags",
    price: 3400,
    currency: "Rs.",
    image: "/images/products/granny-square-tote.jpg",
    tag: "Handmade Bag",
    description:
      "Spacious cream cotton tote featuring deep crimson rose granny squares with olive leaves. Sturdy, stylish, and handcrafted for everyday carry.",
    materials: "100% braided cotton yarn, reinforced handles",
    turnaround: "5–7 days",
    featured: false,
  },
  {
    id: "crimson-rose-pearl-bag",
    name: "Crimson Rose Pearl Bag",
    category: "Bags",
    price: 2950,
    currency: "Rs.",
    image: "/images/products/crimson-rose-pearl-bag.jpg",
    tag: "Statement Bag",
    description:
      "Sculpted deep-crimson 3D crochet rose clutch bag paired with a delicate pearl-beaded handle. A romantic accent for weddings, dinners, and gifts.",
    materials: "Thick combed cotton yarn, pearl handle strap",
    turnaround: "5–7 days",
    featured: false,
  },
  {
    id: "lavender-sunflower-tote",
    name: "Lavender Sunflower Tote",
    category: "Bags",
    price: 3100,
    currency: "Rs.",
    image: "/images/products/lavender-sunflower-tote.jpg",
    tag: "New Arrival",
    description:
      "Soft cream and lavender shoulder tote adorned with a raised golden crochet sunflower centerpiece. Roomy, lightweight, and handmade to order.",
    materials: "Soft cotton yarn, wide knit shoulder straps",
    turnaround: "5–7 days",
    featured: false,
  },
  {
    id: "smiling-sunflower-pot",
    name: "Smiling Potted Sunflower",
    category: "Decor & Gifts",
    price: 1250,
    currency: "Rs.",
    image: "/images/products/smiling-sunflower-pot.jpg",
    tag: "Cute Find",
    description:
      "Cheerful crochet sunflower blooming from a smiling cream knitted pot. Adds instant sunshine to study desks, shelves, or gift hampers.",
    materials: "Milk cotton yarn, weighted pot base",
    turnaround: "2–4 days",
    featured: false,
  },

  // Row 4: Dress, Jewelry & Table Decor
  {
    id: "mocha-floral-baby-dress",
    name: "Mocha & Cream Floral Dress",
    category: "Wearables",
    price: 3600,
    currency: "Rs.",
    image: "/images/products/card-5-mocha-dress.jpg",
    tag: "Handmade",
    description:
      "Heirloom-style toddler dress featuring chocolate brown trim, warm tan lace stitches, and a delicate border of miniature cream crochet flowers.",
    materials: "Soft breathable cotton yarn, braided tie belt",
    turnaround: "5–7 days",
    featured: false,
  },
  {
    id: "cream-crimson-bow-cardigan-set",
    name: "Cream & Crimson Bow Cardigan Set",
    category: "Wearables",
    price: 6800,
    currency: "Rs.",
    image: "/images/products/cream-bow-cardigan-set.jpg",
    tag: "Mommy & Me",
    description:
      "Cozy matching cream crochet cardigans for mom and little one, finished with plush deep-crimson handmade bows along the front and sleeves.",
    materials: "Soft warm acrylic-cotton yarn, hand-stitched bows",
    turnaround: "5–8 days",
    featured: false,
  },
  {
    id: "sky-blue-bow-cardigan-set",
    name: "Sky Blue Bow Cardigan Set",
    category: "Wearables",
    price: 6800,
    currency: "Rs.",
    image: "/images/products/sky-blue-bow-cardigan-set.jpg",
    tag: "Mommy & Me",
    description:
      "Adorable matching sky-blue knit cardigans accented with puffy ivory-cream crochet bows. Soft, warm, and custom-sized for gifting.",
    materials: "Soft warm acrylic-cotton yarn, hand-stitched bows",
    turnaround: "5–8 days",
    featured: false,
  },
  {
    id: "sunflower-drop-earrings",
    name: "Sunflower Drop Earrings",
    category: "Jewelry",
    price: 650,
    currency: "Rs.",
    image: "/images/products/sunflower-earrings.jpg",
    tag: "New Arrival",
    description:
      "Feather-light handmade crochet sunflower earrings on hypoallergenic hooks. Presented on a sweet keepsake card ready for gifting.",
    materials: "Fine cotton thread, silver-tone earring hooks",
    turnaround: "1–3 days",
    featured: false,
  },
  {
    id: "sunflower-floral-bracelets",
    name: "Sunflower Floral Bracelets",
    category: "Jewelry",
    price: 750,
    currency: "Rs.",
    image: "/images/products/sunflower-bracelets.jpg",
    tag: "Handmade",
    description:
      "Adjustable cream and golden sunflower crochet bracelets finished with soft white tassels. Perfect for festive mehndi looks or friendship gifts.",
    materials: "Soft cotton yarn, adjustable tie cord",
    turnaround: "2–3 days",
    featured: false,
  },
  {
    id: "rose-jasmine-gajra-set",
    name: "Rose & Jasmine Gajra Set",
    category: "Jewelry",
    price: 1150,
    currency: "Rs.",
    image: "/images/products/rose-jasmine-gajra-set.jpg",
    tag: "Festive Set",
    description:
      "Pair of delicate cream crochet jasmine gajras accented with deep crimson roses, tiny green leaves, and a matching crochet rose ring.",
    materials: "Soft cotton yarn, adjustable tie loops",
    turnaround: "3–5 days",
    featured: false,
  },
  {
    id: "baby-rose-gajra-pair",
    name: "Baby Red Rose Gajra Pair",
    category: "Jewelry",
    price: 650,
    currency: "Rs.",
    image: "/images/products/baby-rose-gajra.jpg",
    tag: "Baby Safe",
    description:
      "Gentle soft-cotton mini wrist gajras crafted with tiny red crochet roses and cream petals. Lightweight and adorable for newborns and toddlers.",
    materials: "Baby-soft milk cotton yarn",
    turnaround: "2–3 days",
    featured: false,
  },
  {
    id: "sunflower-complete-jewelry-set",
    name: "Sunflower Jewelry Gift Set",
    category: "Jewelry",
    price: 1450,
    currency: "Rs.",
    image: "/images/products/sunflower-jewelry-set.jpg",
    tag: "Gift Set",
    description:
      "Coordinated handmade crochet sunflower set featuring an adjustable olive-band bracelet, statement floral ring, and matching drop earrings.",
    materials: "Fine cotton thread, antique gold hooks",
    turnaround: "3–5 days",
    featured: false,
  },
  {
    id: "white-jasmine-stud-earrings",
    name: "White Jasmine Stud Earrings",
    category: "Jewelry",
    price: 550,
    currency: "Rs.",
    image: "/images/products/white-jasmine-studs.jpg",
    tag: "New Arrival",
    description:
      "Dainty layered ivory-white crochet bloom studs finished with delicate green sepals on comfortable gold-tone push-back posts.",
    materials: "Fine cotton thread, gold-tone stud posts",
    turnaround: "2–3 days",
    featured: false,
  },
  {
    id: "tulip-placemat-set",
    name: "Tulip Placemat & Ring Set",
    category: "Decor & Gifts",
    price: 1850,
    currency: "Rs.",
    image: "/images/products/PLM-KNPK-000.jpg",
    tag: "Table Decor",
    description:
      "Elegant round cream crochet table mat edged with tiny pink tulip buds and paired with a matching floral napkin ring for warm tea tables.",
    materials: "100% washable cotton cord yarn",
    turnaround: "3–5 days",
    featured: false,
  },

  // Row 5: Mats, Keychains & Charms
  {
    id: "tulip-border-coasters",
    name: "Tulip-Border Mat Set",
    category: "Decor & Gifts",
    price: 1650,
    currency: "Rs.",
    image: "/images/products/20221207_230856-scaled-1-768x640.jpg",
    description:
      "Set of handcrafted cream round mats adorned with leafy green stems and rosy pink crochet tulip edges, perfect for dining or gifting.",
    materials: "Durable cotton yarn",
    turnaround: "3–5 days",
    featured: false,
  },
  {
    id: "heart-tassel-keychains",
    name: "Heart Tassel Keychains",
    category: "Keychains & Charms",
    price: 450,
    currency: "Rs.",
    image: "/images/products/K4.jpg",
    tag: "Bulk Available",
    description:
      "Sweet puffy crochet heart keychains finished with soft cream tassels and silver clasps. Available in red, blush, butter yellow, and teal.",
    materials: "Soft cotton yarn, metal keyring clasp",
    turnaround: "1–3 days",
    featured: false,
  },
  {
    id: "granny-square-earbud-pouch",
    name: "Granny Square Earbud Pouch",
    category: "Keychains & Charms",
    price: 850,
    currency: "Rs.",
    image: "/images/products/The-Granny-Square-Charm.jpg-600x600.jpeg",
    tag: "Cute Find",
    description:
      "Pocket-sized vintage granny square pouch with a gold lobster clasp, designed to protect earbuds, lip balm, or coins in style.",
    materials: "Combed cotton yarn, gold-tone clasp",
    turnaround: "2–3 days",
    featured: false,
  },
  {
    id: "festive-bauble-ornaments",
    name: "Striped Festive Ornaments",
    category: "Decor & Gifts",
    price: 950,
    currency: "Rs.",
    image: "/images/products/DL0A7140-1024x683.jpg",
    description:
      "Cozy hand-crocheted striped ornaments in cream, crimson, and forest green, wonderful for seasonal home styling or holiday gift hampers.",
    materials: "Cotton yarn, lightweight fiberfill",
    turnaround: "2–4 days",
    featured: false,
  },
  {
    id: "mini-stocking-charms",
    name: "Mini Crochet Stocking Charms",
    category: "Keychains & Charms",
    price: 650,
    currency: "Rs.",
    image: "/images/products/DL0A7287-1024x683.jpg",
    description:
      "Adorable miniature crochet stockings with tiny golden bells in berry, red, and pink. Great as bag charms or festive decor accents.",
    materials: "Cotton yarn, mini brass bell",
    turnaround: "2–3 days",
    featured: false,
  },
  {
    id: "panda-baby-romper-hat-set",
    name: "Panda Baby Romper & Hat Set",
    category: "Baby",
    price: 2950,
    currency: "Rs.",
    image: "/images/products/panda-baby-set.jpg",
    tag: "Baby Set",
    description:
      "Adorable cream and black hand-crocheted panda romper with natural wooden buttons paired with a matching ear beanie. Ultra-soft for newborns.",
    materials: "Baby-safe milk cotton yarn, wooden buttons",
    turnaround: "5–7 days",
    featured: false,
  },
  {
    id: "teddy-bear-baby-outfit-set",
    name: "Teddy Bear Baby Outfit Set",
    category: "Baby",
    price: 3850,
    currency: "Rs.",
    image: "/images/products/teddy-bear-baby-set.jpg",
    tag: "Gift Set",
    description:
      "Complete cozy 4-piece brown teddy bear crochet set including a cream knit sweater, bear overalls, ear cap, and matching bear booties.",
    materials: "Premium soft baby yarn, wooden buttons",
    turnaround: "5–8 days",
    featured: false,
  },
  {
    id: "mustard-knit-baby-overalls",
    name: "Mustard Knit Baby Overalls",
    category: "Baby",
    price: 2450,
    currency: "Rs.",
    image: "/images/products/mustard-baby-overalls.jpg",
    tag: "New Arrival",
    description:
      "Warm sunshine-mustard crochet baby overalls with ribbed straps and roomy fit for comfortable play, milestone photos, and thoughtful gifting.",
    materials: "Soft breathable cotton-blend yarn",
    turnaround: "5–7 days",
    featured: false,
  },
];

export const CATEGORIES: ProductCategory[] = [
  "All",
  "Bouquets",
  "Bags",
  "Jewelry",
  "Baby",
  "Wearables",
  "Decor & Gifts",
  "Keychains & Charms",
];

/**
 * CUSTOMER REVIEWS / TESTIMONIALS
 * Replace with your verified customer reviews anytime.
 */
export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Ayesha Malik",
    city: "Lahore",
    rating: 5,
    item: "Crimson Rose Pearl Bouquet",
    comment:
      "Ordered a bouquet from Gul-e-Dhaga for my sister's birthday and she literally cried happy tears. The pearl wrapping and stitching look so neat in person.",
    date: "2 weeks ago",
  },
  {
    id: "rev-2",
    name: "Hira Tariq",
    city: "Karachi",
    rating: 5,
    item: "Granny Square Rose Tote",
    comment:
      "I use my Gul-e-Dhaga tote bag almost every day now. The yarn feels thick and sturdy, the cream and crimson shades look even prettier than the photos.",
    date: "1 month ago",
  },
  {
    id: "rev-3",
    name: "Zainab Noor",
    city: "Islamabad",
    rating: 5,
    item: "Smiling Potted Sunflower",
    comment:
      "This cute little sunflower pot from Gul-e-Dhaga sits right on my study table. Arrived safely packed and brings a smile every morning.",
    date: "1 month ago",
  },
  {
    id: "rev-4",
    name: "Sana Ahmed",
    city: "Faisalabad",
    rating: 5,
    item: "Sage & Cream Floral Baby Dress",
    comment:
      "Got the sage floral dress from Gul-e-Dhaga for my niece's Aqeeqah. Super soft cotton yarn, wooden buttons, and everyone at the event kept asking where I bought it.",
    date: "2 months ago",
  },
  {
    id: "rev-5",
    name: "Maham Raza",
    city: "Rawalpindi",
    rating: 5,
    item: "Poppy Bloom Stems",
    comment:
      "Gul-e-Dhaga confirmed my yarn colors on WhatsApp before crafting. The orange poppy stems look gorgeous in my glass vase and never wilt!",
    date: "2 months ago",
  },
  {
    id: "rev-6",
    name: "Fatima Siddiqui",
    city: "Multan",
    rating: 5,
    item: "Sunflower Drop Earrings",
    comment:
      "So lightweight and adorable! I ordered a pair of sunflower earrings and two keychains from Gul-e-Dhaga. Everything reached on time in cute ribboned packing.",
    date: "3 months ago",
  },
];

export const COLOR_SWATCHES = [
  { name: "Linen Cream", hex: "#F3EDE1" },
  { name: "Dusty Blush", hex: "#D69E8F" },
  { name: "Warm Terracotta", hex: "#B56F5D" },
  { name: "Sage Leaf", hex: "#6B785F" },
  { name: "Espresso Cocoa", hex: "#4A372B" },
  { name: "Soft Butter", hex: "#EBD59D" },
  { name: "Dusty Mauve", hex: "#C2A1A8" },
  { name: "Mist Blue", hex: "#A8B8C0" },
];
