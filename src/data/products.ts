import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "handwoven-basket-01",
    name: "Handwoven Willow Basket",
    description: "Beautifully crafted willow basket, perfect for storage or decoration. Each piece is unique and made with sustainable materials.",
    price: 4500, // $45.00
    image: "/products/basket.svg",
    category: "Home Decor",
    inStock: true,
  },
  {
    id: "ceramic-mug-01",
    name: "Artisan Ceramic Mug",
    description: "Hand-thrown ceramic mug with a beautiful glaze. Microwave and dishwasher safe. Holds 12oz.",
    price: 2800, // $28.00
    image: "/products/mug.svg",
    category: "Kitchen",
    inStock: true,
  },
  {
    id: "knitted-scarf-01",
    name: "Hand-Knitted Wool Scarf",
    description: "Soft merino wool scarf in natural dyes. Perfect for chilly days. Length: 72 inches.",
    price: 6500, // $65.00
    image: "/products/scarf.svg",
    category: "Accessories",
    inStock: true,
  },
  {
    id: "wooden-bowl-01",
    name: "Carved Wooden Bowl",
    description: "Hand-carved from reclaimed oak wood. Food-safe finish. Perfect for serving or display.",
    price: 7500, // $75.00
    image: "/products/bowl.svg",
    category: "Kitchen",
    inStock: true,
  },
  {
    id: "candle-set-01",
    name: "Beeswax Candle Set",
    description: "Set of 3 hand-poured beeswax candles with natural honey scent. Burns for up to 40 hours.",
    price: 3200, // $32.00
    image: "/products/candle.svg",
    category: "Home Decor",
    inStock: true,
  },
  {
    id: "leather-journal-01",
    name: "Leather Bound Journal",
    description: "Hand-stitched leather journal with 200 pages of recycled paper. Perfect for sketching or writing.",
    price: 4200, // $42.00
    image: "/products/journal.svg",
    category: "Stationery",
    inStock: true,
  },
];

export const categories = [...new Set(products.map((p) => p.category))];
