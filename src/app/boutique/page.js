"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";

const CATS = [
  { id: "all", label: "Tout" },
  { id: "dolls", label: "Babidolls & Babiboys" },
  { id: "doudous", label: "Babidoudous" },
  { id: "ready", label: "Prêtes à livrer" },
  { id: "keychain", label: "Porte-clés" },
];

export default function BoutiquePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("all");

  useEffect(() => {
    getAllProducts()
      .then(setProducts)
      .catch((e) => console.error("Erreur de chargement des produits", e))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => (cat === "all" ? products : products.filter((p) => p.category === cat)),
    [cat, products]
  );

  return (
    <>
      <Header />
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <div className="flex gap-2 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
          {CATS.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap border ${
                cat === c.id
                  ? "bg-indigo text-cream border-indigo font-semibold"
                  : "text-ink-soft border-dashed border-gold"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {loading && <p className="text-sm text-ink-soft">Chargement…</p>}
        {!loading && filtered.length === 0 && (
          <p className="text-sm text-ink-soft">Aucun produit dans cette catégorie pour l'instant.</p>
        )}

        <div className="grid grid-cols-2 gap-3 pb-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
      <BottomNav />
    </>
  );
}
