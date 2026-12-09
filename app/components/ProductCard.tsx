import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = { product: Product; index: number };

const symbols: Record<string, string> = {
  mint: "⌁", sand: "◒", blue: "◉", clay: "▱",
  yellow: "✳", pink: "✧", navy: "◌", cream: "◍"
};

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}
      aria-label={`View ${product.name}`} style={{ animationDelay: `${index * 65}ms` }}>
      <div className={`product-art art-${product.color}`}>
        <span className="art-symbol" aria-hidden="true">{symbols[product.color]}</span>
        <span className="art-caption">SHIPYARD / OBJECTS FOR EVERY DAY</span>
        {product.label && <span className="product-label">{product.label}</span>}
      </div>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="product-card-bottom">
          <span className="price">${product.price.toFixed(2)}</span>
          <span className="view-link">Explore <span aria-hidden="true">↗</span></span>
        </div>
      </div>
    </Link>
  );
}
