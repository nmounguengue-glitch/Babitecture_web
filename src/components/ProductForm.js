"use client";

import { useState } from "react";

const CATEGORIES = [
  { id: "dolls", label: "Babidolls & Babiboys" },
  { id: "doudous", label: "Babidoudous" },
  { id: "ready", label: "Prêtes à livrer" },
  { id: "keychain", label: "Porte-clés" },
];

const emptyProduct = {
  name: "",
  sub: "",
  category: "dolls",
  price: "",
  tag: "",
  description: "",
  imageUrl: "",
  inStock: true,
};

export default function ProductForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState({ ...emptyProduct, ...initial });
  const [saving, setSaving] = useState(false);

  function update(field) {
    return (e) => {
      const value = field === "inStock" ? e.target.checked : e.target.value;
      setForm((f) => ({ ...f, [field]: value }));
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit({
        ...form,
        price: form.price === "" ? null : Number(form.price),
        tag: form.tag || null,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        required
        value={form.name}
        onChange={update("name")}
        placeholder="Nom (ex. Aïcha)"
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      />
      <input
        value={form.sub}
        onChange={update("sub")}
        placeholder="Sous-titre (ex. en bogolan)"
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      />
      <select
        value={form.category}
        onChange={update("category")}
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      >
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>
      <input
        type="number"
        step="0.01"
        min="0"
        value={form.price}
        onChange={update("price")}
        placeholder="Prix en € (laisser vide = sur devis)"
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      />
      <input
        value={form.tag}
        onChange={update("tag")}
        placeholder="Badge (ex. Best seller, Épuisée, Nouveauté)"
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      />
      <input
        value={form.imageUrl}
        onChange={update("imageUrl")}
        placeholder="URL de la photo (Firebase Storage)"
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      />
      <textarea
        required
        value={form.description}
        onChange={update("description")}
        placeholder="Description"
        rows={3}
        className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
      />
      <label className="flex items-center gap-2 text-sm text-ink">
        <input type="checkbox" checked={form.inStock} onChange={update("inStock")} />
        En stock
      </label>
      <button
        type="submit"
        disabled={saving}
        className="w-full py-2.5 rounded-full text-sm font-semibold bg-terracotta text-cream disabled:opacity-60"
      >
        {saving ? "Enregistrement…" : submitLabel}
      </button>
    </form>
  );
}
