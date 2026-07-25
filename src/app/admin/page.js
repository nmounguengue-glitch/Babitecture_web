"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Pencil } from "lucide-react";
import { getAllProducts, deleteProduct } from "@/lib/products";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  function reload() {
    setLoading(true);
    getAllProducts()
      .then(setProducts)
      .catch((e) => console.error("Erreur de chargement des produits", e))
      .finally(() => setLoading(false));
  }

  useEffect(reload, []);

  async function handleDelete(id) {
    if (!confirm("Supprimer ce produit ?")) return;
    await deleteProduct(id);
    reload();
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display font-semibold text-lg text-ink">Produits</h1>
        <Link
          href="/admin/produits/nouveau"
          className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-terracotta text-cream"
        >
          <Plus size={14} /> Ajouter
        </Link>
      </div>

      {loading && <p className="text-sm text-ink-soft">Chargement…</p>}
      {!loading && products.length === 0 && (
        <p className="text-sm text-ink-soft">Aucun produit. Ajoute le premier.</p>
      )}

      <div className="flex flex-col gap-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl bg-ivory-warm">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate text-ink">{p.name}</p>
              <p className="text-[11px] text-ink-soft truncate">
                {p.category} · {p.price ? `${Number(p.price).toFixed(2)} €` : "sur devis"}
                {p.inStock === false ? " · rupture" : ""}
              </p>
            </div>
            <Link
              href={`/admin/produits/${p.id}`}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-cream"
            >
              <Pencil size={14} className="text-ink" />
            </Link>
            <button
              onClick={() => handleDelete(p.id)}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-cream"
            >
              <Trash2 size={14} className="text-terracotta-dark" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
