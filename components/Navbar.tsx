"use client";

import Link from "next/link";
import { ShoppingCart, Zap, Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useState } from "react";

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#0d0d0d]/95 backdrop-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Zap className="w-5 h-5 text-green-400" />
          <span className="text-white">GameVault</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/games/bgmi" className="hover:text-white transition-colors">BGMI</Link>
          <Link href="/games/freefire" className="hover:text-white transition-colors">Free Fire</Link>
          <Link href="/games/coc" className="hover:text-white transition-colors">Clash of Clans</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/cart" className="relative p-2 hover:bg-white/5 rounded-lg transition-colors">
            <ShoppingCart className="w-5 h-5 text-gray-300" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-green-400 text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            className="md:hidden p-2 hover:bg-white/5 rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5 text-gray-300" /> : <Menu className="w-5 h-5 text-gray-300" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#0d0d0d] px-4 py-3 flex flex-col gap-3 text-sm text-gray-400">
          <Link href="/" onClick={() => setMobileOpen(false)} className="hover:text-white transition-colors py-1">Home</Link>
          <Link href="/games/bgmi" onClick={() => setMobileOpen(false)} className="hover:text-white transition-colors py-1">BGMI</Link>
          <Link href="/games/freefire" onClick={() => setMobileOpen(false)} className="hover:text-white transition-colors py-1">Free Fire</Link>
          <Link href="/games/coc" onClick={() => setMobileOpen(false)} className="hover:text-white transition-colors py-1">Clash of Clans</Link>
        </div>
      )}
    </nav>
  );
}
