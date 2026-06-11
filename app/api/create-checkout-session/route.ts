import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

type CartItem = {
  productId: string;
  gameName: string;
  productName: string;
  amount: string;
  price: number;
  displayPrice: string;
  quantity: number;
};

export async function POST(req: NextRequest) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-05-27.dahlia",
  });
  const { items, userId } = await req.json() as { items: CartItem[]; userId?: string };

  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const lineItems = items.map((item: CartItem) => ({
    price_data: {
      currency: "usd",
      product_data: {
        name: `${item.gameName} — ${item.productName}`,
        description: `${item.amount} • Instant Delivery`,
      },
      unit_amount: item.price,
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: lineItems,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,
    metadata: { userId: userId ?? "guest" },
  });

  return NextResponse.json({ url: session.url });
}
