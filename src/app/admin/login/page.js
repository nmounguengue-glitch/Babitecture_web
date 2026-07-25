"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/components/AdminAuthContext";

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      router.push("/admin");
    } catch (err) {
      console.error(err);
      setError("Identifiants incorrects.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8">
      <h1 className="font-display font-semibold text-xl text-ink mb-1">Connexion admin</h1>
      <p className="text-xs text-ink-soft mb-6">Réservé à la gestion de Babitecture.</p>
      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3">
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Adresse e-mail"
          className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mot de passe"
          className="w-full px-3 py-2 rounded-lg text-sm outline-none bg-cream border border-gold"
        />
        {error && <p className="text-xs text-terracotta-dark">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-full text-sm font-semibold bg-indigo text-cream disabled:opacity-60"
        >
          {loading ? "Connexion…" : "Se connecter"}
        </button>
      </form>
    </div>
  );
}
