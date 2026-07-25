"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Store, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

const LINKS = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/boutique", label: "Boutique", icon: Store },
  { href: "/panier", label: "Panier", icon: ShoppingBag, cart: true },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <div className="flex sticky bottom-0 bg-cream border-t border-ivory-warm z-20">
      {LINKS.map(({ href, label, icon: Icon, cart }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center gap-1 py-2.5 relative"
          >
            <Icon size={20} className={active ? "text-terracotta" : "text-ink-soft"} strokeWidth={active ? 2.4 : 2} />
            <span className={`text-[10px] ${active ? "font-semibold text-terracotta" : "text-ink-soft"}`}>
              {label}
            </span>
            {cart && count > 0 && (
              <span className="absolute top-1 right-6 text-[9px] w-4 h-4 rounded-full flex items-center justify-center bg-terracotta text-cream">
                {count}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
