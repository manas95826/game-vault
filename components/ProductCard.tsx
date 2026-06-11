"use client";

import { ShoppingCart, Star } from "lucide-react";
import { Product, Game } from "@/lib/games";
import { useCart } from "@/lib/cart";
import { useState } from "react";

export default function ProductCard({ product, game }: { product: Product; game: Game }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({
      productId: product.id,
      gameSlug: game.slug,
      gameName: game.name,
      productName: product.name,
      amount: product.amount,
      price: product.price,
      displayPrice: product.displayPrice,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="relative group bg-[#111] border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
      {product.popular && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-bold text-black flex items-center gap-1"
          style={{ backgroundColor: game.accentColor }}
        >
          <Star className="w-3 h-3" fill="currentColor" /> Most Popular
        </div>
      )}

      <div className="mb-4">
        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">{game.currency}</p>
        <h3 className="text-white font-bold text-xl">{product.name}</h3>
        {product.bonus && (
          <span
            className="inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-green-400/10 border border-green-400/30"
            style={{ color: game.accentColor }}
          >
            {product.bonus} BONUS
          </span>
        )}
      </div>

      <div className="flex items-center justify-between mt-4">
        <div>
          <span className="text-2xl font-bold text-white">{product.displayPrice}</span>
          <p className="text-xs text-gray-500 mt-0.5">Instant Delivery</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95"
          style={{
            backgroundColor: added ? "#22c55e" : game.accentColor,
            color: "#000",
          }}
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
