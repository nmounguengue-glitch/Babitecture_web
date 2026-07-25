"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";
import { createProduct } from "@/lib/products";

export default function NewProductPage() {
  const router = useRouter();

  async function handleSubmit(data) {
    await createProduct(data);
    router.push("/admin");
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5">
      <h1 className="font-display font-semibold text-lg text-ink mb-4">Nouveau produit</h1>
      <ProductForm onSubmit={handleSubmit} submitLabel="Créer le produit" />
    </div>
  );
}
