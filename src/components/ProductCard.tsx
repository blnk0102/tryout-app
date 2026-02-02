"use client";

import { ShoppingCart } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const formatPrice = (priceInCents: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(priceInCents / 100);
  };

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
      {/* Product Image Placeholder */}
      <div className="aspect-square bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center p-8">
        <div className="w-full h-full bg-stone-300/50 rounded-lg flex items-center justify-center">
          <span className="text-stone-400 text-6xl font-serif">
            {product.name.charAt(0)}
          </span>
        </div>
      </div>

      <div className="p-6">
        <span className="text-xs font-medium text-amber-600 uppercase tracking-wider">
          {product.category}
        </span>

        <h3 className="mt-2 text-lg font-semibold text-stone-800 group-hover:text-amber-700 transition-colors">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-stone-600 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-stone-800">
            {formatPrice(product.price)}
          </span>

          <button
            onClick={() => addItem(product)}
            disabled={!product.inStock}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors disabled:bg-stone-300 disabled:cursor-not-allowed"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>

        {!product.inStock && (
          <p className="mt-2 text-sm text-red-600 font-medium">Out of Stock</p>
        )}
      </div>
    </article>
  );
}
