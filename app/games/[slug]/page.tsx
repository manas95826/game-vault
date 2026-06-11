import { notFound } from "next/navigation";
import { getGame, games } from "@/lib/games";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to all games
      </Link>

      {/* Game header */}
      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${game.bgGradient} bg-[#111] border border-white/10 p-8 md:p-12 mb-10`}>
        <div className="text-6xl mb-4">{game.iconEmoji}</div>
        <h1 className="text-white font-black text-4xl md:text-5xl mb-2">{game.name}</h1>
        <p className="text-gray-400 text-lg mb-4">{game.description}</p>
        <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: game.accentColor }}>
          <Zap className="w-4 h-4" /> Instant {game.currency} delivery
        </div>
      </div>

      {/* Products */}
      <div className="mb-6">
        <h2 className="text-white font-bold text-xl">Choose a Package</h2>
        <p className="text-gray-500 text-sm mt-1">All packages include instant delivery after payment</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {game.products.map((product) => (
          <ProductCard key={product.id} product={product} game={game} />
        ))}
      </div>
    </div>
  );
}
