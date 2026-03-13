export type Gender = 'women' | 'men' | 'unisex';
export type Category = 'abaya' | 'jelaba' | 'accessories';
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  gender: Gender;
  images: string[];
  sizes: Size[];
  colors: string[];
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  // Women's Abayas
  {
    id: "w-abaya-1",
    name: "Midnight Silk Abaya",
    price: 245,
    description: "A flowing silk abaya with delicate hand-embroidered gold detailing along the cuffs. Perfect for evening events.",
    category: "abaya",
    gender: "women",
    images: [
      "https://unsplash.com/photos/2eC_-0yRrGU/download?force=true&w=1000",
      "https://unsplash.com/photos/XbdhDie7PUQ/download?force=true&w=1000"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Black", "Navy"],
    isNew: true,
    isBestseller: true
  },
  {
    id: "w-abaya-2",
    name: "Desert Sand Crepe Abaya",
    price: 185,
    description: "Lightweight crepe abaya in a warm neutral tone. Features a minimalist wrap design with a matching belt.",
    category: "abaya",
    gender: "women",
    images: [
      "https://unsplash.com/photos/XbdhDie7PUQ/download?force=true&w=1000",
      "https://unsplash.com/photos/WOahbCEqLmw/download?force=true&w=1000"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sand", "Olive"],
  },
  {
    id: "w-abaya-3",
    name: "Royal Velvet Layered Abaya",
    price: 320,
    description: "Premium crushed velvet layered over soft chiffon. A majestic piece for formal occasions.",
    category: "abaya",
    gender: "women",
    images: [
      "https://unsplash.com/photos/WOahbCEqLmw/download?force=true&w=1000",
      "https://unsplash.com/photos/2eC_-0yRrGU/download?force=true&w=1000"
    ],
    sizes: ["S", "M", "L"],
    colors: ["Burgundy", "Emerald"],
    isBestseller: true
  },
  
  // Women's Jelabas
  {
    id: "w-jelaba-1",
    name: "Atlas Linen Jelaba",
    price: 165,
    description: "Breathable pure linen jelaba with traditional Moroccan sfifa braiding in subtle contrast tones.",
    category: "jelaba",
    gender: "women",
    images: [
      "https://unsplash.com/photos/uesqeiO6igc/download?force=true&w=1000",
      "https://unsplash.com/photos/WOahbCEqLmw/download?force=true&w=1000"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Beige", "Light Blue"],
    isNew: true
  },
  {
    id: "w-jelaba-2",
    name: "Oasis Cotton Jelaba",
    price: 150,
    description: "Everyday luxury. Soft cotton blend with contemporary shorter cut and discreet pockets.",
    category: "jelaba",
    gender: "women",
    images: [
      "https://unsplash.com/photos/WOahbCEqLmw/download?force=true&w=1000",
      "https://unsplash.com/photos/uesqeiO6igc/download?force=true&w=1000"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Terracotta", "Sage"],
  },

  // Men's Jelabas
  {
    id: "m-jelaba-1",
    name: "Heritage Wool Jelaba",
    price: 210,
    description: "Structured wool blend jelaba for men. Features a sharp hood (qob) and traditional hand-finished seams.",
    category: "jelaba",
    gender: "men",
    images: [
      "https://unsplash.com/photos/tu5lQaAASsY/download?force=true&w=1000",
      "https://unsplash.com/photos/JEvcRq6sR1A/download?force=true&w=1000"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Charcoal", "Deep Navy"],
    isBestseller: true
  },
  {
    id: "m-jelaba-2",
    name: "Medina Summer Jelaba",
    price: 175,
    description: "Lightweight, breathable fabric perfect for warmer climates. Minimalist design with a hidden front placket.",
    category: "jelaba",
    gender: "men",
    images: [
      "https://unsplash.com/photos/ZcTv19cp9iA/download?force=true&w=1000",
      "https://unsplash.com/photos/JEvcRq6sR1A/download?force=true&w=1000"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Stone"],
    isNew: true
  },
  {
    id: "m-jelaba-3",
    name: "Nomad Premium Blend Jelaba",
    price: 260,
    description: "Our signature men's piece. A masterful blend of silk and wool with intricate tonal embroidery.",
    category: "jelaba",
    gender: "men",
    images: [
      "https://unsplash.com/photos/JEvcRq6sR1A/download?force=true&w=1000",
      "https://unsplash.com/photos/tu5lQaAASsY/download?force=true&w=1000"
    ],
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Brown"],
  }
];

export const getProducts = () => products;
export const getProductById = (id: string) => products.find(p => p.id === id);
export const getBestsellers = () => products.filter(p => p.isBestseller);
export const getNewArrivals = () => products.filter(p => p.isNew);
export const getProductsByGender = (gender: Gender) => products.filter(p => p.gender === gender);
