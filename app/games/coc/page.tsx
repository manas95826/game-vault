import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Zap, Shield, Star } from "lucide-react";
import { getGame } from "@/lib/games";
import ProductCard from "@/components/ProductCard";

export default function ClashOfClansPage() {
  const game = getGame("coc")!;

  return (
    <div className="min-h-screen bg-[#080808]">
      {/* ── Hero ── */}
      <section className="relative h-[520px] md:h-[620px] overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/coc/hero.jpg')" }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/80 via-[#080808]/20 to-transparent" />

        {/* Back link */}
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Games
          </Link>
        </div>

        {/* Game identity — pinned to bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 md:px-8 pb-10">
            <div className="flex items-center gap-4 mb-3">
              <Image
                src="/coc/logo.png"
                alt="Clash of Clans"
                width={64}
                height={64}
                className="rounded-2xl border-2 border-amber-400/30 shadow-lg shadow-amber-900/40"
              />
              <div>
                <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-0.5">
                  Supercell
                </p>
                <h1 className="text-white font-black text-4xl md:text-5xl leading-none tracking-tight">
                  Clash of Clans
                </h1>
              </div>
            </div>

            <p className="text-lg md:text-2xl font-black text-white/90 mb-5">
              GET GEMS,{" "}
              <span className="text-amber-400">INSTANTLY.</span>
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-1.5 text-green-400 font-medium">
                <Zap className="w-4 h-4" /> Instant Delivery
              </span>
              <span className="flex items-center gap-1.5 text-blue-400 font-medium">
                <Shield className="w-4 h-4" /> Secure Payments
              </span>
              <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                <Star className="w-4 h-4" fill="currentColor" /> 100% Trusted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Packages ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="mb-8">
          <h2 className="text-white font-black text-3xl mb-1">Choose Your Gems Package</h2>
          <p className="text-gray-500 text-sm">
            All packages are delivered instantly to your Clash of Clans account
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {game.products.map((product) => (
            <ProductCard key={product.id} product={product} game={game} />
          ))}
        </div>
      </section>

      {/* ── Showcase banner ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-14">
        <div className="relative rounded-3xl overflow-hidden h-[260px] md:h-[320px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/coc/og.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
          <div className="relative h-full flex flex-col justify-center px-8 md:px-12">
            <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
              Premium Currency
            </p>
            <h3 className="text-white font-black text-2xl md:text-4xl mb-3 leading-tight">
              Build. Battle.<br />Dominate.
            </h3>
            <p className="text-gray-300 text-sm max-w-xs leading-relaxed">
              Gems let you speed up builds, purchase resources, and unlock powerful heroes — rule your village faster.
            </p>
          </div>
        </div>
      </section>

      {/* ── What are Gems ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              img: "/coc/village.webp",
              title: "Dominate PvP",
              desc: "Rush your base and crush opponents in ranked battles.",
            },
            {
              img: "/coc/chars.webp",
              title: "Unlock Heroes",
              desc: "Use Gems to unlock and upgrade powerful troops and heroes.",
            },
            {
              img: "/coc/large.jpg",
              title: "Speed Up Builds",
              desc: "Skip wait timers and build your dream village in record time.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="relative rounded-2xl overflow-hidden h-[200px] group"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${item.img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h4 className="text-white font-bold text-base mb-1">{item.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
