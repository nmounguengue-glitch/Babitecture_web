"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import DollThumb from "@/components/DollThumb";
import Stitch from "@/components/Stitch";
import { getProduct } from "@/lib/products";
import { useCart } from "@/components/CartContext";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch((e) => console.error("Erreur de chargement du produit", e))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="flex-1 px-5 py-6 text-sm text-ink-soft">Chargement…</div>;
  }

  if (!product) {
    return (
      <div className="flex-1 px-5 py-6">
        <p className="text-sm text-ink-soft">Ce produit n'existe pas ou plus.</p>
        <button onClick={() => router.push("/boutique")} className="mt-3 text-xs underline text-terracotta">
          Retour à la boutique
        </button>
      </div>
    );
  }

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex items-center justify-between px-5 pt-5 pb-3 shrink-0">
        <button onClick={() => router.back()} className="w-8 h-8 rounded-full flex items-center justify-center bg-ivory-warm">
          <ArrowLeft size={16} className="text-ink" />
        </button>
        {product.tag && (
          <span className="text-[10px] px-2.5 py-1 rounded-full font-semibold bg-terracotta text-cream">
            {product.tag}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-5">
        <div className="rounded-2xl p-6 mb-5 bg-ivory-warm">
          <DollThumb product={product} size="large" />
        </div>
        <h1 className="font-display font-semibold text-2xl text-ink">{product.name}</h1>
        <p className="text-xs mb-3 text-ink-soft">{product.sub}</p>
        <p className="font-mono text-lg text-terracotta">
          {product.price ? `${Number(product.price).toFixed(2)} €` : "Sur devis"}
        </p>
        <Stitch className="my-4" />
        <p className="text-sm leading-relaxed text-ink-soft">{product.description}</p>
        {product.inStock === false && (
          <p className="text-xs mt-3 text-terracotta-dark">Actuellement en rupture — de retour bientôt.</p>
        )}
      </div>

      <div className="p-5 shrink-0">
        <button
          disabled={!product.price || product.inStock === false}
          onClick={handleAdd}
          className={`w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 ${
            product.price && product.inStock !== false ? "bg-terracotta text-cream" : "bg-ivory-warm text-ink-soft"
          }`}
        >
          {added ? (
            <>
              <Check size={16} /> Ajoutée au panier
            </>
          ) : product.price && product.inStock !== false ? (
            "Ajouter au panier"
          ) : (
            "Pas disponible à l'achat"
          )}
        </button>
      </div>
    </div>
  );
}
