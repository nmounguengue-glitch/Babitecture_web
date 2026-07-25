"use client";

import Link from "next/link";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Stitch from "@/components/Stitch";
import { useCart } from "@/components/CartContext";

export default function PanierPage() {
  const { items, setQty, total } = useCart();

  return (
    <>
      <Header />
      <div className="flex-1 overflow-y-auto px-5 py-5">
        <h1 className="font-display font-semibold text-lg text-ink">Mon panier</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag size={32} className="mx-auto mb-3 text-gold" />
            <p className="text-sm text-ink-soft">Ton panier est vide pour l'instant.</p>
            <Link href="/boutique" className="mt-4 inline-block text-xs underline text-terracotta">
              Voir la boutique
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-3 mt-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-3 items-center p-3 rounded-xl bg-ivory-warm">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate text-ink">{i.name}</p>
                    <p className="font-mono text-xs text-terracotta">{Number(i.price).toFixed(2)} €</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQty(i.id, -1)}
                      className="w-6 h-6 rounded-full flex items-center justify-center border border-gold"
                    >
                      <Minus size={12} className="text-ink" />
                    </button>
                    <span className="text-xs w-4 text-center">{i.qty}</span>
                    <button
                      onClick={() => setQty(i.id, 1)}
                      className="w-6 h-6 rounded-full flex items-center justify-center border border-gold"
                    >
                      <Plus size={12} className="text-ink" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Stitch className="my-5" />
            <div className="flex justify-between mb-1">
              <span className="text-sm text-ink-soft">Sous-total</span>
              <span className="font-mono text-sm text-ink">{total.toFixed(2)} €</span>
            </div>
            <p className="text-[11px] mb-4 text-ink-soft">
              {total >= 150
                ? "Livraison gratuite incluse ✓"
                : `Plus que ${(150 - total).toFixed(2)} € pour la livraison gratuite`}
            </p>
            <Link
              href="/commande"
              className="block text-center w-full py-3 rounded-full text-sm font-semibold bg-terracotta text-cream"
            >
              Passer commande
            </Link>
          </div>
        )}
      </div>
      <BottomNav />
    </>
  );
}
