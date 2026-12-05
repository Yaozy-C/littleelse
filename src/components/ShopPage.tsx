import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { listedProducts, sortProducts, type Product } from "../../shared/catalog";
import { ProductCard } from "./ProductCard";
import { SeoLink } from "./SeoLink";
import { ShopBanner, type ShopFilter } from "./ShopBanner";

type Props = {
  products: Product[];
  onOpen: (product: Product, variantId?: string) => void;
  onNav: (path: string) => void;
};

export function ShopPage({ products, onOpen, onNav }: Props) {
  const [filter, setFilter] = useState<ShopFilter>("all");
  const listed = listedProducts(products);
  const ordered = sortProducts(listed);
  const visible =
    filter === "all"
      ? ordered
      : ordered.filter((product) => product.category === filter);
  const cards = visible.flatMap((product) =>
    product.variants.map((variant) => ({ product, variant })),
  );
  const counts: Record<ShopFilter, number> = {
    all: 0,
    "lunch-bags": 0,
    yoga: 0,
    "one-pieces": 0,
  };
  for (const product of listed) {
    const amount = product.variants.length;
    counts.all += amount;
    if (
      product.category === "lunch-bags" ||
      product.category === "yoga" ||
      product.category === "one-pieces"
    ) {
      counts[product.category] += amount;
    }
  }

  return (
    <main className="page shop-page">
      <ShopBanner filter={filter} onFilter={setFilter} counts={counts} />

      <section className="collection-section" aria-label="Products">
        <h2 className="sr-only">The lunch bags.</h2>
        <div className="product-grid" data-reveal-group key={filter}>
          {cards.map(({ product, variant }) => (
            <ProductCard
              key={`${product.id}-${variant.id}`}
              product={product}
              variant={variant}
              onOpen={() => onOpen(product, variant.id)}
            />
          ))}
        </div>

        <div className="shop-notes" data-reveal>
          <SeoLink href="/sizes" onNav={onNav}>
            Lunch bag size guide <ArrowRight size={14} />
          </SeoLink>
          <SeoLink href="/lunch-bag" onNav={onNav}>
            Lunch bag guide <ArrowRight size={14} />
          </SeoLink>
        </div>
      </section>
    </main>
  );
}
