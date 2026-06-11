import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Game } from "@/lib/games";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/games/${game.slug}`} className="group block">
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${game.bgGradient} bg-[#111] p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
      >
        <div className="text-5xl mb-4">{game.iconEmoji}</div>
        <h3 className="text-white font-bold text-lg mb-1">{game.name}</h3>
        <p className="text-gray-400 text-sm mb-1">{game.tagline}</p>
        <p className="text-gray-500 text-sm mb-5 line-clamp-2">{game.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/40 border border-white/10 text-gray-300">
            {game.products.length} packages
          </span>
          <span
            className="flex items-center gap-1 text-sm font-semibold transition-colors group-hover:gap-2"
            style={{ color: game.accentColor }}
          >
            Shop Now <ArrowRight className="w-4 h-4 transition-all" />
          </span>
        </div>
      </div>
    </Link>
  );
}
