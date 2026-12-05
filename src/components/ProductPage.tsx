import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import {
  money,
  sortProducts,
  type Product,
} from "../../shared/catalog";
import { faqs, features, materials, packing } from "../content";
import { BuyLink } from "./BuyLink";
import { FaqList } from "./Faq";
import { ProductImage, type ProductView } from "./ProductImage";
import { AccessoryProductPage } from "./AccessoryProductPage";
import { SizeTable } from "./SizeTable";
import { SeoLink } from "./SeoLink";

type Props = {
  products: Product[];
  product: Product;
  variant: string;
  onBack: () => void;
  onVariant: (id: string) => void;
  onOpen: (product: Product, variantId?: string) => void;
  onNav: (path: string) => void;
};

const views: { id: ProductView; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "open", label: "Open" },
  { id: "pocket", label: "Pocket" },
  { id: "inuse", label: "In use" },
];

export function ProductPage({
  products,
  product,
  variant,
  onBack,
  onVariant,
  onOpen,
  onNav,
}: Props) {
  const [view, setView] = useState<ProductView>("front");
  const [showSticky, setShowSticky] = useState(false);
  const lunchProducts = products.filter((p) => p.category === "lunch-bags");
  const sizes = sortProducts(lunchProducts);
  const selected =
    product.variants.find((v) => v.id === variant) || product.variants[0];

  useEffect(() => setView("front"), [product.id]);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >
        document.documentElement.scrollHeight - 320;
      setShowSticky(window.scrollY > 520 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (product.category !== "lunch-bags") {
    return (
      <AccessoryProductPage
        product={product}
        variant={variant}
        onBack={onBack}
        onVariant={onVariant}
      />
    );
  }

  return (
    <main className="product-page">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb" data-reveal>
          <button onClick={onBack}>Shop</button>
          <span aria-hidden="true">/</span>
          <span>The Lunch Bag</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.size}</span>
        </nav>

        <div className="pdp" data-reveal-group>
          <div className="pdp-gallery">
            <div className="pdp-main" data-reveal="media" data-reveal-delay="0">
              <ProductImage
                product={product}
                variantId={selected.id}
                view={view}
                eager
              />
            </div>
            <div className="pdp-thumbs" role="group" aria-label="Product views" data-reveal data-reveal-delay="90">
              {views.map((item) => (
                <button
                  key={item.id}
                  className={view === item.id ? "is-selected" : ""}
                  onClick={() => setView(item.id)}
                  aria-pressed={view === item.id}
                  aria-label={`${item.label} view`}
                >
                  <ProductImage
                    product={product}
                    variantId={selected.id}
                    view={item.id}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pdp-info" data-reveal data-reveal-delay="150">
            <p className="eyebrow">The Lunch Bag — {product.capacityL} litres</p>
            <h1>The {product.size} insulated lunch bag.</h1>
            <p className="pdp-price">{money(selected.price)}</p>
            <p className="pdp-sub">{product.subtitle}</p>

            <dl className="pdp-facts">
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
              <div>
                <dt>Dimensions</dt>
                <dd>{product.dimensions}</dd>
              </div>
            </dl>

            <div className="pdp-option">
              <span className="option-label">
                Colour — <strong>{selected.name}</strong>
              </span>
              <div className="pdp-swatches">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    className={`swatch ${selected.id === v.id ? "is-selected" : ""}`}
                    style={{ "--swatch": v.color } as CSSProperties}
                    onClick={() => onVariant(v.id)}
                    aria-label={v.name}
                    aria-pressed={selected.id === v.id}
                  >
                    <span className="sr-only">{v.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-option">
              <span className="option-label">
                Size — <strong>{product.size}</strong>{" "}
                <button className="inline-link" onClick={() => onNav("/sizes")}>
                  Size guide
                </button>
              </span>
              <div className="size-pills">
                {sizes.map((p) => (
                  <button
                    key={p.id}
                    className={p.id === product.id ? "is-selected" : ""}
                    onClick={() => onOpen(p, selected.id)}
                    aria-pressed={p.id === product.id}
                  >
                    {p.size} lunch bag
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-buy">
              <BuyLink
                product={product}
                variantId={selected.id}
                className="button button-wide"
                campaign="pdp"
              />
            </div>

            <p className="pdp-ship">
              Shipping &amp; taxes calculated in TikTok Shop · 30-day returns
            </p>

            <div className="pdp-accordions">
              <details open>
                <summary>What fits</summary>
                <ul className="plain-list">
                  {packing[product.sizeKey].map((item) => (
                    <li key={item.label}>{item.label}</li>
                  ))}
                </ul>
                <p className="accordion-note">
                  The lunch we pack against. Your lunch may vary.
                </p>
              </details>
              <details>
                <summary>Details &amp; materials</summary>
                <dl className="spec-list">
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{product.dimensions}</dd>
                  </div>
                  <div>
                    <dt>Capacity</dt>
                    <dd>{product.capacityL} litres</dd>
                  </div>
                  {materials.slice(0, 4).map((material) => (
                    <div key={material.label}>
                      <dt>{material.label}</dt>
                      <dd>{material.value}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <details>
                <summary>Care</summary>
                <p>
                  Wipe the lining with a damp cloth and mild soap. Spot clean the
                  outside. Air dry open, away from direct heat. Do not machine
                  wash, bleach or tumble dry.
                </p>
              </details>
              <details>
                <summary>Delivery &amp; returns</summary>
                <p>
                  Orders are completed on TikTok Shop, where payment, delivery,
                  taxes and the 30-day return window are handled.
                </p>
              </details>
            </div>

            <p className="pdp-note">
              Payment, delivery and returns happen on TikTok Shop.
            </p>
          </div>
        </div>
      </div>

      <section className="pdp-section" aria-labelledby="pdp-craft-title" data-reveal>
        <div className="pdp-section-head">
          <p className="eyebrow">The details</p>
          <h2 id="pdp-craft-title">Considered, not decorated.</h2>
        </div>
        <div className="feature-grid" data-reveal-group>
          {features.map((feature) => (
            <article key={feature.number} data-reveal>
              <span>{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pdp-section" aria-labelledby="pdp-size-title" data-reveal>
        <div className="pdp-section-head">
          <p className="eyebrow">The range</p>
          <h2 id="pdp-size-title">What fits in the {product.size} lunch bag?</h2>
          <p>
            The 15L holds a lunchbox, a 500 ml bottle and a snack; the 25L holds
            two lunchboxes, a 1 litre bottle and fruit.{" "}
            <SeoLink href="/sizes" onNav={onNav}>
              Compare 15L and 25L
            </SeoLink>
            .
          </p>
        </div>
        <SizeTable
          products={lunchProducts}
          currentId={product.id}
          onOpen={(p) => onOpen(p, selected.id)}
        />
      </section>

      <section className="pdp-section faq-section" aria-labelledby="pdp-faq-title" data-reveal>
        <div className="faq-intro">
          <p className="eyebrow">Questions</p>
          <h2 id="pdp-faq-title">Before it arrives.</h2>
          <p>Cleaning, food safety and returns, answered.</p>
          <button className="text-link" onClick={() => onNav("/help")}>
            All help &amp; policies <ArrowRight size={15} />
          </button>
        </div>
        <FaqList items={faqs.slice(2, 6)} />
      </section>

      <div className={`pdp-sticky ${showSticky ? "is-visible" : ""}`}>
        <div>
          <strong>{product.size}</strong>
          <span>{money(selected.price)}</span>
        </div>
        <BuyLink
          product={product}
          variantId={selected.id}
          className="button"
          campaign="pdp-sticky"
          label="Buy"
        />
      </div>
    </main>
  );
}
