"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export default function Header() {
  const { count } = useCart();

  return (
    <div className="flex items-center justify-between px-5 py-4 bg-indigo sticky top-0 z-20">
      <Link href="/" className="font-display italic font-semibold text-2xl text-cream">
        BABItecture
      </Link>
      <Link href="/panier" className="relative">
        <ShoppingBag size={22} className="text-cream" />
        {count > 0 && (
          <span className="absolute -top-1.5 -right-1.5 text-[9px] w-4 h-4 rounded-full flex items-center justify-center bg-terracotta text-cream">
            {count}
          </span>
        )}
      </Link>
    </div>
  );
}
