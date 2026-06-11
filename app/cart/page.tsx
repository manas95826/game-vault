"use client";

import { useCart } from "@/lib/cart";
import { Trash2, ShoppingBag, ArrowLeft, CreditCard, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const { items, removeItem, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create checkout session");
      window.location.href = data.url;
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h1 className="text-white font-black text-3xl mb-3">Your cart is empty</h1>
        <p className="text-gray-500 mb-8">Add some game top-ups to get started.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-green-400 hover:bg-green-300 text-black font-bold px-8 py-3 rounded-xl transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Browse Games
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Continue Shopping
      </Link>

      <h1 className="text-white font-black text-3xl mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div
              key={item.productId}
              className="bg-[#111] border border-white/10 rounded-2xl p-5 flex items-center justify-between gap-4"
            >
              <div className="flex-1">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">{item.gameName}</p>
                <h3 className="text-white font-bold">{item.productName}</h3>
                <p className="text-gray-400 text-sm">{item.amount}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-bold text-lg">
                  {item.quantity > 1 && <span className="text-gray-400 text-sm font-normal mr-1">×{item.quantity}</span>}
                  ${((item.price * item.quantity) / 100).toFixed(2)}
                </p>
                <p className="text-gray-500 text-xs">Instant Delivery</p>
              </div>
              <button
                onClick={() => removeItem(item.productId)}
                className="p-2 hover:bg-red-500/10 text-gray-600 hover:text-red-400 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-xs text-gray-600 hover:text-red-400 transition-colors mt-2"
          >
            Clear cart
          </button>
        </div>

        {/* Order summary */}
        <div className="bg-[#111] border border-white/10 rounded-2xl p-6 h-fit">
          <h2 className="text-white font-bold text-lg mb-5">Order Summary</h2>

          <div className="space-y-2 mb-5">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between text-sm text-gray-400">
                <span>{item.productName} {item.quantity > 1 && `×${item.quantity}`}</span>
                <span>${((item.price * item.quantity) / 100).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 mb-6">
            <div className="flex justify-between font-bold text-white">
              <span>Total</span>
              <span className="text-green-400 text-xl">${(totalPrice / 100).toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-600 mt-1">USD · All taxes included</p>
          </div>

          {error && (
            <p className="text-red-400 text-xs mb-4 bg-red-400/10 border border-red-400/20 rounded-lg p-3">{error}</p>
          )}

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-green-400 hover:bg-green-300 disabled:bg-green-400/50 text-black font-bold py-3.5 rounded-xl transition-colors text-sm"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
            ) : (
              <><CreditCard className="w-4 h-4" /> Checkout with Stripe</>
            )}
          </button>

          <p className="text-xs text-gray-600 text-center mt-3">
            Secured by Stripe • 256-bit SSL encryption
          </p>
        </div>
      </div>
    </div>
  );
}
