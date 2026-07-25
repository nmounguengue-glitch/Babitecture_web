"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Stitch from "@/components/Stitch";
import { useCart } from "@/components/CartContext";
import { createOrder } from "@/lib/orders";

export default function CommandePage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (items.length === 0) return;
    setSending(true);
    setError("");
    try {
      await createOrder({ customer: form, items, total });
      clear();
      setDone(true);
    } catch (err) {
      console.error("Erreur d'enregistrement de la commande", err);
      setError("La commande n'a pas pu être envoyée. Réessaie dans un instant.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <>
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-3">
          <h1 className="font-display font-semibold text-xl text-ink">Merci !</h1>
          <p className="text-sm text-ink-soft">
            Ta demande de commande a bien été enregistrée. Jessica te recontacte rapidement pour
            confirmer les détails et le paiement.
          </p>
          <button onClick={() => router.push("/boutique")} className="mt-3 text-xs underline text-terracotta">
            Retour à la boutique
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="flex-1 overflow-y-auto px-5 py-5">
        <h1 className="font-display font-semibold text-lg text-ink">Finaliser la commande</h1>
        <p className="text-xs mt-1 mb-4 text-ink-soft">
          Pas de paiement en ligne pour l'instant : on te recontacte pour confirmer la commande.
        </p>

        <div className="rounded-xl p-4 mb-5 bg-ivory-warm">
          {items.map((i) => (
            <div key={i.id} className="flex justify-between text-sm py-1">
              <span className="text-ink">{i.qty}× {i.name}</span>
              <span className="font-mono text-terracotta">{(i.price * i.qty).toFixed(2)} €</span>
            </div>
          ))}
          <Stitch className="my-2" />
          <div className="flex justify-between text-sm font-medium">
            <span className="text-ink">Total</span>
            <span className="font-mono text-ink">{total.toFixed(2)} €</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Nom et prénom"
            className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
          />
          <input
            required
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="Adresse e-mail"
            className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
          />
          <input
            value={form.phone}
            onChange={update("phone")}
            placeholder="Téléphone"
            className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
          />
          <textarea
            required
            value={form.address}
            onChange={update("address")}
            placeholder="Adresse de livraison"
            rows={3}
            className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
          />

          {error && <p className="text-xs text-terracotta-dark">{error}</p>}

          <button
            type="submit"
            disabled={sending || items.length === 0}
            className="w-full py-3 rounded-full text-sm font-semibold bg-terracotta text-cream disabled:opacity-60"
          >
            {sending ? "Envoi en cours…" : "Envoyer ma commande"}
          </button>
        </form>
      </div>
    </>
  );
}
