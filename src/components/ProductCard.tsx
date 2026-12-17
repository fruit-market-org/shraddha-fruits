import Image from "next/image";
import type { CSSProperties } from "react";
import type { Product } from "@/constants/site";
import { LogoMark } from "./Logo";

export default function ProductCard({ product, showDescription = true }: { product: Product; showDescription?: boolean }) {
  const [bg, fg] = product.accent ?? ["#e9f2e4", "#1f6a32"];
  return (
    <article className="product-card" id={product.slug}>
      <div className="product-card__media">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="product-card__tile" style={{ "--tile-bg": bg, "--tile-fg": fg } as CSSProperties} role="img" aria-label={product.imageAlt}>
            <LogoMark size={56} />
            <span>{product.name}</span>
          </div>
        )}
        <span className="product-card__season">{product.season}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">
          {product.name}
          {product.localName && <span className="product-card__local">{product.localName}</span>}
        </h3>
        {showDescription && <p className="product-card__text">{product.description}</p>}
      </div>
    </article>
  );
}
