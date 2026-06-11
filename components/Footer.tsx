import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-xl mb-3">
            <Zap className="w-5 h-5 text-green-400" />
            <span className="text-white">GameVault</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            The fastest way to top up your favorite games. Instant delivery, secure payments.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Games</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <Link href="/games/bgmi" className="hover:text-green-400 transition-colors">BGMI / PUBG Mobile</Link>
            <Link href="/games/freefire" className="hover:text-green-400 transition-colors">Free Fire</Link>
            <Link href="/games/coc" className="hover:text-green-400 transition-colors">Clash of Clans</Link>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-500">
            <span>24/7 Live Support</span>
            <span>Instant Delivery</span>
            <span>Money-Back Guarantee</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 px-4 py-4">
        <p className="text-center text-xs text-gray-600">
          © 2026 GameVault. All rights reserved. Payments secured by Stripe.
        </p>
      </div>
    </footer>
  );
}
