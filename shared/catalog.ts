export type Category = "lunch-bags" | "clothing" | "yoga" | "one-pieces";
export type SizeKey = "15l" | "25l" | "one-size";
export type ProductView = "front" | "open" | "pocket" | "inuse";
export type Variant = {
  id: string;
  name: string;
  color: string;
  stock: number;
  price: number;
};
export type Product = {
  id: string;
  name: string;
  size: string;
  sizeKey: SizeKey;
  sizeCode: string;
  capacityL: number;
  price: number;
  category: Category;
  /** Kept in the catalogue but not listed: no Shop card, search hit or route. */
  hidden?: boolean;
  subtitle: string;
  description: string;
  story: string;
  dimensions: string;
  material: string;
  fitsShort: string;
  fits: string[];
  bestFor: string;
  compareAt?: number;
  variants: Variant[];
  images: Record<string, Partial<Record<ProductView, string>>>;
  image: string;
  imageAlt: string;
};
export type CartItem = {
  productId: string;
  variantId: string;
  quantity: number;
};

const OPEN = "/images/real/open-grey.webp";
const POCKET = "/images/real/pocket-grey.webp";
const INUSE = "/images/real/inuse-grey.webp";

/* Detail photography is shot in Grey; the front view changes with the colour. */
const gallery = () => ({
  black: {
    front: "/images/real/front-black.webp",
    open: OPEN,
    pocket: POCKET,
    inuse: INUSE,
  },
  grey: {
    front: "/images/real/front-grey.webp",
    open: OPEN,
    pocket: POCKET,
    inuse: INUSE,
  },
  navy: {
    front: "/images/real/front-navy.webp",
    open: OPEN,
    pocket: POCKET,
    inuse: INUSE,
  },
});

const baseVariants = [
  { id: "black", name: "Black", color: "#1c1c1c" },
  { id: "grey", name: "Grey", color: "#8a8d90" },
  { id: "navy", name: "Navy", color: "#2b3f5c" },
] as const;

export const lunchBags: Product[] = [
  {
    id: "lunch-bag-15l",
    name: "The Lunch Bag",
    size: "15L",
    sizeKey: "15l",
    sizeCode: "15",
    capacityL: 15,
    price: 1337,
    compareAt: 2039,
    category: "lunch-bags",
    subtitle: "The everyday size.",
    description:
      "A 15-litre insulated lunch bag with a leak-proof PEVA lining, a removable shoulder strap and a front zip pocket. Fits a lunchbox, a drink and snacks, and stays small enough for a commute or a desk day.",
    story:
      "We started with the 15-litre because it had to do the most: a packed lunch, a desk day, a train, a school run. Oxford fabric outside, PEVA inside, a wide zip that opens flat and a strap you can take off when you would rather carry it by the handles.",
    dimensions: "30 × 22 × 23 cm",
    material: "Oxford fabric outer / leak-proof PEVA lining",
    fitsShort: "A lunchbox, a drink, snacks.",
    fits: [
      "A lunchbox and a drink",
      "A 500 ml bottle in the side mesh pocket",
      "Snacks and fruit for the afternoon",
      "Cutlery and a phone in the front pocket",
      "An ice pack, if the day is long",
    ],
    bestFor: "The office, the commute, the desk day, the school run.",
    variants: [
      { ...baseVariants[0], stock: 1, price: 1586 },
      { ...baseVariants[1], stock: 4, price: 1337 },
      { ...baseVariants[2], stock: 10, price: 1359 },
    ],
    images: gallery(),
    image: "/images/real/front-black.webp",
    imageAlt: "The 15L Little Else insulated lunch bag in Black",
  },
  {
    id: "lunch-bag-25l",
    name: "The Lunch Bag",
    size: "25L",
    sizeKey: "25l",
    sizeCode: "25",
    capacityL: 25,
    price: 1359,
    compareAt: 2266,
    category: "lunch-bags",
    subtitle: "For the long day.",
    description:
      "The 25-litre insulated lunch bag: two lunchboxes, a one-litre bottle and a full day of meals. Made for a 12-hour shift, a double or a picnic, with the same leak-proof PEVA lining, removable shoulder strap and front pocket — plus utensil straps the 15L does not have.",
    story:
      "We made the 25-litre after watching someone balance two containers, a bottle and a bag of grapes on one arm. The same Oxford shell and PEVA lining, a wider base that stays put on the counter, and utensil straps inside the front pocket for the days you remember a fork.",
    dimensions: "35 × 28 × 28 cm",
    material: "Oxford fabric outer / leak-proof PEVA lining",
    fitsShort: "Two lunchboxes, a 1L bottle, a full day.",
    fits: [
      "Two lunchboxes",
      "A 1 litre bottle in the side mesh pocket",
      "Fruit and snacks for the day",
      "Utensil straps inside the front pocket",
      "An ice pack, for a long shift",
    ],
    bestFor: "12-hour shifts, night shifts, picnics, packing for two.",
    variants: [
      { ...baseVariants[0], stock: 9, price: 1699 },
      { ...baseVariants[1], stock: 17, price: 1359 },
      { ...baseVariants[2], stock: 14, price: 1416 },
    ],
    images: gallery(),
    image: "/images/real/front-black.webp",
    imageAlt: "The 25L Little Else insulated lunch bag in Black",
  },
];

