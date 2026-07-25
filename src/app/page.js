"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import ProductCard from "@/components/ProductCard";
import Stitch from "@/components/Stitch";
import { getAllProducts } from "@/lib/products";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts()
      .then(setProducts)
      .catch((e) => console.error("Erreur de chargement des produits", e))
      .finally(() => setLoading(false));
  }, []);

  const highlights = products
    .filter((p) => p.tag === "Best seller" || p.category === "ready")
    .slice(0, 4);

  return (
    <>
      <Header />
      <div className="flex-1 overflow-y-auto">
        <div className="px-5 py-6 bg-indigo">
          <p className="font-display italic text-gold text-sm mb-1.5">Akwaba dans la babifam'</p>
          <h1 className="font-display font-semibold text-cream text-2xl leading-tight">
            Des poupées qui racontent une histoire de l'Afrique
          </h1>
          <Stitch className="my-4" />
          <p className="text-ivory-warm text-sm leading-relaxed">
            Faites main, éco-responsables, dans notre atelier de Toulouse.
          </p>
          <Link
            href="/boutique"
            className="inline-block mt-4 px-5 py-2.5 rounded-full text-sm font-semibold bg-terracotta text-cream"
          >
            Découvrir la collection
          </Link>
        </div>

        <div className="px-5 pt-5 pb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-base text-ink">Vos coups de cœur</h2>
            <span className="font-mono text-[11px] text-ink-soft">{products.length} pièces</span>
          </div>

          {loading && <p className="text-sm text-ink-soft">Chargement des poupées…</p>}
          {!loading && highlights.length === 0 && (
            <p className="text-sm text-ink-soft">
              Aucun produit pour l'instant — ajoute tes premières poupées depuis l'
              <Link href="/admin" className="underline text-terracotta">espace admin</Link>.
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            {highlights.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
