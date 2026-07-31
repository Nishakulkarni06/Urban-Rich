export const PRODUCTS = [
  // --- MEN CATEGORY ---
  {
    id: "m-1",
    name: "Architectural Oversized Linen Shirt",
    category: "Men",
    subCategory: "Shirts",
    material: "Linen",
    price: 3499,
    originalPrice: 4999,
    discount: "30% OFF",
    rating: 4.9,
    reviewsCount: 128,
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    colors: [
      { name: "Sand Beige", hex: "#D4C4B5" },
      { name: "Off White", hex: "#F5F5F0" },
      { name: "Charcoal Black", hex: "#1A1A1A" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Crafted from 100% organic European flax linen. Tailored with a modern oversized silhouette, dropped shoulders, and a clean minimalist button placket for maximum breathability and timeless luxury style.",
    fabricInfo: "100% Pure European Flax Linen. Lightweight (145 GSM), naturally moisture-wicking and antimicrobial.",
    careInstructions: "Machine wash cold on gentle cycle. Do not bleach. Line dry in shade. Warm iron while damp."
  },
  {
    id: "m-2",
    name: "Handwoven Khadi Casual Kurta Shirt",
    category: "Men",
    subCategory: "Ethnic & Casual",
    material: "Khadi",
    price: 2799,
    originalPrice: 3499,
    discount: "20% OFF",
    rating: 4.8,
    reviewsCount: 94,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    colors: [
      { name: "Natural Olive", hex: "#556B2F" },
      { name: "Raw Cotton", hex: "#E8E4D9" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Hand-spun and handwoven authentic Khadi shirt. Features a mandarin collar, wooden buttons, and a relaxed tailored drape that breathes with your movement.",
    fabricInfo: "100% Hand-spun Handwoven Khadi Cotton. Environmentally low-impact craft process.",
    careInstructions: "Hand wash separately in cold water with mild detergent. Do not wring."
  },
  {
    id: "m-3",
    name: "Cuban Collar Printed Rayon Resort Shirt",
    category: "Men",
    subCategory: "Shirts",
    material: "Rayon",
    price: 2299,
    originalPrice: 2999,
    discount: "23% OFF",
    rating: 4.7,
    reviewsCount: 210,
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    colors: [
      { name: "Midnight Palms", hex: "#192841" },
      { name: "Terracotta", hex: "#E07A5F" }
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Ultra-silky pre-shrunk Rayon camp collar shirt. Ultra lightweight and fluid drape perfect for summer escapes, luxury weekends, and evening resort dining.",
    fabricInfo: "100% Viscose Rayon. Silky soft skin touch with semi-lustrous sheen.",
    careInstructions: "Dry clean recommended or gentle hand wash in cold water."
  },
  {
    id: "m-4",
    name: "Tailored Organic Cotton Chino Trousers",
    category: "Men",
    subCategory: "Trousers",
    material: "Cotton",
    price: 3299,
    originalPrice: 3999,
    discount: "18% OFF",
    rating: 4.9,
    reviewsCount: 165,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    colors: [
      { name: "Matte Black", hex: "#111827" },
      { name: "Camel Tan", hex: "#C19A6B" },
      { name: "Slate Grey", hex: "#64748B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Modern tapered stretch cotton chinos. Engineered with hidden elastic comfort tabs at the waist, slant front pockets, and clean rear welt pockets.",
    fabricInfo: "98% Organic Combed Cotton, 2% Elastane twill fabric for stretch memory.",
    careInstructions: "Machine wash cold inside out with like colors. Tumble dry low."
  },
  {
    id: "m-5",
    name: "Raw Selvedge Denim Trucker Jacket",
    category: "Men",
    subCategory: "Jackets",
    material: "Denim",
    price: 4999,
    originalPrice: 6499,
    discount: "23% OFF",
    rating: 4.9,
    reviewsCount: 88,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    colors: [
      { name: "Deep Indigo", hex: "#1C2D42" },
      { name: "Washed Slate", hex: "#435263" }
    ],
    sizes: ["M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Heavyweight 14oz Japanese selvedge denim jacket. Features antique brass hardware, custom embossed leather patch, and twin chest button pockets.",
    fabricInfo: "100% Cotton Selvedge Denim. Unwashed raw finish that develops unique fades with wear.",
    careInstructions: "Wash infrequently in cold water inside out. Hang dry."
  },

  // --- KIDS - BOYS CATEGORY ---
  {
    id: "k-b1",
    name: "Boys Handcrafted Khadi Bandhgala Set",
    category: "Kids",
    subCategory: "Boys",
    material: "Khadi",
    price: 2499,
    originalPrice: 3299,
    discount: "24% OFF",
    rating: 4.8,
    reviewsCount: 56,
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    colors: [
      { name: "Royal Mustard", hex: "#DAA520" },
      { name: "Off White", hex: "#FAF0E6" }
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Soft breathable Khadi Nehru jacket paired with cotton kurta and drawstring bottoms. Skin-safe natural dye suitable for festive and wedding celebrations.",
    fabricInfo: "100% Handwoven Khadi & Pure Soft Cotton lining.",
    careInstructions: "Gentle hand wash in cold water with mild liquid soap."
  },
  {
    id: "k-b2",
    name: "Boys Pure Linen Resort Shorts Set",
    category: "Kids",
    subCategory: "Boys",
    material: "Linen",
    price: 1999,
    originalPrice: 2599,
    discount: "23% OFF",
    rating: 4.7,
    reviewsCount: 42,
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    colors: [
      { name: "Sky Blue", hex: "#87CEEB" },
      { name: "Sand", hex: "#E6D7C3" }
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    images: [
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Tailored linen button shirt with matching elasticated waistband shorts. Lightweight and scratch-free interior seams for non-stop comfort during outdoor play.",
    fabricInfo: "100% Softened Organic Linen.",
    careInstructions: "Machine wash delicate. Cool iron if needed."
  },
  {
    id: "k-b3",
    name: "Boys Vintage Wash Denim Jacket",
    category: "Kids",
    subCategory: "Boys",
    material: "Denim",
    price: 2299,
    originalPrice: 2899,
    discount: "20% OFF",
    rating: 4.9,
    reviewsCount: 78,
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    colors: [
      { name: "Classic Blue", hex: "#3B5998" }
    ],
    sizes: ["6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    images: [
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Rugged yet ultra-soft flexible stretch denim jacket for young adventurers. Easy snap-button closures for easy dressing.",
    fabricInfo: "98% Cotton Denim, 2% Spandex.",
    careInstructions: "Machine wash cold inside out."
  },

  // --- KIDS - GIRLS CATEGORY ---
  {
    id: "k-g1",
    name: "Girls Tiered Floral Rayon Sundress",
    category: "Kids",
    subCategory: "Girls",
    material: "Rayon",
    price: 1899,
    originalPrice: 2499,
    discount: "24% OFF",
    rating: 4.9,
    reviewsCount: 112,
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    colors: [
      { name: "Pastel Sage", hex: "#B2AC88" },
      { name: "Blush Pink", hex: "#FFB6C1" }
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Breezy tiered maxi frock featuring subtle botanical prints, flutter sleeve caps, and a comfortable smocked back bodice.",
    fabricInfo: "100% Breathable Rayon Viscose with soft cotton lining.",
    careInstructions: "Hand wash cold. Line dry."
  },
  {
    id: "k-g2",
    name: "Girls Pure Cotton Embroidered Dress",
    category: "Kids",
    subCategory: "Girls",
    material: "Cotton",
    price: 2199,
    originalPrice: 2799,
    discount: "21% OFF",
    rating: 4.8,
    reviewsCount: 89,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    colors: [
      { name: "Ivory Gold", hex: "#FFFFF0" },
      { name: "Dusty Rose", hex: "#DCAE96" }
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    images: [
      "https://images.unsplash.com/photo-1502980426475-b83966705988?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Delicate Chikankari style embroidery on pure organic cotton fabric. Features back keyhole button and flutter hemline.",
    fabricInfo: "100% Organic Combed Cotton with hypoallergenic thread work.",
    careInstructions: "Machine wash cold on delicate cycle in laundry mesh bag."
  },
  {
    id: "k-g3",
    name: "Girls Classic Linen Dungaree Set",
    category: "Kids",
    subCategory: "Girls",
    material: "Linen",
    price: 2399,
    originalPrice: 2999,
    discount: "20% OFF",
    rating: 4.7,
    reviewsCount: 38,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    colors: [
      { name: "Warm Rust", hex: "#B7410E" },
      { name: "Olive", hex: "#708238" }
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    images: [
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Adjustable strap linen overall overalls paired with an inner white ribbed cotton tee. Timeless European aesthetics for kids.",
    fabricInfo: "100% Washed Linen Dungaree + 100% Cotton Tee.",
    careInstructions: "Machine wash cold, lay flat to dry."
  },

  // --- MATERIAL SPECIFIC & FEATURED HIGHLIGHTS ---
  {
    id: "mat-1",
    name: "Heritage Khadi Structured Safari Jacket",
    category: "Men",
    subCategory: "Jackets",
    material: "Khadi",
    price: 3999,
    originalPrice: 5299,
    discount: "24% OFF",
    rating: 4.9,
    reviewsCount: 47,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    colors: [
      { name: "Earthy Clay", hex: "#9E4733" },
      { name: "Forest Khaki", hex: "#4B5320" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "A tribute to artisanal Indian tailoring. Features 4 box-pleated utility pockets, horn buttons, and internal drawstring waist adjustment.",
    fabricInfo: "100% Hand-loomed Heavyweight Khadi Cotton.",
    careInstructions: "Dry clean only to maintain structured drape."
  },
  {
    id: "mat-2",
    name: "Pure Washed Linen Tapered Trousers",
    category: "Men",
    subCategory: "Trousers",
    material: "Linen",
    price: 3699,
    originalPrice: 4599,
    discount: "19% OFF",
    rating: 4.8,
    reviewsCount: 142,
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    colors: [
      { name: "Natural Oat", hex: "#E3D3C1" },
      { name: "Charcoal", hex: "#2C3539" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Relaxed tailored linen pants with drawcord waist, double pleats at front, and cropped ankle drop for easy pairing with loafers or sneakers.",
    fabricInfo: "100% Pre-washed European Flax Linen.",
    careInstructions: "Gentle machine wash cold. Hang dry in shade."
  },
  {
    id: "mat-3",
    name: "Silky Rayon Printed Wrap Kimono Shirt",
    category: "Men",
    subCategory: "Shirts",
    material: "Rayon",
    price: 2899,
    originalPrice: 3699,
    discount: "21% OFF",
    rating: 4.7,
    reviewsCount: 83,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    colors: [
      { name: "Japanese Wave Print", hex: "#1A2B4C" },
      { name: "Monochrome Black", hex: "#0F0F0F" }
    ],
    sizes: ["M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "Modern minimalist crossover wrap shirt crafted in fluid high-density rayon. Features inner tie tab and exterior waist sash for customized fitting.",
    fabricInfo: "100% Premium Filament Rayon.",
    careInstructions: "Dry clean or wash cold in delicates bag."
  },
  {
    id: "mat-4",
    name: "Classic Pima Cotton Heavyweight Tee",
    category: "Men",
    subCategory: "Shirts",
    material: "Cotton",
    price: 1499,
    originalPrice: 1999,
    discount: "25% OFF",
    rating: 4.9,
    reviewsCount: 340,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    colors: [
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Jet Black", hex: "#000000" },
      { name: "Heather Grey", hex: "#D3D3D3" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80"
    ],
    description: "The ultimate luxury essential t-shirt. Crafted from long-staple Peruvian Pima Cotton (220 GSM) with reinforced collar binding that never stretches out.",
    fabricInfo: "100% Peruvian Pima Cotton. Extra long staple length for zero pilling.",
    careInstructions: "Machine wash cold. Tumble dry low."
  }
];