const yogaImage = "/images/campaign/yoga.jpg";
const onePieceImage = "/images/campaign/one-piece.jpg";

const samePhoto = (image: string) => ({
  bone: { front: image },
  charcoal: { front: image },
  "black-s": { front: image },
  "black-m": { front: image },
  "black-l": { front: image },
  "olive-s": { front: image },
  "olive-m": { front: image },
  "olive-l": { front: image },
});

export const products: Product[] = [
  ...lunchBags,
  {
    id: "the-yoga-sock",
    name: "The Yoga Sock",
    size: "One size",
    sizeKey: "one-size",
    sizeCode: "OS",
    capacityL: 0,
    price: 1800,
    category: "yoga",
    hidden: true,
    subtitle: "A soft sock for the practice.",
    description:
      "A ribbed cotton-blend sock with a cushioned footbed and a soft cuff. Placeholder product for the collection preview.",
    story:
      "A placeholder for the yoga category. The final sock, yarn and fit will replace this copy when the product is ready.",
    dimensions: "One size",
    material: "Cotton blend (placeholder)",
    fitsShort: "One size.",
    fits: [],
    bestFor: "Yoga, pilates, the walk home.",
    variants: [
      { id: "bone", name: "Bone", color: "#d8cbb4", stock: 24, price: 1800 },
      { id: "charcoal", name: "Charcoal", color: "#3b3935", stock: 18, price: 1800 },
    ],
    images: samePhoto(yogaImage),
    image: yogaImage,
    imageAlt: "Placeholder image for The Yoga Sock",
  },
  {
    id: "the-one-piece",
    name: "The One-Piece",
    size: "S–L",
    sizeKey: "one-size",
    sizeCode: "OS",
    capacityL: 0,
    price: 9800,
    category: "one-pieces",
    hidden: true,
    subtitle: "One piece for the long day.",
    description:
      "A single piece with a relaxed leg and a defined waist. Placeholder product for the collection preview.",
    story:
      "A placeholder for the one-piece category. The final fabric, fit and size grading will replace this copy when the product is ready.",
    dimensions: "S / M / L — relaxed leg",
    material: "Cotton / Tencel (placeholder)",
    fitsShort: "S / M / L.",
    fits: [],
    bestFor: "The long day, the hours after.",
    variants: [
      { id: "black-s", name: "Black / S", color: "#1c1c1c", stock: 6, price: 9800 },
      { id: "black-m", name: "Black / M", color: "#1c1c1c", stock: 6, price: 9800 },
      { id: "black-l", name: "Black / L", color: "#1c1c1c", stock: 6, price: 9800 },
      { id: "olive-s", name: "Olive / S", color: "#6c6a4e", stock: 6, price: 9800 },
      { id: "olive-m", name: "Olive / M", color: "#6c6a4e", stock: 6, price: 9800 },
      { id: "olive-l", name: "Olive / L", color: "#6c6a4e", stock: 6, price: 9800 },
    ],
    images: samePhoto(onePieceImage),
    image: onePieceImage,
    imageAlt: "Placeholder image for The One-Piece",
  },
];

/** Everything the storefront is allowed to show. */
export const listedProducts = (items: Product[] = products) =>
  items.filter((product) => !product.hidden);

export const sizeOrder: Record<SizeKey, number> = {
  "15l": 0,
  "25l": 1,
  "one-size": 9,
};

const categoryOrder: Record<Category, number> = {
  "lunch-bags": 0,
  yoga: 1,
  "one-pieces": 2,
  clothing: 3,
};

export const sortProducts = (items: Product[]) =>
  [...items].sort(
    (a, b) =>
      categoryOrder[a.category] - categoryOrder[b.category] ||
      sizeOrder[a.sizeKey] - sizeOrder[b.sizeKey],
  );

export const defaultVariantId = (product: Product) => product.variants[0].id;

export const variantPrice = (product: Product, variantId: string) =>
  product.variants.find((variant) => variant.id === variantId)?.price ??
  product.price;

export const fromPrice = (product: Product) =>
  Math.min(...product.variants.map((variant) => variant.price));

export const lowestPrice = () => Math.min(...products.map(fromPrice));

export const money = (cents: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(cents / 100);
