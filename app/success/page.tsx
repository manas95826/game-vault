"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function SuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="max-w-xl mx-auto px-4 py-28 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-400/10 border border-green-400/20 mb-6">
        <CheckCircle className="w-10 h-10 text-green-400" />
      </div>

      <h1 className="text-white font-black text-4xl mb-3">Payment Successful!</h1>
      <p className="text-gray-400 mb-2">
        Your order has been confirmed. Your in-game currency will be delivered to your account within seconds.
      </p>
      <p className="text-gray-600 text-sm mb-10">
        Check your email for the order confirmation and delivery details.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-green-400 hover:bg-green-300 text-black font-bold px-8 py-3.5 rounded-xl transition-colors text-sm"
      >
        Back to Shop <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
