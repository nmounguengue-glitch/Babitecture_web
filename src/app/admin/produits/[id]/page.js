"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { getProduct, updateProduct } from "@/lib/products";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch((e) => console.error("Erreur de chargement du produit", e))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(data) {
    await updateProduct(id, data);
    router.push("/admin");
  }

  if (loading) return <div className="px-5 py-5 text-sm text-ink-soft">Chargement…</div>;
  if (!product) return <div className="px-5 py-5 text-sm text-ink-soft">Produit introuvable.</div>;

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5">
      <h1 className="font-display font-semibold text-lg text-ink mb-4">Modifier {product.name}</h1>
      <ProductForm
        initial={{ ...product, price: product.price ?? "" }}
        onSubmit={handleSubmit}
        submitLabel="Enregistrer"
      />
    </div>
  );
}
