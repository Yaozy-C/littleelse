import { money, type Product, type Variant } from "../../shared/catalog";
import { BuyLink } from "./BuyLink";
import { ProductImage } from "./ProductImage";

export function ProductCard({
  product,
  variant,
  onOpen,
}: {
  product: Product;
  variant: Variant;
  onOpen: () => void;
}) {
  const compareAt = product.compareAt;
  return (
    <article className="product-card" data-reveal>
      <button
        className="product-card-image"
        onClick={onOpen}
        aria-label={`View ${product.name} ${product.size} in ${variant.name}`}
      >
        <ProductImage product={product} variantId={variant.id} />
      </button>
      <div className="product-card-info">
        <h3>
          <button onClick={onOpen}>{product.name}</button>
        </h3>
        <p className="product-card-meta">
          {product.category === "lunch-bags"
            ? `${product.size} · ${variant.name}`
            : variant.name}
        </p>
        <div className="product-card-footer">
          <p className="product-card-price">
            <span>{money(variant.price)}</span>
            {compareAt && compareAt > variant.price ? (
              <s>{money(compareAt)}</s>
            ) : null}
          </p>
          <BuyLink
            product={product}
            variantId={variant.id}
            className="product-card-buy is-solid"
            label="Buy"
            campaign="shop"
          />
        </div>
      </div>
    </article>
  );
}
