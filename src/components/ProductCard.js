import Link from "next/link";
import DollThumb from "./DollThumb";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/produit/${product.id}`}
      className="text-left rounded-xl p-2.5 relative block bg-ivory-warm hover:opacity-90 transition-opacity"
    >
      {product.tag && (
        <span
          className={`absolute top-1.5 left-1.5 z-10 text-[9px] px-2 py-0.5 rounded-full font-semibold text-cream ${
            product.tag === "Épuisée" ? "bg-ink-soft" : "bg-terracotta"
          }`}
        >
          {product.tag}
        </span>
      )}
      <DollThumb product={product} />
      <p className="text-sm mt-2 truncate font-medium text-ink">{product.name}</p>
      <p className="text-[11px] truncate mb-1 text-ink-soft">{product.sub}</p>
      <p className="font-mono text-xs text-terracotta">
        {product.price ? `${Number(product.price).toFixed(2)} €` : "Sur devis"}
      </p>
    </Link>
  );
}
