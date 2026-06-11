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
    slug: "bgmi",
    name: "BGMI / PUBG Mobile",
    currency: "UC",
    tagline: "Unknown Cash",
    description: "Top up your BGMI / PUBG Mobile account with UC instantly.",
    accentColor: "#f59e0b",
    bgGradient: "from-amber-900/40 to-yellow-900/20",
    iconEmoji: "🎯",
    products: [
      { id: "bgmi-60", name: "60 UC", amount: "60 UC", price: 100, displayPrice: "$1.00" },
      { id: "bgmi-325", name: "325 UC", amount: "325 UC", price: 500, displayPrice: "$5.00", popular: true },
      { id: "bgmi-660", name: "660 UC", amount: "660 UC", price: 1000, displayPrice: "$10.00" },
      { id: "bgmi-1800", name: "1800 UC", amount: "1800 UC + 270 Bonus UC", price: 2500, displayPrice: "$25.00", bonus: "+270 UC" },
    ],
  },
  {
    slug: "freefire",
    name: "Free Fire",
    currency: "Diamonds",
    tagline: "Diamonds",
    description: "Recharge Free Fire Diamonds and unlock exclusive bundles and skins.",
    accentColor: "#f97316",
    bgGradient: "from-orange-900/40 to-red-900/20",
    iconEmoji: "💎",
    products: [
      { id: "ff-100", name: "100 Diamonds", amount: "100 Diamonds", price: 100, displayPrice: "$1.00" },
      { id: "ff-310", name: "310 Diamonds", amount: "310 Diamonds", price: 400, displayPrice: "$4.00" },
      { id: "ff-520", name: "520 Diamonds", amount: "520 + 52 Bonus", price: 800, displayPrice: "$8.00", popular: true, bonus: "+52 Diamonds" },
      { id: "ff-1060", name: "1060 Diamonds", amount: "1060 + 160 Bonus", price: 1500, displayPrice: "$15.00", bonus: "+160 Diamonds" },
    ],
  },
  {
    slug: "coc",
    name: "Clash of Clans",
    currency: "Gems",
    tagline: "Gems",
    description: "Get Clash of Clans Gems to speed up your village and unlock resources.",
    accentColor: "#22c55e",
    bgGradient: "from-green-900/40 to-emerald-900/20",
    iconEmoji: "💚",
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
