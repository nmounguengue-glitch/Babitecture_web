import { Heart } from "lucide-react";

// Vignette générée en CSS pur (pas de vraie photo) à partir des couleurs
// de tissu et de carnation du produit. Sert de fallback quand le produit
// n'a pas encore de photo (imageUrl) en base.
export default function DollThumb({ product, size = "normal" }) {
  if (product.imageUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={product.imageUrl}
        alt={product.name}
        className={`w-full ${size === "small" ? "h-16" : "h-28"} object-cover rounded-xl`}
      />
    );
  }

  const skin = product.skin || "#7A4B29";
  const a = product.fabricA || "#C9A227";
  const b = product.fabricB || "#C1602C";
  const hair = product.hairColor || "#241C15";
  const h = size === "small" ? "h-16" : "h-28";

  if (product.category === "keychain") {
    return (
      <div className={`w-full ${h} rounded-xl flex items-center justify-center bg-ivory-warm border border-dashed border-gold`}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: skin }}>
          <Heart size={18} className="text-cream" fill="currentColor" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${h} rounded-xl overflow-hidden bg-ivory-warm`}>
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: "40%",
          background: `repeating-linear-gradient(45deg, ${a} 0px, ${a} 6px, ${b} 6px, ${b} 12px)`,
          clipPath: "polygon(30% 0%, 70% 0%, 92% 100%, 8% 100%)",
        }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full"
        style={{ top: "12%", width: "26%", height: "26%", background: skin }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-t-full"
        style={{ top: "8%", width: "30%", height: "16%", background: hair }}
      />
    </div>
  );
}
