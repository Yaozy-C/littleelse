import type { Product, ProductView } from "../../shared/catalog";

export type { ProductView };

const viewAlt: Record<ProductView, string> = {
  front: "front view",
  open: "open, packed with lunch",
  pocket: "front pocket and side mesh pocket",
  inuse: "carried by the handle on the way to work",
};

export function ProductImage({
  product,
  variantId,
  view = "front",
  className = "",
  eager = false,
}: {
  product: Product;
  variantId?: string;
  view?: ProductView;
  className?: string;
  eager?: boolean;
}) {
  const selected =
    product.variants.find((variant) => variant.id === variantId) ||
    product.variants[0];
  const src =
    product.images[selected.id]?.[view] ||
    product.images[selected.id]?.front ||
    product.image;
  const isPlaceholder = product.category !== "lunch-bags";
  return (
    <div className={`product-visual view-${view} ${isPlaceholder ? "is-placeholder" : ""} ${className}`}>
      <img
        src={src}
        alt={`The ${product.size} Little Else insulated lunch bag in ${selected.name}, ${viewAlt[view]}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}
