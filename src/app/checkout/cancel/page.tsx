"use client";

import { XCircle, Home, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CheckoutCancelPage() {
  const { toggleCart, itemCount } = useCart();

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="h-10 w-10 text-amber-600" />
        </div>

        <h1 className="text-2xl font-serif font-bold text-stone-800 mb-4">
          Checkout Cancelled
        </h1>

        <p className="text-stone-600 mb-6">
          Your checkout was cancelled and no payment was processed.
          Don&apos;t worry - your cart items have been saved for when you&apos;re ready.
        </p>

        {itemCount > 0 && (
          <div className="bg-stone-50 rounded-lg p-4 mb-8">
            <p className="text-sm text-stone-500">
              You still have {itemCount} {itemCount === 1 ? "item" : "items"} in your cart.
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors"
          >
            <Home className="h-5 w-5" />
            Back to Home
          </Link>
          {itemCount > 0 && (
            <button
              onClick={() => {
                window.location.href = "/";
                setTimeout(() => toggleCart(), 100);
              }}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-stone-200 text-stone-700 font-semibold rounded-lg hover:bg-stone-50 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              View Cart
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
