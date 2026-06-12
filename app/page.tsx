import Link from "next/link";
import Image from "next/image";
import { Zap, Shield, Headphones, ChevronRight, Clock } from "lucide-react";
import { games } from "@/lib/games";

const coc = games[0];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080808]">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/coc/og.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-[#080808]/50 to-[#080808]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/30 via-transparent to-[#080808]/30" />

        <div className="relative max-w-4xl mx-auto px-4 pt-28 pb-36 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/25 rounded-full px-4 py-1.5 text-amber-400 text-sm font-semibold mb-6">
            <Zap className="w-3.5 h-3.5" /> Instant delivery on every order
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-5 leading-tight">
            Get Clash of Clans<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300">
              Gems Instantly.
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-10">
            The fastest way to top up your village. Secure checkout, real gems, delivered in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/games/coc"
              className="inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-bold px-8 py-3.5 rounded-xl transition-colors text-sm"
            >
              Shop Packages <ChevronRight className="w-4 h-4" />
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

      {/* ── Trust badges ── */}
      <section className="max-w-7xl mx-auto px-4 -mt-2 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: <Zap className="w-5 h-5 text-amber-400" />, title: "Instant Delivery", desc: "Gems credited to your account within seconds" },
            { icon: <Shield className="w-5 h-5 text-blue-400" />, title: "Secure Payments", desc: "Stripe-encrypted checkout — no card data stored" },
            { icon: <Headphones className="w-5 h-5 text-green-400" />, title: "24/7 Support", desc: "Our team is always here to help you out" },
          ].map((b) => (
            <div key={b.title} className="flex items-start gap-4 bg-[#111] border border-white/5 rounded-2xl p-5">
              <div className="p-2.5 bg-black/40 rounded-xl border border-white/5 shrink-0">{b.icon}</div>
              <div>
                <h3 className="text-white font-semibold text-sm">{b.title}</h3>
                <p className="text-gray-500 text-xs mt-0.5">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured game card ── */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="mb-8">
          <h2 className="text-white font-black text-3xl mb-1">Featured Game</h2>
          <p className="text-gray-500 text-sm">Tap in and top up in seconds</p>
        </div>

        <Link href="/games/coc" className="group block">
          <div className="relative rounded-3xl overflow-hidden h-[320px] md:h-[400px]">
            {/* BG image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('/coc/wide.webp')" }}
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Content */}
            <div className="relative h-full flex flex-col justify-end p-8 md:p-10">
              <div className="flex items-center gap-4 mb-3">
                <Image
                  src="/coc/logo.png"
                  alt="Clash of Clans"
                  width={52}
                  height={52}
                  className="rounded-xl border border-amber-400/30 shadow-md"
                />
                <div>
                  <p className="text-amber-400 text-xs font-bold uppercase tracking-widest">Supercell</p>
                  <h3 className="text-white font-black text-2xl md:text-3xl leading-tight">Clash of Clans</h3>
                </div>
              </div>

              <p className="text-gray-300 text-sm mb-5 max-w-sm">
                Speed up builds, unlock heroes, and dominate rivals — get your Gems now.
              </p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {coc.products.map((p) => (
                    <span
                      key={p.id}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/50 border border-amber-400/20 text-amber-300"
                    >
                      {p.name}
                    </span>
                  ))}
                </div>
                <span className="shrink-0 flex items-center gap-1.5 text-sm font-bold text-amber-400 group-hover:gap-2.5 transition-all">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* ── How it works ── */}
      <section className="max-w-7xl mx-auto px-4 mb-20">
        <div className="bg-[#0e0e0e] border border-white/5 rounded-3xl p-8 md:p-12">
          <h2 className="text-white font-black text-3xl mb-2 text-center">How It Works</h2>
          <p className="text-gray-500 text-sm text-center mb-10">Three steps to top up your village</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Pick a Package", desc: "Choose the gem bundle that suits your village goals." },
              { step: "02", title: "Secure Checkout", desc: "Pay safely via Stripe — credit card, debit card, or more." },
              { step: "03", title: "Instant Delivery", desc: "Gems arrive in your Clash of Clans account within seconds." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 text-amber-400 font-black text-lg mb-4">
                  {s.step}
                </div>
                <h3 className="text-white font-bold mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/10 p-8 md:p-12 text-center">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('/coc/hero.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/50 to-[#080808]/90" />
          <div className="relative">
            <Clock className="w-8 h-8 text-amber-400 mx-auto mb-4" />
            <h2 className="text-white font-black text-2xl md:text-3xl mb-3">Ready to Dominate?</h2>
            <p className="text-gray-400 text-sm mb-6">Join thousands of clashers who trust GameVault for instant gem top-ups.</p>
            <Link
              href="/games/coc"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-black font-bold px-8 py-3 rounded-xl transition-colors text-sm"
            >
              Get Gems Now <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
