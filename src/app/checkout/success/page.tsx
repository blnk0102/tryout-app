"use client";

import { useEffect } from "react";
import { CheckCircle, Home, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  // Clear cart on successful checkout
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <h1 className="text-2xl font-serif font-bold text-stone-800 mb-4">
          Thank You for Your Order!
        </h1>

        <p className="text-stone-600 mb-6">
          Your payment was successful and your order is being processed.
          You&apos;ll receive a confirmation email shortly with your order details.
        </p>

        <div className="bg-stone-50 rounded-lg p-4 mb-8">
          <p className="text-sm text-stone-500">
            If you have any questions about your order, please contact us at{" "}
            <a
              href="mailto:hello@artisancrafts.com"
              className="text-amber-600 hover:text-amber-700"
            >
              hello@artisancrafts.com
            </a>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition-colors"
          >
            <Home className="h-5 w-5" />
            Back to Home
          </Link>
          <Link
            href="/#products"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-stone-200 text-stone-700 font-semibold rounded-lg hover:bg-stone-50 transition-colors"
          >
            <ShoppingBag className="h-5 w-5" />
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
