import Link from "next/link";
import { Zap, Shield, Clock, Headphones, ChevronRight } from "lucide-react";
import { games } from "@/lib/games";
import GameCard from "@/components/GameCard";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pt-20 pb-28 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(74,222,128,0.08)_0%,_transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,#080808_100%)] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-400/10 border border-green-400/20 rounded-full px-4 py-1.5 text-green-400 text-sm font-medium mb-6">
            <Zap className="w-3.5 h-3.5" /> Instant delivery on all top-ups
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-5 leading-tight">
            Level Up Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
              Game Today
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10">
            Top up BGMI, Free Fire, Clash of Clans and more. Secure payments via Stripe. Delivered in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="#games"
              className="inline-flex items-center justify-center gap-2 bg-green-400 hover:bg-green-300 text-black font-bold px-8 py-3.5 rounded-xl transition-colors text-sm"
            >
              Browse Games <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm"
            >
              View Cart
            </Link>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: <Zap className="w-5 h-5 text-green-400" />, title: "Instant Delivery", desc: "Get your top-up within seconds of payment" },
            { icon: <Shield className="w-5 h-5 text-blue-400" />, title: "Secure Payments", desc: "Stripe-encrypted checkout, no card data stored" },
            { icon: <Headphones className="w-5 h-5 text-purple-400" />, title: "24/7 Support", desc: "Our team is always here to help you" },
          ].map((b) => (
            <div key={b.title} className="flex items-start gap-4 bg-[#111] border border-white/5 rounded-2xl p-5">
              <div className="p-2.5 bg-black/40 rounded-xl border border-white/5">{b.icon}</div>
              <div>
                <h3 className="text-white font-semibold text-sm">{b.title}</h3>
                <p className="text-gray-500 text-xs mt-0.5">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Games */}
      <section id="games" className="max-w-7xl mx-auto px-4 mb-20">
        <div className="mb-8">
          <h2 className="text-white font-black text-3xl mb-1">Choose Your Game</h2>
          <p className="text-gray-500 text-sm">Select a game to view available top-up packages</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="bg-[#0e0e0e] border border-white/5 rounded-3xl p-8 md:p-12">
          <h2 className="text-white font-black text-3xl mb-2 text-center">How It Works</h2>
          <p className="text-gray-500 text-sm text-center mb-10">Three simple steps to top up your game</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Pick a Package", desc: "Browse games and select the top-up amount that suits you." },
              { step: "02", title: "Secure Checkout", desc: "Pay safely via Stripe — credit card, debit card, or more." },
              { step: "03", title: "Instant Delivery", desc: "Receive your in-game currency within seconds of payment." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-green-400/10 border border-green-400/20 text-green-400 font-black text-lg mb-4">
                  {s.step}
                </div>
                <h3 className="text-white font-bold mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 mb-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-900/40 to-emerald-900/20 border border-green-400/10 p-8 md:p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(74,222,128,0.06)_0%,_transparent_70%)] pointer-events-none" />
          <div className="relative">
            <Clock className="w-8 h-8 text-green-400 mx-auto mb-4" />
            <h2 className="text-white font-black text-2xl md:text-3xl mb-3">Ready to Top Up?</h2>
            <p className="text-gray-400 text-sm mb-6">Join thousands of gamers who trust GameVault for instant top-ups.</p>
            <Link
              href="#games"
              className="inline-flex items-center gap-2 bg-green-400 hover:bg-green-300 text-black font-bold px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Get Started <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
