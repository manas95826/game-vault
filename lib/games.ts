export type Product = {
  id: string;
  name: string;
  amount: string;
  price: number; // in cents
  displayPrice: string;
  popular?: boolean;
  bonus?: string;
};

export type Game = {
  slug: string;
  name: string;
  currency: string;
  tagline: string;
  description: string;
  accentColor: string;
  bgGradient: string;
  iconEmoji: string;
  products: Product[];
};

export const games: Game[] = [
  {
    slug: "coc",
    name: "Clash of Clans",
    currency: "Gems",
    tagline: "Gems",
    description: "Get Clash of Clans Gems to speed up your village and unlock resources.",
    accentColor: "#f59e0b",
    bgGradient: "from-amber-900/40 to-yellow-900/20",
    iconEmoji: "💎",
    products: [
      { id: "coc-80", name: "80 Gems", amount: "80 Gems", price: 100, displayPrice: "$1.00" },
      { id: "coc-500", name: "500 Gems", amount: "500 Gems", price: 500, displayPrice: "$5.00" },
      { id: "coc-1200", name: "1200 Gems", amount: "1200 Gems", price: 1200, displayPrice: "$12.00", popular: true },
      { id: "coc-2500", name: "2500 Gems", amount: "2500 + 250 Bonus", price: 2500, displayPrice: "$25.00", bonus: "+250 Gems" },
    ],
  },
];

export function getGame(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getProductById(productId: string): { game: Game; product: Product } | undefined {
  for (const game of games) {
    const product = game.products.find((p) => p.id === productId);
    if (product) return { game, product };
  }
  return undefined;
}
